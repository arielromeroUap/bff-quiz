const apiClient = require('./apiClient');

const getAllQuestions = async (amount, category, difficulty) =>
{
    const params = {
        amount: amount, //si la llave y el valor son iguales, se puede escribir solo una vez
        category,
        difficulty
    };
    const response = await apiClient.get('/api.php', { params });
    return response.data.results;
}

module.exports = { getAllQuestions };