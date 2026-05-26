const { Router } = require('express');
const { getPreguntas } = require('../controllers/questionController');

const router = Router();

// GET /api/preguntas
router.get('/', getPreguntas);

module.exports = router;