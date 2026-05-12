const { Router } = require('express');
const categoryRoutes  = require('./categoryRoutes');
const questionRoutes  = require('./questionRoutes');


const router = Router();
//Aca va a estar todas mis rutas
router.use('/categories', categoryRoutes);

//mi seccion
router.use('/questions', questionRoutes);

module.exports = router;
