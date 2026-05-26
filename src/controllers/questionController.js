const questionService = require('../services/questionService');

const getPreguntas = async (req, res, next) => {
  try {
    const preguntas = await questionService.getAllQuestions(req.query);

    res.status(200).json({
      success: true,
      total: preguntas.length,
      data: preguntas,
    });
  } catch (error) {
    next(error);
  }
};

module.exports = { getPreguntas };