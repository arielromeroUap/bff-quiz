const questionService = require('../services/questionService');

const getQuestions = async (req, res, next) => {
  try {
    const { amount = 10, category, difficulty, type } = req.query;

    const questions = await questionService.getQuestions({ amount, category, difficulty, type });

    res.status(200).json({
      success: true,
      total: questions.length,
      data: questions,
    });
  } catch (error) {
    next(error);
  }
};

module.exports = { getQuestions };
