const router = require('express').Router();
const aiController = require('../controllers/aiController');
const optionalAuth = require('../middleware/optionalAuthMiddleware');

router.get('/features', optionalAuth, aiController.listFeatures);
router.post('/ask', optionalAuth, aiController.handleAiRequest);

module.exports = router;
