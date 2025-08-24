'use strict';

module.exports = (app) => {
  const { STRING, INTEGER, ENUM, DATE } = app.Sequelize;

  const User = app.model.define(
    'users',
    {
      id: {
        type: INTEGER,
        primaryKey: true,
        autoIncrement: true,
      },
      username: {
        type: STRING(50),
        allowNull: false,
        unique: true,
        validate: {
          len: [3, 50],
        },
      },
      password: {
        type: STRING(64), // SHA-256 哈希值长度为 64 字符
        allowNull: false,
      },
      role: {
        type: ENUM('admin', 'editor', 'viewer'),
        allowNull: false,
        defaultValue: 'viewer',
      },
      email: {
        type: STRING(100),
        allowNull: true,
        validate: {
          isEmail: true,
        },
      },
      last_login: {
        type: DATE,
        allowNull: true,
      },
      created_at: DATE,
      updated_at: DATE,
    },
    {
      timestamps: true,
      createdAt: 'created_at',
      updatedAt: 'updated_at',
      tableName: 'users',
      indexes: [
        {
          unique: true,
          fields: ['username'],
        },
        {
          unique: true,
          fields: ['email'],
        },
      ],
    },
  );

  return User;
};

