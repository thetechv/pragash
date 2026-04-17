// src/types/index.ts

export interface Employee {
  _id: string;
  name: string;
  phone: string;
  email: string;
  address?: string;
  createdAt: string;
  updatedAt: string;
}

export interface EventImage {
  url: string;
  public_id?: string;
  _id: string;
}

export interface PragashEvent {
  _id: string;
  title: string;
  description?: string;
  eventDate: string;
  location: string;
  images: EventImage[];
  createdAt: string;
  updatedAt: string;
}

export interface ApiResponse<T> {
  success: boolean;
  data: T;
  message?: string;
}

export interface AuthResponse {
  success: boolean;
  token?: string;
  employee?: Employee;
  message?: string;
}
