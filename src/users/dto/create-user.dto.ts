import { z } from 'zod';

export const UserData = z.object({
  country: z.string().default(''),
});

export const UserSchema = z.object({
  userRole: z.enum(['USER', 'ADMIN']),
  pk: z.string(),
  sk: z.string(),
  email: z.string().email(),
  firstName: z.string(),
  lastName: z.string(),
  data: UserData,
});

export const CreateUserSchema = UserSchema.omit({
  pk: true,
  sk: true,
});

export type CreateInputUser = z.input<typeof CreateUserSchema>;

export type CreateOutputUser = z.infer<typeof UserSchema>;
