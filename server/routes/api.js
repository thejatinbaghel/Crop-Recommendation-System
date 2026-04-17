const express = require('express');
const router = express.Router();
const { getRecommendation } = require('../controllers/cropController');
const { chatWithAssistant } = require('../controllers/chatController');

router.post('/recommend-crop', getRecommendation);
router.post('/chat', chatWithAssistant);

module.exports = router;
