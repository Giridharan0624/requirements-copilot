import api from './api';

export interface HistoryItem {
  id: number;
  requirement: string;
  created_at: string;
}

export const historyService = {
  async getHistoryList(): Promise<HistoryItem[]> {
    const response = await api.get('/history/');
    return response.data;
  },

  async getHistoryById(id: number) {
    const response = await api.get(`/history/${id}`);
    return response.data;
  },

  async deleteHistory(id: number) {
    await api.delete(`/history/${id}`);
  }
};
