import { z } from "zod";

export const carreraSchema = z.object({
  codigo: z.string().trim().min(1, "El código es obligatorio"),
  nombre: z.string().trim().min(1, "El nombre es obligatorio"),
  tipo: z.enum(["permanente", "a_termino"] as const),
  activo: z.boolean().optional().default(true),
  imagen: z.string().optional().nullable(),
  descripcion: z.string().optional().nullable(),
  dossier: z.string().optional().nullable(),
  idAdministrativo: z.number().int().positive("El ID del administrativo es obligatorio"),
});

export type CarreraFormData = z.infer<typeof carreraSchema>;
