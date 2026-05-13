const { Router } = require("express");
const {
    getQuestionsByCategory_cont,
} = require("../controllers/questionController");

const questionRouter = Router();

questionRouter.get("/category/:categoryId", getQuestionsByCategory_cont);

module.exports = { questionRouter };
