const { Router } = require('express');
const { getQuestionsByCategory } = require('../controllers/questionController');

const router = Router();

// GET /api/questions?category=&amount=&difficulty=&type=&encode=&token=
router.get('/', getQuestionsByCategory);

module.exports = router;
