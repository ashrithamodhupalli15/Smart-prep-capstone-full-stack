const express = require('express');
const chatbotController = require('../controllers/chatbotController');
const authMiddleware = require('../middleware/authMiddleware');

const router = express.Router();

// All routes require authentication
router.use(authMiddleware);

// Send message to chatbot
router.post('/message', chatbotController.sendMessage);

// Get chat history
router.get('/history/:sessionId', chatbotController.getChatHistory);

// Provide feedback on response
router.post('/feedback/:chatId', chatbotController.provideFeedback);

module.exports = router;
