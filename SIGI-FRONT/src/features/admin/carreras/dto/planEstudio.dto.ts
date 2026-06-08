export type PlanEstudioEstado = "activo" | "inactivo" | "en_revision";

export interface PlanEstudioResponse {
  id: number;
  version: string;
  fechaDeAprobacion: string;
  fechaDeCierre: string | null;
  duracionEnAnios: number;
  estado: PlanEstudioEstado;
  idCarrera: number;
  createdAt?: string;
  updatedAt?: string;
}

export interface CreatePlanEstudioDto {
  version: string;
  fechaDeAprobacion: string;
  fechaDeCierre?: string | null;
  duracionEnAnios: number;
  estado: PlanEstudioEstado;
  idCarrera: number;
}

export type UpdatePlanEstudioDto = Partial<CreatePlanEstudioDto>;

export interface PlanesEstudioListResponse {
  data: PlanEstudioResponse[];
  meta: {
    total: number;
    page: number;
    limit: number;
    totalPages: number;
  };
}
