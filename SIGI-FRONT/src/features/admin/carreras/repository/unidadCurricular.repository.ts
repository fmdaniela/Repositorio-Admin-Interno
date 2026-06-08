import { axiosClient } from "@/core/api/axios.client";
import { handleApiError } from "@/core/api/api.handler";
import type { ApiResponse } from "@/core/api/api.handler";
import type { 
  UnidadCurricularResponse, 
  CreateUnidadCurricularDto, 
  UpdateUnidadCurricularDto, 
  UnidadesCurricularesListResponse 
} from "../dto/unidadCurricular.dto";

export const unidadCurricularRepository = {
  async getAll(
    page: number = 1, 
    limit: number = 10, 
    filter?: { idPlanEstudio?: number }
  ): Promise<ApiResponse<UnidadesCurricularesListResponse>> {
    try {
      const params: Record<string, string | number> = { page, limit };
      if (filter?.idPlanEstudio) params.idPlanEstudio = filter.idPlanEstudio;
      
      const response = await axiosClient.get<UnidadesCurricularesListResponse>("/unidades-curriculares", { params });
      return { data: response.data, error: null, status: response.status };
    } catch (error) {
      return handleApiError<UnidadesCurricularesListResponse>(error);
    }
  },

  async getById(id: number): Promise<ApiResponse<UnidadCurricularResponse>> {
    try {
      const response = await axiosClient.get<UnidadCurricularResponse>(`/unidades-curriculares/${id}`);
      return { data: response.data, error: null, status: response.status };
    } catch (error) {
      return handleApiError<UnidadCurricularResponse>(error);
    }
  },

  async create(data: CreateUnidadCurricularDto): Promise<ApiResponse<UnidadCurricularResponse>> {
    try {
      const response = await axiosClient.post<UnidadCurricularResponse>("/unidades-curriculares", data);
      return { data: response.data, error: null, status: response.status };
    } catch (error) {
      return handleApiError<UnidadCurricularResponse>(error);
    }
  },

  async update(id: number, data: UpdateUnidadCurricularDto): Promise<ApiResponse<UnidadCurricularResponse>> {
    try {
      const response = await axiosClient.put<UnidadCurricularResponse>(`/unidades-curriculares/${id}`, data);
      return { data: response.data, error: null, status: response.status };
    } catch (error) {
      return handleApiError<UnidadCurricularResponse>(error);
    }
  },

  async delete(id: number): Promise<ApiResponse<void>> {
    try {
      const response = await axiosClient.delete(`/unidades-curriculares/${id}`);
      return { data: response.data, error: null, status: response.status };
    } catch (error) {
      return handleApiError<void>(error);
    }
  }
};
