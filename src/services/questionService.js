const apiClient = require('./apiClient');

const getQuestions = async ({amount, category}) => {
    const params = { amount };
    if (category) {
        params.category = category;
    }
    const respose = await apiClient.get('/api.php', { params });

    return respose.data.results.map((item) => ({
        question: item.question,
        difficulty: item.difficulty,
        answers: [...item.incorrect_answers, item.correct_answer].sort(() => Math.random() - 0.5),
    }));
}

module.exports = { getQuestions };