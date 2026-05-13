const { Router } = require('express');
const { getQuestions } = require('../controllers/questionController');

const router = Router();

router.get('/', getQuestions);

module.exports = router