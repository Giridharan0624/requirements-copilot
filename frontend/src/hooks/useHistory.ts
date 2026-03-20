import { useState, useEffect, useCallback } from 'react';
import { historyService, HistoryItem } from '../services/history';

export function useHistory() {
  const [history, setHistory] = useState<HistoryItem[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  const fetchHistory = useCallback(async () => {
    setIsLoading(true);
    try {
      const data = await historyService.getHistoryList();
      setHistory(data);
    } catch (e) {
      console.error("Failed to fetch history");
    } finally {
      setIsLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchHistory();
  }, [fetchHistory]);

  const deleteHistory = async (id: number) => {
    await historyService.deleteHistory(id);
    setHistory(prev => prev.filter(item => item.id !== id));
  };

  const getDetails = async (id: number) => {
    return await historyService.getHistoryById(id);
  };

  return { history, isLoading, fetchHistory, deleteHistory, getDetails };
}
