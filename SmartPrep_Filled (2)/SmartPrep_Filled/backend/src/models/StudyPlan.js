const { DataTypes } = require('sequelize');
const sequelize = require('../config/db');

const StudyPlan = sequelize.define('StudyPlan', {
	id: { type: DataTypes.INTEGER.UNSIGNED, primaryKey: true, autoIncrement: true },
	title: { type: DataTypes.STRING, allowNull: false },
	subject: { type: DataTypes.STRING, allowNull: false },
	status: { type: DataTypes.STRING, allowNull: false, defaultValue: 'pending' }
});

module.exports = StudyPlan;
