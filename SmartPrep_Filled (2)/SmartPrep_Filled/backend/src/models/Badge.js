const { DataTypes } = require('sequelize');
const sequelize = require('../config/db');

const Badge = sequelize.define('Badge', {
	id: { type: DataTypes.INTEGER.UNSIGNED, primaryKey: true, autoIncrement: true },
	name: { type: DataTypes.STRING, allowNull: false, unique: true },
	description: { type: DataTypes.TEXT },
	icon: { type: DataTypes.STRING }, // URL or icon identifier
	requirement: { type: DataTypes.STRING, allowNull: false }, // Description of how to earn
	pointsValue: { type: DataTypes.INTEGER, allowNull: false, defaultValue: 0 },
	badgeLevel: { type: DataTypes.STRING, allowNull: false, defaultValue: 'bronze' }, // 'bronze', 'silver', 'gold', 'platinum'
	isActive: { type: DataTypes.BOOLEAN, allowNull: false, defaultValue: true }
}, {
	timestamps: true
});

module.exports = Badge;
