import { unidadCurricularRepository } from "../repository/unidadCurricular.repository";
import type { 
  CreateUnidadCurricularDto, 
  UpdateUnidadCurricularDto, 
  UnidadCurricularResponse, 
  UnidadesCurricularesListResponse 
} from "../dto/unidadCurricular.dto";

export const unidadCurricularService = {
  async fetchUnidadesCurriculares(
    page: number = 1, 
    limit: number = 10, 
    filter?: { idPlanEstudio?: number }
  ): Promise<UnidadesCurricularesListResponse> {
    const { data, error } = await unidadCurricularRepository.getAll(page, limit, filter);
    if (error) throw new Error(error);
    return data!;
  },

  async fetchUnidadCurricularById(id: number): Promise<UnidadCurricularResponse> {
    const { data, error } = await unidadCurricularRepository.getById(id);
    if (error) throw new Error(error);
    if (!data) throw new Error("Unidad curricular no encontrada");
    return data;
  },

  async createUnidadCurricular(data: CreateUnidadCurricularDto): Promise<UnidadCurricularResponse> {
    const { data: newUnidadCurricular, error } = await unidadCurricularRepository.create(data);
    if (error) throw new Error(error);
    return newUnidadCurricular!;
  },

  async updateUnidadCurricular(id: number, data: UpdateUnidadCurricularDto): Promise<UnidadCurricularResponse> {
    const { data: updated, error } = await unidadCurricularRepository.update(id, data);
    if (error) throw new Error(error);
    if (!updated) throw new Error("Unidad curricular no encontrada");
    return updated;
  },

  async deleteUnidadCurricular(id: number): Promise<boolean> {
    const { error } = await unidadCurricularRepository.delete(id);
    if (error) throw new Error(error);
    return true;
  }
};
