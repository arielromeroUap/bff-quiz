const { Router } = require('express');
const categoryRoutes  = require('./categoryRoutes');
const questionRoutes = require('./questionRoutes'); // Importar las rutas de preguntas


const router = Router();

router.use('/categories', categoryRoutes);
router.use('/questions', questionRoutes);// ruta para las preguntas


module.exports = router;
