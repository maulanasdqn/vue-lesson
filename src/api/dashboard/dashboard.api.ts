import apiClient from '@/libs/api/client';
import type { DashboardStats } from './dashboard.types';

export type { DashboardStats };

export const dashboardApi = {
  getStats: async (): Promise<DashboardStats> => {
    const response = await apiClient.get<DashboardStats>('/dashboard/stats');
    return response.data;
  },
};
