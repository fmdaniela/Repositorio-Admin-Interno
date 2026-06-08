import { axiosClient } from "@/core/api/axios.client";
import { handleApiError } from "@/core/api/api.handler";
import type { ApiResponse } from "@/core/api/api.handler";
import type { 
  CarreraResponse, 
  CreateCarreraDto, 
  UpdateCarreraDto, 
  CarrerasListResponse 
} from "../dto/carrera.dto";

export const carreraRepository = {
  async getAll(
    page: number = 1, 
    limit: number = 10, 
    filter?: { nombre?: string }
  ): Promise<ApiResponse<CarrerasListResponse>> {
    try {
      const params: Record<string, string | number> = { page, limit };
      if (filter?.nombre) params.nombre = filter.nombre;
      
      const response = await axiosClient.get<CarrerasListResponse>("/carreras", { params });
      return { data: response.data, error: null, status: response.status };
    } catch (error) {
      return handleApiError<CarrerasListResponse>(error);
    }
  },

  async getById(id: number): Promise<ApiResponse<CarreraResponse>> {
    try {
      const response = await axiosClient.get<CarreraResponse>(`/carreras/${id}`);
      return { data: response.data, error: null, status: response.status };
    } catch (error) {
      return handleApiError<CarreraResponse>(error);
    }
  },

  async create(data: CreateCarreraDto): Promise<ApiResponse<CarreraResponse>> {
    try {
      const response = await axiosClient.post<CarreraResponse>("/carreras", data);
      return { data: response.data, error: null, status: response.status };
    } catch (error) {
      return handleApiError<CarreraResponse>(error);
    }
  },

  async update(id: number, data: UpdateCarreraDto): Promise<ApiResponse<CarreraResponse>> {
    try {
      const response = await axiosClient.put<CarreraResponse>(`/carreras/${id}`, data);
      return { data: response.data, error: null, status: response.status };
    } catch (error) {
      return handleApiError<CarreraResponse>(error);
    }
  },

  async delete(id: number): Promise<ApiResponse<void>> {
    try {
      const response = await axiosClient.delete(`/carreras/${id}`);
      return { data: response.data, error: null, status: response.status };
    } catch (error) {
      return handleApiError<void>(error);
    }
  }
};
