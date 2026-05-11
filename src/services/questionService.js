const apiClient = require('./apiClient');

const getQuestionsByCategory = async ({ amount, category, difficulty, type, encode, token }) => {
  const params = { amount, category };

  if (difficulty) params.difficulty = difficulty;
  if (type) params.type = type;
  if (encode) params.encode = encode;
  if (token) params.token = token;

  const response = await apiClient.get('/api.php', { params });

  return response.data;
};

module.exports = { getQuestionsByCategory };
