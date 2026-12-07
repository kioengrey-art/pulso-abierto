import { z } from 'zod';
export const querySchema = z.object({
  search: z.string().trim().min(2, 'Escribe al menos 2 caracteres; usa “todas” para ver la colección.').max(40, 'Usa como máximo 40 caracteres.'),
  group: z.enum(['todas', 'marcadas'], { error: 'Selecciona Todas o Solo marcadas.' }),
});
export type Query = z.infer<typeof querySchema>;
