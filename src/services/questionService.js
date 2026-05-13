const apiClient = require("./apiClient");

const getQuestionsByCategory = async (categoryId) => {
    const response = await apiClient.get(
        `/api.php?amount=10&category=${categoryId}`,
    );
    return response.data.results;
};

module.exports = { getQuestionsByCategory };
