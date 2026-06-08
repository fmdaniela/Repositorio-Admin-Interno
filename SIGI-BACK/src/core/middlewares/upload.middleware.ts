import multer from 'multer';
import path from 'path';
import fs from 'fs';
import crypto from 'crypto';

// Destino base para todas las subidas
const UPLOADS_DIR = path.join(process.cwd(), 'uploads');

// Asegurar que exista la carpeta principal
if (!fs.existsSync(UPLOADS_DIR)) {
  fs.mkdirSync(UPLOADS_DIR, { recursive: true });
}

// Configuración del almacenamiento
const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    // 1. Obtener el tipo de la URL
    const folder = (req.params.tipo as string) || 'otros';

    // 2. Obtener el ID del usuario autenticado (validado por validateJwt)
    const userId = (req as any).user?.id; // o usar la interfaz extendida de Express
    if (!userId) {
      // Si no hay usuario autenticado, lanzar error (no debería ocurrir por el middleware previo)
      return cb(new Error('Usuario no autenticado'), '');
    }

    // 3. Construir la ruta con el tipo y el ID del usuario
    const folderPath = path.join(UPLOADS_DIR, folder, userId.toString());

    // 4. Crear la carpeta recursivamente si no existe
    if (!fs.existsSync(folderPath)) {
      fs.mkdirSync(folderPath, { recursive: true });
    }

    cb(null, folderPath);

  },
  filename: (req, file, cb) => {
    // Generar un nombre único para evitar colisiones
    const uniqueSuffix = crypto.randomUUID();
    const ext = path.extname(file.originalname);
    cb(null, `${uniqueSuffix}${ext}`);
  }
});

// Filtro de archivos permitidos
const fileFilter = (req: Express.Request, file: Express.Multer.File, cb: multer.FileFilterCallback) => {
  const allowedMimeTypes = [
    'image/jpeg',
    'image/jpg',
    'image/png',
    'application/pdf'
  ];

  if (allowedMimeTypes.includes(file.mimetype)) {
    cb(null, true);
  } else {
    cb(new Error('Formato de archivo no soportado. Solo se permiten JPG, JPEG, PNG y PDF.'));
  }
};

// Middleware configurado (con límite de tamaño de 5MB)
export const uploadMiddleware = multer({
  storage,
  fileFilter,
  limits: {
    fileSize: 5 * 1024 * 1024 // 5 MB max
  }
});
