const {Router} = require('express');
const {getAllQuestions} = require('../controllers/questionController');
const { validateQuestionParams } = require('../middlewares/questionValidator');

const router = Router();

// GET /api/questions
// Ruta -> Middleware de Validación -> Controlador
router.get('/', validateQuestionParams, getAllQuestions);

module.exports = router;