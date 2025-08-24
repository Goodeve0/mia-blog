'use strict';

module.exports = {
  // 数据库插件
  sequelize: {
    enable: true,
    package: 'egg-sequelize',
  },
  // CORS 插件
  cors: {
    enable: true,
    package: 'egg-cors',
  },
  // JWT 插件
  jwt: {
    enable: true,
    package: 'egg-jwt',
  },
};
