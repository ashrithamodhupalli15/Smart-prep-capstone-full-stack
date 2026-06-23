const router = require('express').Router();
const quizController = require('../controllers/quizController');
const authMiddleware = require('../middleware/authMiddleware');

router.get('/list', authMiddleware, quizController.listExams);
router.get('/questions', authMiddleware, quizController.getQuestions);
router.post('/submit', authMiddleware, quizController.submitQuiz);
module.exports = router;
