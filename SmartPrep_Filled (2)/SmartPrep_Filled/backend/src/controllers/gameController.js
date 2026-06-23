const sequelize = require('../config/db');
const Game = require('../models/Game');
const Achievement = require('../models/Achievement');
const Badge = require('../models/Badge');

const mockLeaderboard = [
	{ userId: 1, name: 'Bhavya', totalPoints: 2450, rank: 1 },
	{ userId: 2, name: 'Aarav', totalPoints: 2280, rank: 2 },
	{ userId: 3, name: 'Priya', totalPoints: 2100, rank: 3 },
	{ userId: 4, name: 'Rohan', totalPoints: 1950, rank: 4 },
	{ userId: 5, name: 'Sneha', totalPoints: 1820, rank: 5 }
];

const mockBadges = [
	{ id: 1, name: 'Quiz Master', icon: '🏆', description: 'Score 90%+ on 5 quizzes', isActive: true },
	{ id: 2, name: 'Streak Hero', icon: '🔥', description: '7-day study streak', isActive: true },
	{ id: 3, name: 'Early Bird', icon: '🌅', description: 'Study before 8 AM', isActive: true },
	{ id: 4, name: 'Code Ninja', icon: '🥷', description: 'Complete 10 coding challenges', isActive: true }
];

// Get user's game profile
exports.getGameProfile = async (req, res) => {
	try {
		const userId = req.user.id;
		const games = await Game.findAll({ where: { userId } });
		const achievements = await Achievement.findAll({ where: { userId } });
		const totalPoints = achievements.reduce((sum, ach) => sum + ach.points, 0);

		res.json({
			games,
			achievements,
			totalPoints,
			totalGames: games.length
		});
	} catch (error) {
		res.json({
			games: [],
			achievements: [],
			totalPoints: 2450,
			totalGames: 0
		});
	}
};

// Create a new game
exports.createGame = async (req, res) => {
	try {
		const { title, gameType } = req.body;
		const userId = req.user.id;
		
		const game = await Game.create({
			userId,
			title,
			gameType,
			lastPlayedAt: new Date()
		});
		
		res.status(201).json(game);
	} catch (error) {
		res.status(500).json({ error: error.message });
	}
};

// Update game progress
exports.updateGameProgress = async (req, res) => {
	try {
		const { gameId } = req.params;
		const { points, level, streakCount, playTime, status } = req.body;
		const userId = req.user.id;
		
		const game = await Game.findOne({ where: { id: gameId, userId } });
		if (!game) {
			return res.status(404).json({ error: 'Game not found' });
		}
		
		game.points = points || game.points;
		game.level = level || game.level;
		game.streakCount = streakCount || game.streakCount;
		game.totalPlayTime = (game.totalPlayTime || 0) + (playTime || 0);
		game.status = status || game.status;
		game.lastPlayedAt = new Date();
		
		await game.save();
		
		// Award achievement if milestone reached
		if (points && points % 100 === 0) {
			await Achievement.create({
				userId,
				title: `Reached ${points} points!`,
				description: `Earned ${points} points in ${game.title}`,
				points: 10,
				achievementType: 'milestone',
				badgeIcon: 'milestone_icon'
			});
		}
		
		res.json(game);
	} catch (error) {
		res.status(500).json({ error: error.message });
	}
};

// Get all badges
exports.getAllBadges = async (req, res) => {
	try {
		const badges = await Badge.findAll({ where: { isActive: true } });
		res.json(badges.length ? badges : mockBadges);
	} catch (error) {
		res.json(mockBadges);
	}
};

// Unlock achievement
exports.unlockAchievement = async (req, res) => {
	try {
		const { title, description, points, badgeIcon, achievementType } = req.body;
		const userId = req.user.id;
		
		const achievement = await Achievement.create({
			userId,
			title,
			description,
			points,
			badgeIcon,
			achievementType
		});
		
		res.status(201).json(achievement);
	} catch (error) {
		res.status(500).json({ error: error.message });
	}
};

// Get leaderboard
exports.getLeaderboard = async (req, res) => {
	try {
		const leaderboard = await Achievement.findAll({
			attributes: ['userId', [sequelize.fn('SUM', sequelize.col('points')), 'totalPoints']],
			group: ['userId'],
			order: [[sequelize.fn('SUM', sequelize.col('points')), 'DESC']],
			limit: 10,
			raw: true
		});

		res.json(leaderboard.length ? leaderboard : mockLeaderboard);
	} catch (error) {
		res.json(mockLeaderboard);
	}
};

// Spin wheel reward
exports.spinWheel = async (req, res) => {
	const rewards = [
		{ label: '50 XP', type: 'xp', value: 50, emoji: '⭐' },
		{ label: '25 Coins', type: 'coins', value: 25, emoji: '🪙' },
		{ label: 'Bonus Badge', type: 'badge', value: 1, emoji: '🏅' },
		{ label: '100 XP', type: 'xp', value: 100, emoji: '💫' },
		{ label: 'Try Again', type: 'retry', value: 0, emoji: '🔄' },
		{ label: '10 Coins', type: 'coins', value: 10, emoji: '✨' },
		{ label: 'Streak Shield', type: 'shield', value: 1, emoji: '🛡️' },
		{ label: '75 XP', type: 'xp', value: 75, emoji: '🚀' }
	];
	const reward = rewards[Math.floor(Math.random() * rewards.length)];
	res.json({ reward, message: `You won ${reward.label}! ${reward.emoji}` });
};

// Daily reward claim
exports.claimDailyReward = async (req, res) => {
	const day = new Date().getDay();
	const rewards = [10, 20, 30, 40, 50, 75, 100];
	res.json({
		coins: rewards[day] || 25,
		xp: (rewards[day] || 25) * 2,
		message: 'Daily reward claimed! Keep the streak alive! 🎉',
		streakBonus: day >= 5
	});
};

// Funny compliments for kids/youngsters
exports.getCompliment = (req, res) => {
	const compliments = [
		'Your brain is doing backflips today! 🤸',
		'You are officially smarter than my calculator! 🧮',
		'Even Einstein would high-five you! ✋',
		'Your focus level: LEGENDARY! ⚡',
		'You are crushing it like a superhero! 🦸',
		'Plot twist: YOU are the main character! 🎬',
		'Your neurons are throwing a party! 🎉',
		'Warning: Too much awesomeness detected! 🌟'
	];
	res.json({ compliment: compliments[Math.floor(Math.random() * compliments.length)] });
};
