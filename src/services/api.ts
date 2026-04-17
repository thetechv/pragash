// src/services/api.ts
import axios from 'axios';
import { Employee, PragashEvent, ApiResponse, AuthResponse } from '@/types';

const API_BASE = '/api/v0';

const client = axios.create({
  baseURL: API_BASE,
  headers: {
    'Content-Type': 'application/json',
  },
});

export const apiService = {
  // Auth
  login: async (credentials: any): Promise<AuthResponse> => {
    const { data } = await client.post('/employee/login', credentials);
    return data;
  },
  logout: async (): Promise<ApiResponse<null>> => {
    const { data } = await client.post('/employee/logout');
    return data;
  },

  // Employees
  getEmployees: async (): Promise<ApiResponse<Employee[]>> => {
    const { data } = await client.get('/employee');
    return data;
  },
  createEmployee: async (employee: Partial<Employee>): Promise<ApiResponse<Employee>> => {
    const { data } = await client.post('/employee', employee);
    return data;
  },

  // Events
  getEvents: async (): Promise<ApiResponse<PragashEvent[]>> => {
    const { data } = await client.get('/event');
    return data;
  },
  getEventById: async (id: string): Promise<ApiResponse<PragashEvent>> => {
    const { data } = await client.get(`/event/${id}`);
    return data;
  },
  createEvent: async (event: Partial<PragashEvent>): Promise<ApiResponse<PragashEvent>> => {
    const { data } = await client.post('/event', event);
    return data;
  },
  updateEvent: async (id: string, event: Partial<PragashEvent>): Promise<ApiResponse<PragashEvent>> => {
    const { data } = await client.put(`/event/${id}`, event);
    return data;
  },
  deleteEvent: async (id: string): Promise<ApiResponse<null>> => {
    const { data } = await client.delete(`/event/${id}`);
    return data;
  },
};
