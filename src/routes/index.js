const { Router } = require('express');
const categoryRoutes  = require('./categoryRoutes');
const questionRoutes = require('./questionRoutes');


const router = Router();

router.use('/categories', categoryRoutes);
router.use('/preguntas', questionRoutes);


module.exports = router;
