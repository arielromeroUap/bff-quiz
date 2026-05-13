const apiClient = require('./apiClient');

const getQuestions = async (amount = 10, category, difficulty, type) => { // Parámetros opcionales para filtrar las preguntas
  // Construimos los parámetros de búsqueda de forma dinámica
  const params = { amount }; // Siempre incluimos la cantidad de preguntas solicitadas
  if (category) params.category = category; 
  if (difficulty) params.difficulty = difficulty;
  if (type) params.type = type;

  const response = await apiClient.get('/api.php', { params }); 
  return response.data.results; // Devolvemos solo el array de preguntas
};

module.exports = { getQuestions }; 