const apiClient = require('./apiClient');

const getQuestions = async ({amount, category}) => {
    const params = { amount };
    if (category) {
        params.category = category;
    }
    const respose = await apiClient.get('/api.php', { params });

    return respose.data.results;
}

module.exports = { getQuestions };