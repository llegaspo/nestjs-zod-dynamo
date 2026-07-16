import { z } from 'zod';
import { OperatorSchema } from './create-operator.dto';

export const UpdateOperatorSchema = OperatorSchema.omit({
  operatorId: true,
}).partial();

export type UpdateOperatorType = z.infer<typeof UpdateOperatorSchema>;
