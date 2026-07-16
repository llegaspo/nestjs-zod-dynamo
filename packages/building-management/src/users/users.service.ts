import { BadRequestException, Injectable } from '@nestjs/common';
import {
  CreateUserSchema,
  UserSchema,
  CreateInputUser,
  CreateOutputUser,
} from './dto/create-user.dto';
import { USER_PROFILE_SK, UserRepository } from './users.repository';
import { User } from './entities/user.entity';
import { UpdateUserSchema, UpdateUserType } from './dto/update-user.dto';

@Injectable()
export class UsersService {
  constructor(private readonly userRepo: UserRepository) {}

  private toDto(input: User): CreateOutputUser {
    return UserSchema.parse({
      pk: input.getUserId(),
      sk: USER_PROFILE_SK,
      email: input.getEmal(),
      firstName: input.getFirsName(),
      lastName: input.getLastName(),
      userRole: input.getUserRole(),
      data: input.getUserData(),
    });
  }
  async create(createUserDto: CreateInputUser): Promise<CreateOutputUser> {
    const parsedUser = CreateUserSchema.safeParse(createUserDto);
    if (!parsedUser.success) {
      throw new BadRequestException(parsedUser.error.issues);
    }

    const res = await this.userRepo.save(
      User.create({
        userRole: parsedUser.data.userRole,
        email: parsedUser.data.email,
        firstName: parsedUser.data.firstName,
        lastName: parsedUser.data.lastName,
        data: parsedUser.data.data,
      }),
    );
    return this.toDto(res);
  }

  async findAll(): Promise<CreateOutputUser[]> {
    const res = await this.userRepo.findAll();
    return res.map((user) => this.toDto(user));
  }

  async findById(id: string): Promise<CreateOutputUser | null> {
    const res = await this.userRepo.findById(id);
    if (!res) return null;
    return this.toDto(res);
  }

  async update(
    id: string,
    updateUserDto: UpdateUserType,
  ): Promise<CreateOutputUser | null> {
    const parsedUser = UpdateUserSchema.safeParse(updateUserDto);
    if (!parsedUser.success) {
      throw new BadRequestException(parsedUser.error.issues);
    }

    const res = await this.userRepo.findById(parsedUser.data.pk ?? id);

    if (!res) return null;

    res.update({
      userRole: parsedUser.data.userRole,
      email: parsedUser.data.email,
      firstName: parsedUser.data.firstName,
      lastName: parsedUser.data.lastName,
      data: parsedUser.data.data,
    });

    const updatedUser = await this.userRepo.save(res);
    return this.toDto(updatedUser);
  }

  async delete(id: string) {
    await this.userRepo.deleteById(id);
  }
}
