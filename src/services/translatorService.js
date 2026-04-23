import { fetchAPI, validateData, handleError } from '../utils/errorHandler.js';

const API_KEY = import.meta.env.VITE_RAPIDAPI_KEY;
const API_HOST = 'text-translator2.p.rapidapi.com';

const headers = {
  'x-rapidapi-key': API_KEY,
  'x-rapidapi-host': API_HOST,
};

const checkApiKey = () => {
  if (!API_KEY) throw new Error('API Key de RapidAPI no configurada en .env');
};

export const translateText = async (text, targetLanguage, sourceLanguage = 'auto') => {
  try {
    checkApiKey();
    const data = await fetchAPI(`https://${API_HOST}/translate`, {
      method: 'POST',
      headers: { ...headers, 'Content-Type': 'application/x-www-form-urlencoded' },
      body: new URLSearchParams({ source_language: sourceLanguage, target_language: targetLanguage, text }),
    }, 'Translator');
    return validateData(data, 'data.translatedText', 'Translator');
  } catch (error) {
    handleError(error, 'translateText');
    throw error;
  }
};

export const detectLanguage = async (text) => {
  try {
    checkApiKey();
    const data = await fetchAPI(`https://${API_HOST}/detect`, {
      method: 'POST',
      headers: { ...headers, 'Content-Type': 'application/x-www-form-urlencoded' },
      body: new URLSearchParams({ text }),
    }, 'Detect Language');
    return validateData(data, 'data.detectedLanguage', 'Detect Language');
  } catch (error) {
    handleError(error, 'detectLanguage');
    throw error;
  }
};

export const getSupportedLanguages = async () => {
  try {
    checkApiKey();
    const data = await fetchAPI(`https://${API_HOST}/languages`, {
      method: 'GET',
      headers,
    }, 'Supported Languages');
    return data.data || [];
  } catch (error) {
    handleError(error, 'getSupportedLanguages');
    throw error;
  }
};
