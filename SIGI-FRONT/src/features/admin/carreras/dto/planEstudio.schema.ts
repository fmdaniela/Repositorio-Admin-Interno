import { z } from "zod";

export const planEstudioSchema = z.object({
  version: z.string().trim().min(1, "La versión es obligatoria"),
  fechaDeAprobacion: z.string().min(1, "La fecha de aprobación es obligatoria"),
  fechaDeCierre: z.string().nullable().optional(),
  duracionEnAnios: z.number().int().positive("La duración en años debe ser un número positivo"),
  estado: z.enum(["activo", "inactivo", "en_revision"] as const),
  idCarrera: z.number().int().positive("El ID de la carrera es obligatorio"),
});

export type PlanEstudioFormData = z.infer<typeof planEstudioSchema>;
