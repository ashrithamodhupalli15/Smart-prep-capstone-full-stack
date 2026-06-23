const router = require('express').Router();
const notificationController = require('../controllers/notificationController');
const optionalAuth = require('../middleware/optionalAuthMiddleware');

router.get('/', optionalAuth, notificationController.getNotifications);
router.patch('/:id/read', optionalAuth, notificationController.markRead);

module.exports = router;
