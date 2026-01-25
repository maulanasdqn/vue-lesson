import apiClient from '@/libs/api/client';
import { usersApiMock } from './users.api.mock';
import type {
  User,
  CreateUserDto,
  UpdateUserDto,
  GetUsersParams,
  GetUsersResponse,
} from './users.types';

export type {
  User,
  CreateUserDto,
  UpdateUserDto,
  GetUsersParams,
  GetUsersResponse,
};

const USE_MOCK_API = true;

const usersApiReal = {
  getUsers: async (params?: GetUsersParams): Promise<GetUsersResponse> => {
    const response = await apiClient.get<GetUsersResponse>('/users', { params });
    return response.data;
  },

  getUserById: async (id: string): Promise<User> => {
    const response = await apiClient.get<User>(`/users/${id}`);
    return response.data;
  },

  createUser: async (data: CreateUserDto): Promise<User> => {
    const response = await apiClient.post<User>('/users', data);
    return response.data;
  },

  updateUser: async (id: string, data: UpdateUserDto): Promise<User> => {
    const response = await apiClient.patch<User>(`/users/${id}`, data);
    return response.data;
  },

  deleteUser: async (id: string): Promise<void> => {
    await apiClient.delete(`/users/${id}`);
  },
};

export const usersApi = USE_MOCK_API ? usersApiMock : usersApiReal;
