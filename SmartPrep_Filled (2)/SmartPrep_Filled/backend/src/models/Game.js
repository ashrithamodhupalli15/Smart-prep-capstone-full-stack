const { DataTypes } = require('sequelize');
const sequelize = require('../config/db');

const Game = sequelize.define('Game', {
	id: { type: DataTypes.INTEGER.UNSIGNED, primaryKey: true, autoIncrement: true },
	userId: { type: DataTypes.INTEGER.UNSIGNED, allowNull: false },
	title: { type: DataTypes.STRING, allowNull: false },
	gameType: { type: DataTypes.STRING, allowNull: false }, // 'quiz', 'puzzle', 'challenge'
	points: { type: DataTypes.INTEGER, allowNull: false, defaultValue: 0 },
	level: { type: DataTypes.INTEGER, allowNull: false, defaultValue: 1 },
	totalPlayTime: { type: DataTypes.INTEGER, allowNull: false, defaultValue: 0 }, // in seconds
	streakCount: { type: DataTypes.INTEGER, allowNull: false, defaultValue: 0 },
	lastPlayedAt: { type: DataTypes.DATE },
	status: { type: DataTypes.STRING, allowNull: false, defaultValue: 'active' } // 'active', 'completed', 'paused'
}, {
	timestamps: true
});

module.exports = Game;
