const router = require('express').Router();
const plannerController = require('../controllers/plannerController');
const optionalAuth = require('../middleware/optionalAuthMiddleware');

router.get('/daily', optionalAuth, plannerController.dailyTasks);
router.get('/video', optionalAuth, plannerController.getVideoLesson);
module.exports = router;
