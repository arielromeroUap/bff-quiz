const questionService = require('../services/questionService');

const getQuestions = async (req, res, next) => {
    try {
        const questions = await questionService.getQuestions();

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