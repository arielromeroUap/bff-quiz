const questionService = require("../services/questionService");

const getQuestionsByCategory_cont = async (req, res, next) => {
    try {
        const result = await questionService.getQuestionsByCategory(
            req.params.id,
        );
        return res
            .status(200)
            .json({ success: true, total: data.length, data: result });
    } catch (error) {
        next(error);
    }
};

module.exports = { getQuestionsByCategory_cont };
