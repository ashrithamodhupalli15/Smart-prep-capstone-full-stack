const { DataTypes } = require('sequelize');
const sequelize = require('../config/db');

const Achievement = sequelize.define('Achievement', {
	id: { type: DataTypes.INTEGER.UNSIGNED, primaryKey: true, autoIncrement: true },
	userId: { type: DataTypes.INTEGER.UNSIGNED, allowNull: false },
	title: { type: DataTypes.STRING, allowNull: false },
	description: { type: DataTypes.TEXT },
	points: { type: DataTypes.INTEGER, allowNull: false, defaultValue: 0 },
	badgeIcon: { type: DataTypes.STRING }, // URL or icon identifier
	achievementType: { type: DataTypes.STRING, allowNull: false }, // 'milestone', 'challenge', 'streak', 'skill'
	unlockedAt: { type: DataTypes.DATE, allowNull: false, defaultValue: DataTypes.NOW }
}, {
	timestamps: true
});

module.exports = Achievement;
