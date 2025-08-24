'use strict';

module.exports = (appInfo) => {
  const config = (exports = {});

  // use for cookie sign key, should change to your own and keep security
  config.keys = appInfo.name + '_{{keys}}';

  // add your config here
  config.middleware = [];

  // change to your own sequelize configurations
  config.sequelize = {
    dialect: 'mysql',
    host: 'localhost',
    port: 3306,
    database: 'mia-blog-default',
    username: 'root',
    password: '123456',
    define: {
      // 禁用字段名转换
      underscored: false,
      // 启用驼峰命名
      freezeTableName: true,
    },
    logging: console.log, // 添加这行来显示 SQL 查询日志
  };

  // 关闭 CSRF 验证
  config.security = {
    csrf: {
      enable: false,
    },
    domainWhiteList: ['http://localhost:3000'], // 允许访问的域名白名单
  };

  // CORS 配置
  config.cors = {
    origin: 'http://localhost:3000', // 允许前端域名访问
    allowMethods: 'GET,HEAD,PUT,POST,DELETE,PATCH,OPTIONS',
    credentials: true, // 允许携带 cookie
  };

  // JWT 配置
  config.jwt = {
    secret: 'your-secret-key-here', // 请更换为你自己的密钥
    sign: {
      expiresIn: '24h', // token 有效期为 24 小时
    },
  };

  return config;
};
