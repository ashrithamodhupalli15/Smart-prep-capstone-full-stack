const express = require('express');
const gameController = require('../controllers/gameController');
const optionalAuth = require('../middleware/optionalAuthMiddleware');

const router = express.Router();

router.use(optionalAuth);

// Get user's game profile
router.get('/profile', gameController.getGameProfile);

// Create a new game
router.post('/create', gameController.createGame);

// Update game progress
router.put('/update/:gameId', gameController.updateGameProgress);

// Get all badges
router.get('/badges', gameController.getAllBadges);

// Unlock achievement
router.post('/achievement/unlock', gameController.unlockAchievement);

// Get leaderboard
router.get('/leaderboard', gameController.getLeaderboard);

// Spin wheel & rewards
router.post('/spin', gameController.spinWheel);
router.post('/daily-reward', gameController.claimDailyReward);
router.get('/compliment', gameController.getCompliment);

module.exports = router;
