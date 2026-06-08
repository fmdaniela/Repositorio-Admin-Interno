export type UnidadCurricularDuracion = "cuatrimestral" | "anual";
export type UnidadCurricularCuatrimestre = "primero" | "segundo" | "anual";

export interface UnidadCurricularResponse {
  id: number;
  idPlanEstudio: number;
  nombre: string;
  duracion: UnidadCurricularDuracion;
  cargaHoraria: number;
  cuatrimestre: UnidadCurricularCuatrimestre;
  idAdministrativo: number;
  createdAt?: string;
  updatedAt?: string;
}

export interface CreateUnidadCurricularDto {
  idPlanEstudio: number;
  nombre: string;
  duracion: UnidadCurricularDuracion;
  cargaHoraria: number;
  cuatrimestre: UnidadCurricularCuatrimestre;
  idAdministrativo: number;
}

export type UpdateUnidadCurricularDto = Partial<CreateUnidadCurricularDto>;

export interface UnidadesCurricularesListResponse {
  data: UnidadCurricularResponse[];
  meta: {
    total: number;
    page: number;
    limit: number;
    totalPages: number;
  };
}
