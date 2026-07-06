import { UserSchema } from './create-user.dto';
import { z } from 'zod';

export const UpdateUserSchema = UserSchema.partial();

export type UpdateUserType = z.infer<typeof UpdateUserSchema>;
