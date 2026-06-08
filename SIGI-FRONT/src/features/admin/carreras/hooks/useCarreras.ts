import { useState, useEffect, useCallback } from "react";
import { carreraService } from "../service/carrera.service";
import type { CarreraResponse, CreateCarreraDto, UpdateCarreraDto } from "../dto/carrera.dto";

export const useCarreras = () => {
  const [carreras, setCarreras] = useState<CarreraResponse[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [pagination, setPagination] = useState({
    total: 0,
    page: 1,
    limit: 10,
    totalPages: 0,
  });

  const loadCarreras = useCallback(async (page: number = 1, limit: number = 10, filter?: { nombre?: string }) => {
    setLoading(true);
    setError(null);
    try {
      const response = await carreraService.fetchCarreras(page, limit, filter);
      setCarreras(response.data);
      setPagination(response.meta);
    } catch (err: unknown) {
      const message = err instanceof Error ? err.message : "Error al cargar carreras";
      setError(message);
    } finally {
      setLoading(false);
    }
  }, []);

  const createCarrera = async (data: CreateCarreraDto) => {
    try {
      const newCarrera = await carreraService.createCarrera(data);
      setCarreras((prev) => [...prev, newCarrera]);
      setPagination((prev) => ({ ...prev, total: prev.total + 1 }));
      return true;
    } catch (err: unknown) {
      const message = err instanceof Error ? err.message : "Error al crear carrera";
      setError(message);
      return false;
    }
  };

  const updateCarrera = async (id: number, data: UpdateCarreraDto) => {
    try {
      const updated = await carreraService.updateCarrera(id, data);
      setCarreras((prev) => prev.map((c) => (c.id === id ? updated : c)));
      return true;
    } catch (err: unknown) {
      const message = err instanceof Error ? err.message : "Error al actualizar carrera";
      setError(message);
      return false;
    }
  };

  const deleteCarrera = async (id: number) => {
    try {
      await carreraService.deleteCarrera(id);
      setCarreras((prev) => prev.filter((c) => c.id !== id));
      setPagination((prev) => ({ ...prev, total: prev.total - 1 }));
      return true;
    } catch (err: unknown) {
      const message = err instanceof Error ? err.message : "Error al eliminar carrera";
      setError(message);
      return false;
    }
  };

  const getCarreraById = async (id: number): Promise<CarreraResponse | null> => {
    try {
      return await carreraService.fetchCarreraById(id);
    } catch (err: unknown) {
      const message = err instanceof Error ? err.message : "Error al obtener carrera";
      setError(message);
      return null;
    }
  };

  useEffect(() => {
    const inicializarCarga = async () => {
      await loadCarreras();
    };
    inicializarCarga();
  }, [loadCarreras]);

  return {
    carreras,
    loading,
    error,
    pagination,
    loadCarreras,
    createCarrera,
    updateCarrera,
    deleteCarrera,
    getCarreraById,
  };
};
