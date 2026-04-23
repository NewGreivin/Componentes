import { fetchAPI, handleError } from '../utils/errorHandler.js';

const BASE_URL = 'https://the-trivia-api.com/v2';

export const getTriviaQuestions = async (options = {}) => {
  try {
    const { limit = 10, category = '', difficulty = '' } = options;
    let url = `${BASE_URL}/questions?limit=${limit}`;
    if (category) url += `&categories=${category}`;
    if (difficulty) url += `&difficulties=${difficulty}`;
    return await fetchAPI(url, {}, 'Trivia');
  } catch (error) {
    handleError(error, 'getTriviaQuestions');
    throw error;
  }
};

export const getTriviaCategories = async () => {
  try {
    return await fetchAPI(`${BASE_URL}/categories`, {}, 'Trivia Categorías');
  } catch (error) {
    handleError(error, 'getTriviaCategories');
    throw error;
  }
};

export const getRandomTriviaQuestion = async () => {
  try {
    const data = await fetchAPI(`${BASE_URL}/questions?limit=1`, {}, 'Trivia Random');
    return data[0] || data;
  } catch (error) {
    handleError(error, 'getRandomTriviaQuestion');
    throw error;
  }
};
