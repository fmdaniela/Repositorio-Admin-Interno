import { z } from "zod";

export const unidadCurricularSchema = z.object({
  idPlanEstudio: z.number().int().positive("El ID del plan de estudio es obligatorio"),
  nombre: z.string().trim().min(1, "El nombre es obligatorio"),
  duracion: z.enum(["cuatrimestral", "anual"] as const),
  cargaHoraria: z.number().int().positive("La carga horaria debe ser un número positivo"),
  cuatrimestre: z.enum(["primero", "segundo", "anual"] as const),
  idAdministrativo: z.number().int().positive("El ID del administrativo es obligatorio"),
});

export type UnidadCurricularFormData = z.infer<typeof unidadCurricularSchema>;
