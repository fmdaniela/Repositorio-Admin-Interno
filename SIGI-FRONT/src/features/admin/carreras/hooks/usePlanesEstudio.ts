import { useState, useCallback } from "react";
import { planEstudioService } from "../service/planEstudio.service";
import type { PlanEstudioResponse, CreatePlanEstudioDto, UpdatePlanEstudioDto } from "../dto/planEstudio.dto";

export const usePlanesEstudio = () => {
  const [planesEstudio, setPlanesEstudio] = useState<PlanEstudioResponse[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [pagination, setPagination] = useState({
    total: 0,
    page: 1,
    limit: 10,
    totalPages: 0,
  });

  const loadPlanesEstudio = useCallback(async (page: number = 1, limit: number = 10, filter?: { idCarrera?: number }) => {
    setLoading(true);
    setError(null);
    try {
      const response = await planEstudioService.fetchPlanesEstudio(page, limit, filter);
      setPlanesEstudio(response.data);
      setPagination(response.meta);
    } catch (err: unknown) {
      const message = err instanceof Error ? err.message : "Error al cargar planes de estudio";
      setError(message);
    } finally {
      setLoading(false);
    }
  }, []);

  const createPlanEstudio = async (data: CreatePlanEstudioDto) => {
    try {
      const newPlanEstudio = await planEstudioService.createPlanEstudio(data);
      setPlanesEstudio((prev) => [...prev, newPlanEstudio]);
      setPagination((prev) => ({ ...prev, total: prev.total + 1 }));
      return true;
    } catch (err: unknown) {
      const message = err instanceof Error ? err.message : "Error al crear plan de estudio";
      setError(message);
      return false;
    }
  };

  const updatePlanEstudio = async (id: number, data: UpdatePlanEstudioDto) => {
    try {
      const updated = await planEstudioService.updatePlanEstudio(id, data);
      setPlanesEstudio((prev) => prev.map((p) => (p.id === id ? updated : p)));
      return true;
    } catch (err: unknown) {
      const message = err instanceof Error ? err.message : "Error al actualizar plan de estudio";
      setError(message);
      return false;
    }
  };

  const deletePlanEstudio = async (id: number) => {
    try {
      await planEstudioService.deletePlanEstudio(id);
      setPlanesEstudio((prev) => prev.filter((p) => p.id !== id));
      setPagination((prev) => ({ ...prev, total: prev.total - 1 }));
      return true;
    } catch (err: unknown) {
      const message = err instanceof Error ? err.message : "Error al eliminar plan de estudio";
      setError(message);
      return false;
    }
  };

  const getPlanEstudioById = async (id: number): Promise<PlanEstudioResponse | null> => {
    try {
      return await planEstudioService.fetchPlanEstudioById(id);
    } catch (err: unknown) {
      const message = err instanceof Error ? err.message : "Error al obtener plan de estudio";
      setError(message);
      return null;
    }
  };

  return {
    planesEstudio,
    loading,
    error,
    pagination,
    loadPlanesEstudio,
    createPlanEstudio,
    updatePlanEstudio,
    deletePlanEstudio,
    getPlanEstudioById,
  };
};
