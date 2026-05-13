const { Router } = require("express");
const categoryRoutes = require("./categoryRoutes");
const { questionRouter } = require("./questionRoutes");

const router = Router();

router.use("/categories", categoryRoutes);
router.use("/questions", questionRouter);

module.exports = router;
