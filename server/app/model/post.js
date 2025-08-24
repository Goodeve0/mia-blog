'use strict';

module.exports = (app) => {
  const { STRING, INTEGER, TEXT, DATE, BOOLEAN } = app.Sequelize;

  const Post = app.model.define(
    'posts',
    {
      id: { type: INTEGER, primaryKey: true, autoIncrement: true },
      title: { type: STRING(100), allowNull: false },
      content: { type: TEXT, allowNull: false },
      author: { type: STRING(50), allowNull: false },
      isEncrypted: {
        type: BOOLEAN,
        allowNull: false,
        defaultValue: false,
        field: 'isEncrypted',
      },
      password: {
        type: STRING(100),
        allowNull: true,
      },
      summary: {
        type: STRING(500),
        allowNull: true,
      },
      created_at: DATE,
      updated_at: DATE,
    },
    {
      tableName: 'posts',
      timestamps: true,
      createdAt: 'created_at',
      updatedAt: 'updated_at',
    },
  );

  return Post;
};
