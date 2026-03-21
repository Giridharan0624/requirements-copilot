import api from './api';

export const generationService = {
  async generateSpecs(requirement: string) {
    const response = await api.post('/generation/generate-specs', { requirement });
    return response.data;
  },

  async getHistory() {
    const response = await api.get('/history/');
    return response.data;
  },

  async getHistoryItem(id: number) {
    const response = await api.get(`/history/${id}`);
    return response.data;
  },

  async downloadSpecsZip(id: number) {
    const response = await api.get(`/history/${id}/download/zip`, {
      responseType: 'blob',
    });
    return response.data;
  }
};
