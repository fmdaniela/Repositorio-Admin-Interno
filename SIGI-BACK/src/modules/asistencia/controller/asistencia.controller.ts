import { Request, Response, NextFunction } from 'express';
import { asistenciaService } from '../service/asistencia.service.js';
import { CreateAsistenciaDto } from '../dto/create-asistencia.dto.js';
import { UpdateAsistenciaDto } from '../dto/update-asistencia.dto.js';
import { parsePagination } from '../../../helpers/parsePagination.js';
import { respondZodError } from '../../../helpers/respondZodError.js';

export const asistenciaController = {

  // GET /asistencias?page=1&limit=10
  getAll: async (req: Request, res: Response, next: NextFunction): Promise<void | Response> => {
    try {
      const { page, limit } = parsePagination(req.query);
      const result = await asistenciaService.getAll(page, limit);
      return res.status(200).json({ status: 'success', ...result });
    } catch (err) {
      next(err);
    }
  },

  // GET /asistencias/:id
  getById: async (req: Request, res: Response, next: NextFunction): Promise<void | Response> => {
    try {
      const id = parseInt(req.params.id as string);
      if (isNaN(id) || id <= 0) {
        return res.status(400).json({
          status: 'error',
          message: 'El parámetro "id" debe ser un entero positivo.',
        });
      }
      const record = await asistenciaService.getById(id);
      if (!record) {
        return res.status(404).json({
          status: 'error',
          message: `No se encontró ningún registro con id ${id}.`,
        });
      }
      return res.status(200).json({ status: 'success', data: record });
    } catch (err) {
      next(err);
    }
  },

  // GET /asistencias/estudiante/:id
  getByEstudianteId: async (req: Request, res: Response, next: NextFunction): Promise<void | Response> => {
    try {
      const estudianteId = parseInt(req.params.id as string);
      if (isNaN(estudianteId) || estudianteId <= 0) {
        return res.status(400).json({
          status: 'error',
          message: 'El parámetro "id" del estudiante debe ser un entero positivo.',
        });
      }
      
      const records = await asistenciaService.getByEstudianteId(estudianteId);
      if (!records) {
        return res.status(404).json({
          status: 'error',
          message: `No se encontraron asistencias para el estudiante con id ${estudianteId}.`,
        });
      }
      return res.status(200).json({ status: 'success', data: records });
    } catch (err) {
      next(err);
    }
  },

  // POST /asistencias
  create: async (req: Request, res: Response, next: NextFunction): Promise<void | Response> => {
    try {
      const parsed = CreateAsistenciaDto.safeParse(req.body);
      if (!parsed.success) {
        return respondZodError(res, parsed.error);
      }
      const nuevo = await asistenciaService.create(parsed.data);
      return res
        .status(201)
        .location(`/api/v1/asistencias/${nuevo.id}`)
        .json({ status: 'success', data: nuevo });
    } catch (err) {
      next(err);
    }
  },

  // PATCH /asistencias/:id
  update: async (req: Request, res: Response, next: NextFunction): Promise<void | Response> => {
    try {
      const id = parseInt(req.params.id as string);
      if (isNaN(id) || id <= 0) {
        return res.status(400).json({
          status: 'error',
          message: 'El parámetro "id" debe ser un entero positivo.',
        });
      }
      const parsed = UpdateAsistenciaDto.safeParse(req.body);
      if (!parsed.success) {
        return respondZodError(res, parsed.error);
      }
      const actualizado = await asistenciaService.update(id, parsed.data);
      if (!actualizado) {
        return res.status(404).json({
          status: 'error',
          message: `No se encontró ningún registro con id ${id}.`,
        });
      }
      return res.status(200).json({ status: 'success', data: actualizado });
    } catch (err) {
      next(err);
    }
  },

  // DELETE /asistencias/:id
  delete: async (req: Request, res: Response, next: NextFunction): Promise<void | Response> => {
    try {
      const id = parseInt(req.params.id as string);
      if (isNaN(id) || id <= 0) {
        return res.status(400).json({
          status: 'error',
          message: 'El parámetro "id" debe ser un entero positivo.',
        });
      }
      const eliminado = await asistenciaService.delete(id);
      if (!eliminado) {
        return res.status(404).json({
          status: 'error',
          message: `No se encontró ningún registro con id ${id}.`,
        });
      }
      return res.status(204).send();
    } catch (err) {
      next(err);
    }
  },
};