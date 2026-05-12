const apiClient = require('./apiClient');

const getQuestions = async (query) => {
  const { amount = 5, category, difficulty, type } = query;

  const response = await apiClient.get('/api.php', {
    params: { amount, category, difficulty, type },
  });

  return response.data.results;
};

module.exports = { getQuestions };