import { z } from 'zod';
import { UserRoleSchema } from './enums';

export const UserDataSchema = z.object({
  country: z.string().default(''),
});

export const UserSchema = z.object({
  userRole: UserRoleSchema,
  pk: z.string(),
  sk: z.string(),
  email: z.string().email(),
  firstName: z.string(),
  lastName: z.string(),
  data: UserDataSchema,
});

export const CreateUserSchema = UserSchema.omit({ pk: true, sk: true });
export const UpdateUserSchema = UserSchema.partial();

export type User = z.infer<typeof UserSchema>;
export type CreateUserInput = z.input<typeof CreateUserSchema>;
export type UpdateUserInput = z.input<typeof UpdateUserSchema>;
