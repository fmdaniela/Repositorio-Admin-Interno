import { Router } from 'express';
import { asistenciaController } from './controller/asistencia.controller.js';
import { validateJwt } from '../../core/middlewares/validate-jwt.middleware.js';
import { validateRole } from '../../core/middlewares/validate-role.middleware.js';
import { Role } from '../../core/enums/role.enum.js';

export const asistenciaRouter: Router = Router();

asistenciaRouter.get(
  '/',
  validateJwt,
  asistenciaController.getAll,
);

asistenciaRouter.get(
  '/estudiante/:id',
  validateJwt,
  asistenciaController.getByEstudianteId,
);

asistenciaRouter.get(
  '/:id',
  validateJwt,
  asistenciaController.getById,
);

asistenciaRouter.post(
  '/',
  validateJwt,
  validateRole(Role.ADMIN),
  asistenciaController.create,
);

asistenciaRouter.patch(
  '/:id',
  validateJwt,
  validateRole(Role.ADMIN),
  asistenciaController.update,
);

asistenciaRouter.delete(
  '/:id',
  validateJwt,
  validateRole(Role.ADMIN),
  asistenciaController.delete,
);