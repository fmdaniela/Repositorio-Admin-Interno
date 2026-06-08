import { planEstudioRepository } from "../repository/planEstudio.repository";
import type { 
  CreatePlanEstudioDto, 
  UpdatePlanEstudioDto, 
  PlanEstudioResponse, 
  PlanesEstudioListResponse 
} from "../dto/planEstudio.dto";

export const planEstudioService = {
  async fetchPlanesEstudio(
    page: number = 1, 
    limit: number = 10, 
    filter?: { idCarrera?: number }
  ): Promise<PlanesEstudioListResponse> {
    const { data, error } = await planEstudioRepository.getAll(page, limit, filter);
    if (error) throw new Error(error);
    return data!;
  },

  async fetchPlanEstudioById(id: number): Promise<PlanEstudioResponse> {
    const { data, error } = await planEstudioRepository.getById(id);
    if (error) throw new Error(error);
    if (!data) throw new Error("Plan de estudio no encontrado");
    return data;
  },

  async createPlanEstudio(data: CreatePlanEstudioDto): Promise<PlanEstudioResponse> {
    const { data: newPlanEstudio, error } = await planEstudioRepository.create(data);
    if (error) throw new Error(error);
    return newPlanEstudio!;
  },

  async updatePlanEstudio(id: number, data: UpdatePlanEstudioDto): Promise<PlanEstudioResponse> {
    const { data: updated, error } = await planEstudioRepository.update(id, data);
    if (error) throw new Error(error);
    if (!updated) throw new Error("Plan de estudio no encontrado");
    return updated;
  },

  async deletePlanEstudio(id: number): Promise<boolean> {
    const { error } = await planEstudioRepository.delete(id);
    if (error) throw new Error(error);
    return true;
  }
};
