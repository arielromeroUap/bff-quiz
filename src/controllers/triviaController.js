const triviaService = require('../services/triviaService');

const getQuestions = async (req, res, next) => { 
  try {
    const { amount, category, difficulty, type } = req.query; 
    const questions = await triviaService.getQuestions(amount, category, difficulty, type);

    res.status(200).json({
      success: true,
      count: questions.length, 
      data: questions, // Devolvemos el array de preguntas directamente en la propiedad "data"
    });
  } catch (error) {
    next(error); 
  }
};

module.exports = { getQuestions };