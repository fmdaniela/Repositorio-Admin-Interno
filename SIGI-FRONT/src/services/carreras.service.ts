import apiClient from "./api";

export interface Carrera {
  id: number;
  codigo: string;
  nombre: string;
  tipo: "permanente" | "a_termino";
  activo: boolean;
  imagen: string | null;
  descripcion: string | null;
  dossier: string | null;
  idAdministrativo: number;
}

export interface CarreraResponse {
  status: string;
  data: Carrera[];
  meta?: {
    total: number;
    page: number;
    limit: number;
    totalPages: number;
  };
}

export interface CarreraDetailResponse {
  status: string;
  data: Carrera;
}

export const carrerasService = {
  getAll: async (page = 1, limit = 10, nombre?: string) => {
    const params: Record<string, string | number> = { page, limit };
    if (nombre) params.nombre = nombre;
    const response = await apiClient.get<CarreraResponse>("/carreras", { params });
    return response.data;
  },

  getByIdWithRelations: async (id: number) => {
    const response = await apiClient.get<CarreraDetailResponse>(`/carreras/${id}/completo`);
    return response.data;
  },

  getById: async (id: number) => {
    const response = await apiClient.get<CarreraDetailResponse>(`/carreras/${id}`);
    return response.data;
  },

  create: async (carrera: Omit<Carrera, "id">) => {
    const response = await apiClient.post<CarreraDetailResponse>("/carreras", carrera);
    return response.data;
  },

  update: async (id: number, carrera: Partial<Carrera>) => {
    const response = await apiClient.patch<CarreraDetailResponse>(`/carreras/${id}`, carrera);
    return response.data;
  },

  delete: async (id: number) => {
    await apiClient.delete(`/carreras/${id}`);
  },
};
