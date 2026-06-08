export type CarreraTipo = "permanente" | "a_termino";

export interface CarreraResponse {
  id: number;
  codigo: string;
  nombre: string;
  tipo: CarreraTipo;
  activo: boolean;
  imagen: string | null;
  descripcion: string | null;
  dossier: string | null;
  idAdministrativo: number;
  createdAt?: string;
  updatedAt?: string;
}

export interface CreateCarreraDto {
  codigo: string;
  nombre: string;
  tipo: CarreraTipo;
  activo?: boolean;
  imagen?: string | null;
  descripcion?: string | null;
  dossier?: string | null;
  idAdministrativo: number;
}

export type UpdateCarreraDto = Partial<CreateCarreraDto>;

export interface CarrerasListResponse {
  data: CarreraResponse[];
  meta: {
    total: number;
    page: number;
    limit: number;
    totalPages: number;
  };
}
