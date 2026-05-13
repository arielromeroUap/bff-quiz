const { Router } = require('express');
const categoryRoutes  = require('./categoryRoutes');
const triviaRoutes = require('./triviaRoutes');

const router = Router();

router.use('/categories', categoryRoutes);
router.use('/questions', triviaRoutes);

module.exports = router;
