import { useState, useCallback } from "react";
import { unidadCurricularService } from "../service/unidadCurricular.service";
import type { UnidadCurricularResponse, CreateUnidadCurricularDto, UpdateUnidadCurricularDto } from "../dto/unidadCurricular.dto";

export const useUnidadesCurriculares = () => {
  const [unidadesCurriculares, setUnidadesCurriculares] = useState<UnidadCurricularResponse[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [pagination, setPagination] = useState({
    total: 0,
    page: 1,
    limit: 10,
    totalPages: 0,
  });

  const loadUnidadesCurriculares = useCallback(async (page: number = 1, limit: number = 10, filter?: { idPlanEstudio?: number }) => {
    setLoading(true);
    setError(null);
    try {
      const response = await unidadCurricularService.fetchUnidadesCurriculares(page, limit, filter);
      setUnidadesCurriculares(response.data);
      setPagination(response.meta);
    } catch (err: unknown) {
      const message = err instanceof Error ? err.message : "Error al cargar unidades curriculares";
      setError(message);
    } finally {
      setLoading(false);
    }
  }, []);

  const createUnidadCurricular = async (data: CreateUnidadCurricularDto) => {
    try {
      const newUnidadCurricular = await unidadCurricularService.createUnidadCurricular(data);
      setUnidadesCurriculares((prev) => [...prev, newUnidadCurricular]);
      setPagination((prev) => ({ ...prev, total: prev.total + 1 }));
      return true;
    } catch (err: unknown) {
      const message = err instanceof Error ? err.message : "Error al crear unidad curricular";
      setError(message);
      return false;
    }
  };

  const updateUnidadCurricular = async (id: number, data: UpdateUnidadCurricularDto) => {
    try {
      const updated = await unidadCurricularService.updateUnidadCurricular(id, data);
      setUnidadesCurriculares((prev) => prev.map((u) => (u.id === id ? updated : u)));
      return true;
    } catch (err: unknown) {
      const message = err instanceof Error ? err.message : "Error al actualizar unidad curricular";
      setError(message);
      return false;
    }
  };

  const deleteUnidadCurricular = async (id: number) => {
    try {
      await unidadCurricularService.deleteUnidadCurricular(id);
      setUnidadesCurriculares((prev) => prev.filter((u) => u.id !== id));
      setPagination((prev) => ({ ...prev, total: prev.total - 1 }));
      return true;
    } catch (err: unknown) {
      const message = err instanceof Error ? err.message : "Error al eliminar unidad curricular";
      setError(message);
      return false;
    }
  };

  const getUnidadCurricularById = async (id: number): Promise<UnidadCurricularResponse | null> => {
    try {
      return await unidadCurricularService.fetchUnidadCurricularById(id);
    } catch (err: unknown) {
      const message = err instanceof Error ? err.message : "Error al obtener unidad curricular";
      setError(message);
      return null;
    }
  };

  return {
    unidadesCurriculares,
    loading,
    error,
    pagination,
    loadUnidadesCurriculares,
    createUnidadCurricular,
    updateUnidadCurricular,
    deleteUnidadCurricular,
    getUnidadCurricularById,
  };
};
