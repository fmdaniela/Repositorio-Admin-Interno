import { carreraRepository } from "../repository/carrera.repository";
import type { 
  CreateCarreraDto, 
  UpdateCarreraDto, 
  CarreraResponse, 
  CarrerasListResponse 
} from "../dto/carrera.dto";

export const carreraService = {
  async fetchCarreras(
    page: number = 1, 
    limit: number = 10, 
    filter?: { nombre?: string }
  ): Promise<CarrerasListResponse> {
    const { data, error } = await carreraRepository.getAll(page, limit, filter);
    if (error) throw new Error(error);
    return data!;
  },

  async fetchCarreraById(id: number): Promise<CarreraResponse> {
    const { data, error } = await carreraRepository.getById(id);
    if (error) throw new Error(error);
    if (!data) throw new Error("Carrera no encontrada");
    return data;
  },

  async createCarrera(data: CreateCarreraDto): Promise<CarreraResponse> {
    const { data: newCarrera, error } = await carreraRepository.create(data);
    if (error) throw new Error(error);
    return newCarrera!;
  },

  async updateCarrera(id: number, data: UpdateCarreraDto): Promise<CarreraResponse> {
    const { data: updated, error } = await carreraRepository.update(id, data);
    if (error) throw new Error(error);
    if (!updated) throw new Error("Carrera no encontrada");
    return updated;
  },

  async deleteCarrera(id: number): Promise<boolean> {
    const { error } = await carreraRepository.delete(id);
    if (error) throw new Error(error);
    return true;
  }
};
