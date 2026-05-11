const questionService = require('../services/questionService');

const getQuestionsByCategory = async (req, res, next) => {
  try {
    const { amount = 10, category, difficulty, type, encode, token } = req.query;

    if (!category) {
      return res.status(400).json({ success: false, message: 'El parámetro category es obligatorio' });
    }

    const data = await questionService.getQuestionsByCategory({ amount, category, difficulty, type, encode, token });

    res.status(200).json({
      success: true,
      total: data.results.length,
      data: data.results,
    });
  } catch (error) {
    next(error);
  }
};

module.exports = { getQuestionsByCategory };
