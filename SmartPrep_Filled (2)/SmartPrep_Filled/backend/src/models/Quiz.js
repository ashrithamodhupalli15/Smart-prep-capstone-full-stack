const { DataTypes } = require('sequelize');
const sequelize = require('../config/db');

const Quiz = sequelize.define('Quiz', {
	id: { type: DataTypes.INTEGER.UNSIGNED, primaryKey: true, autoIncrement: true },
	title: { type: DataTypes.STRING, allowNull: false },
	exam: { type: DataTypes.STRING, allowNull: false },
	difficulty: { type: DataTypes.STRING, allowNull: false }
});

module.exports = Quiz;
