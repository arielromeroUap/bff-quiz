const questionService = require('../services/questionService');

const LIMITE_INFERIOR = 1;
const LIMITE_SUPERIOR = 50;

const getQuestions = async (req, res, next) => {
    try {
        let amount = Math.max(LIMITE_INFERIOR, Math.min(LIMITE_SUPERIOR, parseInt(req.query.amount) || 10));
        const category = req.query.category;

        const questions = await questionService.getQuestions({amount, category});

        res.status(200).json({
            success: true,
            total: questions.length,
            data: questions,
        });
    }
    catch (error) {
        next(error);
    }
}

module.exports = { getQuestions };