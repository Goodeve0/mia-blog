'use strict';

const Controller = require('egg').Controller;
const crypto = require('crypto');
const jwt = require('jsonwebtoken');

class LoginController extends Controller {
  async login() {
    const { ctx } = this;
    const { username, password } = ctx.request.body;

    // 验证必填字段
    if (!username || !password) {
      ctx.status = 400;
      ctx.body = { error: '用户名和密码不能为空' };
      return;
    }

    try {
      // 在实际应用中，这里应该从数据库中获取用户信息
      // 这里为了演示，使用硬编码的管理员账号
      const adminUser = {
        username: 'admin',
        // 密码: admin123
        passwordHash: '240be518fabd2724ddb6f04eeb1da5967448d7e831c08c8fa822809f74c720a9',
      };

      // 对输入的密码进行哈希
      const hashedPassword = crypto.createHash('sha256').update(password).digest('hex');

      // 验证用户名和密码
      if (username !== adminUser.username || hashedPassword !== adminUser.passwordHash) {
        ctx.status = 401;
        ctx.body = { error: '用户名或密码错误' };
        return;
      }

      // 生成 JWT token
      const token = jwt.sign(
        {
          username: adminUser.username,
          role: 'admin',
        },
        this.config.jwt.secret,
        {
          expiresIn: '24h', // token 有效期为 24 小时
        },
      );

      // 设置 cookie
      ctx.cookies.set('token', token, {
        httpOnly: true,
        maxAge: 24 * 60 * 60 * 1000, // 24 小时
        secure: false, // 开发环境下设为 false
      });

      // 返回成功响应
      ctx.body = {
        success: true,
        data: {
          username: adminUser.username,
          role: 'admin',
        },
      };
    } catch (error) {
      ctx.status = 500;
      ctx.body = { error: '登录失败，请稍后重试' };
    }
  }

  async logout() {
    const { ctx } = this;

    // 清除 cookie
    ctx.cookies.set('token', null);

    ctx.body = {
      success: true,
      message: '退出登录成功',
    };
  }

  async verify() {
    const { ctx } = this;
    const token = ctx.cookies.get('token');

    if (!token) {
      ctx.status = 401;
      ctx.body = { error: '未登录' };
      return;
    }

    try {
      // 验证 token
      const decoded = jwt.verify(token, this.config.jwt.secret);
      ctx.body = {
        success: true,
        data: {
          username: decoded.username,
          role: decoded.role,
        },
      };
    } catch (error) {
      ctx.status = 401;
      ctx.body = { error: 'token 无效或已过期' };
    }
  }
}

module.exports = LoginController;
