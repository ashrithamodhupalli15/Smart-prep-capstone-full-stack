const { DataTypes } = require('sequelize');
const sequelize = require('../config/db');

const Result = sequelize.define('Result', {
	id: { type: DataTypes.INTEGER.UNSIGNED, primaryKey: true, autoIncrement: true },
	score: { type: DataTypes.INTEGER.UNSIGNED, allowNull: false },
	total: { type: DataTypes.INTEGER.UNSIGNED, allowNull: false },
	passed: { type: DataTypes.BOOLEAN, allowNull: false, defaultValue: false }
});

module.exports = Result;
