const questionService = require('../services/questionService');

const getAllQuestions = async (req, res, next) => {
    try {
        // Obtener los parámetros de consulta
        
        // Desestructuración de los parámetros de consulta con req.query
        //const { amount, category, difficulty } = req.query; //req.query es un objeto que contiene los parámetros de consulta enviados por el cliente en la URL. Al usar la desestructuración, estamos extrayendo directamente las propiedades amount, category y difficulty del objeto req.query y asignándolas a variables con el mismo nombre. Esto hace que el código sea más limpio y fácil de leer, ya que no necesitamos escribir req.query.amount, req.query.category, etc., cada vez que queramos acceder a estos valores.
        // Si 'amount' viene vacío, JavaScript le asignará automáticamente el valor 10.
        const { amount = 10, category, difficulty } = req.query;
        //antes era const amount = req.query.amount;
        //const category = req.query.category;
        //const difficulty = req.query.difficulty;
        
       // Llamar al servicio para obtener las preguntas 
        const questions = await questionService.getAllQuestions(amount, category, difficulty);
        res.status(200).json({
            success: true,
            total: questions.length,
            data: questions,
        });
    } catch (error) {
        next(error);
    }
};

module.exports = { getAllQuestions };