import {
  UserSchema,
  User,
  UserRole,
} from '@building-management/shared';
import { apiRequest } from './api-request';

export type { UserRole };
export type UserRecord = User;

export type UserFormValues = {
  country: string;
  email: string;
  firstName: string;
  lastName: string;
  userRole: UserRole;
};

export const EMPTY_USER_FORM: UserFormValues = {
  country: '',
  email: '',
  firstName: '',
  lastName: '',
  userRole: 'USER',
};

export function createUser(values: UserFormValues) {
  return apiRequest<unknown>('/api/users', {
    method: 'POST',
    body: JSON.stringify({
      userRole: values.userRole,
      email: values.email.trim(),
      firstName: values.firstName.trim(),
      lastName: values.lastName.trim(),
      data: { country: values.country.trim() },
    }),
  }).then((payload) => UserSchema.parse(payload));
}
