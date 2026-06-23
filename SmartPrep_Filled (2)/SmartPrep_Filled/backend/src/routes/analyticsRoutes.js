const router = require('express').Router();
const analyticsController = require('../controllers/analyticsController');
const optionalAuth = require('../middleware/optionalAuthMiddleware');

router.get('/summary', optionalAuth, analyticsController.dashboardSummary);
module.exports = router;
