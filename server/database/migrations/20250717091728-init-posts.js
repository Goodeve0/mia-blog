'use strict';

module.exports = {
  up: async (queryInterface, Sequelize) => {
    const { INTEGER, DATE, STRING, TEXT, BOOLEAN } = Sequelize;
    await queryInterface.createTable('posts', {
      id: { type: INTEGER, primaryKey: true, autoIncrement: true },
      title: { type: STRING(100), allowNull: false },
      content: { type: TEXT, allowNull: false },
      author: { type: STRING(50), allowNull: false },
      isEncrypted: {
        type: BOOLEAN,
        allowNull: false,
        defaultValue: false,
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
    });
  },

  down: async (queryInterface) => {
    await queryInterface.dropTable('posts');
  },
};
