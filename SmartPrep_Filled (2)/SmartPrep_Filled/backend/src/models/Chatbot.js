const { DataTypes } = require('sequelize');
const sequelize = require('../config/db');

const Chatbot = sequelize.define('Chatbot', {
	id: { type: DataTypes.INTEGER.UNSIGNED, primaryKey: true, autoIncrement: true },
	userId: { type: DataTypes.INTEGER.UNSIGNED, allowNull: false },
	sessionId: { type: DataTypes.STRING, allowNull: false },
	userMessage: { type: DataTypes.TEXT, allowNull: false },
	botResponse: { type: DataTypes.TEXT, allowNull: false },
	topic: { type: DataTypes.STRING }, // topic of conversation
	sentiment: { type: DataTypes.STRING }, // 'positive', 'neutral', 'negative'
	responseTime: { type: DataTypes.INTEGER }, // in milliseconds
	isHelpful: { type: DataTypes.BOOLEAN }
}, {
	timestamps: true
});

module.exports = Chatbot;
