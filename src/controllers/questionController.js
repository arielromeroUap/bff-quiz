const questionService = require("../services/questionService");

const getQuestionsByCategory_cont = async (req, res, next) => {
    try {
        const result = await questionService.getQuestionsByCategory(
            req.params.categoryId,
        );
        res.status(200).json({
            success: true,
            total: result.length,
            data: result,
        });
    } catch (error) {
        next(error);
    }
};

module.exports = { getQuestionsByCategory_cont };
