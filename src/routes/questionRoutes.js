const { Router } = require("express");
const {
    getQuestionsByCategory_cont,
} = require("../controllers/questionController");

const router = Router();

router.get("/category/:categoryId", getQuestionsByCategory_cont);

module.exports = router;
