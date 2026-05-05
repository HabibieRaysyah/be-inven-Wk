"use strict";
/** @type {import('sequelize-cli').Migration} */
module.exports = {
  async up(queryInterface, Sequelize) {
    await queryInterface.createTable("Returns", {
      id: {
        allowNull: false,
        autoIncrement: true,
        primaryKey: true,
        type: Sequelize.BIGINT,
      },
      loand_id: {
        type: Sequelize.BIGINT,
      },
      total_item: {
        type: Sequelize.INTEGER,
      },
      notes: {
        type: Sequelize.TEXT,
      },
      date: {
        type: Sequelize.DATE,
      },
      createdAt: {
        allowNull: false,
        type: Sequelize.DATE,
      },
      updatedAt: {
        allowNull: false,
        type: Sequelize.DATE,
      },
    });
    await queryInterface.addConstraint("Returns", {
      fields: ["loand_id"], //Column FK
      type: "foreign key",
      name: "fk_custom_loan_id",
      references: {
        table: "Loans",
        field: "id",
      },
      onDelete: "CASCADE", // jika PK dihapus , data FK ikut terhapus
      onUpdate: "CASCADE", // jika PK (id) di ubah , id FK ikut terubah
    });
  },
  async down(queryInterface, Sequelize) {
    await queryInterface.dropTable("Returns");
  },
};
