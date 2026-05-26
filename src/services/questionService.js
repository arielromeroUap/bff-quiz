const apiClient = require('./apiClient');

const toPositiveInteger = (value, fallback) => {
  const parsed = Number.parseInt(value, 10);

  if (Number.isNaN(parsed) || parsed <= 0) {
    return fallback;
  }

  return parsed;
};

const getAllQuestions = async (query = {}) => {
  const params = {
    amount: toPositiveInteger(query.amount, 10),
  };

  if (query.category) {
    params.category = query.category;
  }

  if (query.difficulty) {
    params.difficulty = query.difficulty;
  }

  if (query.type) {
    params.type = query.type;
  }

  const response = await apiClient.get('/api.php', { params });

  return response.data.results;
};

module.exports = { getAllQuestions };