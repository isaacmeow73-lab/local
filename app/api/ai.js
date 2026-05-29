import axios from 'axios';

export async function getAIRecommendations(query) {
  try {
    const backend = process.env.BACKEND_URL || 'http://localhost:5000';
    const response = await axios.post(`${backend}/ai-search`, { query });
    return response.data;
  } catch (error) {
    console.error('getAIRecommendations error', error);
    throw error;
  }
}
