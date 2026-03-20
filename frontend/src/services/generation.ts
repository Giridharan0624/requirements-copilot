import api from './api';

export const generationService = {
  async generateSpecs(requirement: string) {
    const response = await api.post('/generation/generate-specs', { requirement });
    return response.data;
  }
};
