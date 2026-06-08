import { Request, Response, NextFunction } from 'express';
import { AppError } from '../../../core/middlewares/error-handler.middleware.js';

export const uploadController = {
  uploadFile: (req: Request, res: Response, next: NextFunction) => {
    try {
      const file = req.file;

      if (!file) {
        throw new AppError('No se proporcionó ningún archivo o el formato no es válido.', 400);
      }

      const baseUrl = `${req.protocol}://${req.get('host')}`;

      // 1. Obtener el ID del usuario autenticado
      const userId = req.user?.id; // req.user está disponible por el middleware de JWT
      if (!userId) {
        throw new AppError('Usuario no autenticado', 401);
      }

      // 2. Carpeta dinámica igual que en el middleware
      const folder = req.params.tipo || 'otros';

      // 3. Construir la URL con tipo y userId
      const fileUrl = `${baseUrl}/uploads/${folder}/${userId}/${file.filename}`;


      return res.status(200).json({
        status: 'success',
        message: 'Archivo subido correctamente',
        data: {
          url: fileUrl,
          filename: file.filename,
          mimetype: file.mimetype,
          size: file.size
        }
      });
    } catch (error) {
      next(error);
    }
  }
};
