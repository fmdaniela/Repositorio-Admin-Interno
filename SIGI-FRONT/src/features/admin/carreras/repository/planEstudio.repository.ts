import { axiosClient } from "@/core/api/axios.client";
import { handleApiError } from "@/core/api/api.handler";
import type { ApiResponse } from "@/core/api/api.handler";
import type { 
  PlanEstudioResponse, 
  CreatePlanEstudioDto, 
  UpdatePlanEstudioDto, 
  PlanesEstudioListResponse 
} from "../dto/planEstudio.dto";

export const planEstudioRepository = {
  async getAll(
    page: number = 1, 
    limit: number = 10, 
    filter?: { idCarrera?: number }
  ): Promise<ApiResponse<PlanesEstudioListResponse>> {
    try {
      const params: Record<string, string | number> = { page, limit };
      if (filter?.idCarrera) params.idCarrera = filter.idCarrera;
      
      const response = await axiosClient.get<PlanesEstudioListResponse>("/planes-estudios", { params });
      return { data: response.data, error: null, status: response.status };
    } catch (error) {
      return handleApiError<PlanesEstudioListResponse>(error);
    }
  },

  async getById(id: number): Promise<ApiResponse<PlanEstudioResponse>> {
    try {
      const response = await axiosClient.get<PlanEstudioResponse>(`/planes-estudios/${id}`);
      return { data: response.data, error: null, status: response.status };
    } catch (error) {
      return handleApiError<PlanEstudioResponse>(error);
    }
  },

  async create(data: CreatePlanEstudioDto): Promise<ApiResponse<PlanEstudioResponse>> {
    try {
      const response = await axiosClient.post<PlanEstudioResponse>("/planes-estudios", data);
      return { data: response.data, error: null, status: response.status };
    } catch (error) {
      return handleApiError<PlanEstudioResponse>(error);
    }
  },

  async update(id: number, data: UpdatePlanEstudioDto): Promise<ApiResponse<PlanEstudioResponse>> {
    try {
      const response = await axiosClient.put<PlanEstudioResponse>(`/planes-estudios/${id}`, data);
      return { data: response.data, error: null, status: response.status };
    } catch (error) {
      return handleApiError<PlanEstudioResponse>(error);
    }
  },

  async delete(id: number): Promise<ApiResponse<void>> {
    try {
      const response = await axiosClient.delete(`/planes-estudios/${id}`);
      return { data: response.data, error: null, status: response.status };
    } catch (error) {
      return handleApiError<void>(error);
    }
  }
};
