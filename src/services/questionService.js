const apiClient = require('./apiClient');

const getQuestions = async ({ amount, category, difficulty, type }) => {
  const params = { amount };

  if (category)   params.category   = category;
  if (difficulty) params.difficulty = difficulty;
  if (type)       params.type       = type;

  const response = await apiClient.get('/api.php', { params });

  return response.data.results;
};

module.exports = { getQuestions };
