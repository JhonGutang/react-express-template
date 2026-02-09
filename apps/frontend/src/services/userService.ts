import api from '../lib/api';
import { User, CreateUserDto, UpdateUserDto, ApiResponse } from '../types';

export const userService = {
  async getAll(): Promise<User[]> {
    const response = await api.get<ApiResponse<User[]>>('/users');
    return response.data.data || [];
  },

  async getById(id: number): Promise<User> {
    const response = await api.get<ApiResponse<User>>(`/users/${id}`);
    if (!response.data.data) {
      throw new Error('User not found');
    }
    return response.data.data;
  },

  async create(data: CreateUserDto): Promise<User> {
    const response = await api.post<ApiResponse<User>>('/users', data);
    if (!response.data.data) {
      throw new Error(response.data.error || 'Failed to create user');
    }
    return response.data.data;
  },

  async update(id: number, data: UpdateUserDto): Promise<User> {
    const response = await api.put<ApiResponse<User>>(`/users/${id}`, data);
    if (!response.data.data) {
      throw new Error(response.data.error || 'Failed to update user');
    }
    return response.data.data;
  },

  async delete(id: number): Promise<void> {
    await api.delete(`/users/${id}`);
  },
};
