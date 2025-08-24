'use strict';

const Controller = require('egg').Controller;
const crypto = require('crypto');

class PostController extends Controller {
  // 创建文章
  async create() {
    const { ctx } = this;
    const { title, content, author, isEncrypted, password, summary } = ctx.request.body;

    // 验证必填字段
    if (!title || !content || !author) {
      ctx.status = 400;
      ctx.body = { error: 'Missing required fields' };
      return;
    }

    // 验证加密文章必须设置密码
    if (isEncrypted && !password) {
      ctx.status = 400;
      ctx.body = { error: 'Password is required for encrypted posts' };
      return;
    }

    try {
      // 如果是加密文章，对密码进行哈希处理
      const hashedPassword = isEncrypted
        ? crypto.createHash('sha256').update(password).digest('hex')
        : null;

      console.log('Attempting to create post with data:', {
        title,
        author,
        isEncrypted,
        summary,
        hasPassword: !!hashedPassword,
      });

      const post = await ctx.model.Post.create({
        title,
        content,
        author,
        isEncrypted,
        password: hashedPassword,
        summary,
      });

      console.log('Post created successfully:', post.id);
      ctx.status = 201;
      ctx.body = post;
    } catch (error) {
      console.error('Failed to create post:', error);
      ctx.status = 500;
      ctx.body = { error: 'Failed to create post', details: error.message };
    }
  }

  // 获取文章列表
  async index() {
    const { ctx } = this;
    try {
      console.log('Attempting to fetch posts...');
      const posts = await ctx.model.Post.findAll({
        attributes: ['id', 'title', 'author', 'summary', 'isEncrypted', 'created_at'],
        order: [['created_at', 'DESC']],
      });
      console.log('Posts fetched successfully:', posts);
      ctx.body = posts;
    } catch (error) {
      console.error('Error fetching posts:', error);
      ctx.status = 500;
      ctx.body = { error: 'Failed to fetch posts', details: error.message };
    }
  }

  // 获取单篇文章
  async show() {
    const { ctx } = this;
    const { id } = ctx.params;
    const { password } = ctx.query;

    try {
      const post = await ctx.model.Post.findByPk(id);

      if (!post) {
        ctx.status = 404;
        ctx.body = { error: 'Post not found' };
        return;
      }

      // 如果是加密文章，验证密码
      if (post.isEncrypted) {
        if (!password) {
          // 如果没有提供密码，只返回文章摘要
          ctx.body = {
            id: post.id,
            title: post.title,
            summary: post.summary,
            author: post.author,
            isEncrypted: true,
            created_at: post.created_at,
          };
          return;
        }

        // 验证密码
        const hashedPassword = crypto.createHash('sha256').update(password).digest('hex');
        if (hashedPassword !== post.password) {
          ctx.status = 403;
          ctx.body = { error: 'Invalid password' };
          return;
        }
      }

      // 返回完整文章
      ctx.body = post;
    } catch (error) {
      ctx.status = 500;
      ctx.body = { error: 'Failed to fetch post' };
    }
  }

  // 更新文章
  async update() {
    const { ctx } = this;
    const { id } = ctx.params;
    const { title, content, password, newPassword, summary } = ctx.request.body;

    try {
      const post = await ctx.model.Post.findByPk(id);

      if (!post) {
        ctx.status = 404;
        ctx.body = { error: 'Post not found' };
        return;
      }

      // 如果是加密文章，验证原密码
      if (post.isEncrypted) {
        if (!password) {
          ctx.status = 403;
          ctx.body = { error: 'Password is required to update encrypted post' };
          return;
        }

        const hashedPassword = crypto.createHash('sha256').update(password).digest('hex');
        if (hashedPassword !== post.password) {
          ctx.status = 403;
          ctx.body = { error: 'Invalid password' };
          return;
        }
      }

      // 更新文章
      const updates = {
        title: title || post.title,
        content: content || post.content,
        summary: summary || post.summary,
      };

      // 如果提供了新密码，更新密码
      if (newPassword) {
        updates.password = crypto.createHash('sha256').update(newPassword).digest('hex');
      }

      await post.update(updates);
      ctx.body = post;
    } catch (error) {
      ctx.status = 500;
      ctx.body = { error: 'Failed to update post' };
    }
  }

  // 删除文章
  async destroy() {
    const { ctx } = this;
    const { id } = ctx.params;
    const { password } = ctx.request.body;

    try {
      const post = await ctx.model.Post.findByPk(id);

      if (!post) {
        ctx.status = 404;
        ctx.body = { error: 'Post not found' };
        return;
      }

      // 如果是加密文章，验证密码
      if (post.isEncrypted) {
        if (!password) {
          ctx.status = 403;
          ctx.body = { error: 'Password is required to delete encrypted post' };
          return;
        }

        const hashedPassword = crypto.createHash('sha256').update(password).digest('hex');
        if (hashedPassword !== post.password) {
          ctx.status = 403;
          ctx.body = { error: 'Invalid password' };
          return;
        }
      }

      await post.destroy();
      ctx.status = 204;
    } catch (error) {
      ctx.status = 500;
      ctx.body = { error: 'Failed to delete post' };
    }
  }
}

module.exports = PostController;
