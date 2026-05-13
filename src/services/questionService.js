const apiClient = require('./apiClient');

const getQuestions = async ({ amount, category }) => {
  const params = { amount: Number(amount) }
  if (category !== undefined) {
    params.category = category;
  }
  const response = await apiClient.get('/api.php', { params });

  return response.data.results;

};


module.exports  = { getQuestions };