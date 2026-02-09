import prisma from '../utils/prisma';
import { CreateUserDto, UpdateUserDto } from '../types';

export class UserRepository {
  async findAll() {
    return prisma.user.findMany({
      orderBy: { createdAt: 'desc' }
    });
  }

  async findById(id: number) {
    return prisma.user.findUnique({
      where: { id }
    });
  }

  async findByEmail(email: string) {
    return prisma.user.findUnique({
      where: { email }
    });
  }

  async create(data: CreateUserDto) {
    return prisma.user.create({
      data
    });
  }

  async update(id: number, data: UpdateUserDto) {
    return prisma.user.update({
      where: { id },
      data
    });
  }

  async delete(id: number) {
    return prisma.user.delete({
      where: { id }
    });
  }
}

export const userRepository = new UserRepository();
