'use strict';

module.exports = (app) => {
  const { router, controller } = app;

  // 文章相关路由
  router.post('/api/posts', controller.post.create); // 创建文章
  router.get('/api/posts', controller.post.index); // 获取文章列表
  router.get('/api/posts/:id', controller.post.show); // 获取单篇文章
  router.put('/api/posts/:id', controller.post.update); // 更新文章
  router.delete('/api/posts/:id', controller.post.destroy); // 删除文章
  router.get('/api/login', controller); //登陆验证
};
