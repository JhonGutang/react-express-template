import { userRepository } from '../repositories/user.repository';
import { CreateUserDto, UpdateUserDto } from '../types';

export class UserService {
  async getAllUsers() {
    return userRepository.findAll();
  }

  async getUserById(id: number) {
    const user = await userRepository.findById(id);
    if (!user) {
      throw new Error('User not found');
    }
    return user;
  }

  async createUser(data: CreateUserDto) {
    // Check if user with email already exists
    const existingUser = await userRepository.findByEmail(data.email);
    if (existingUser) {
      throw new Error('User with this email already exists');
    }

    return userRepository.create(data);
  }

  async updateUser(id: number, data: UpdateUserDto) {
    // Check if user exists
    await this.getUserById(id);

    // If email is being updated, check if it's already taken
    if (data.email) {
      const existingUser = await userRepository.findByEmail(data.email);
      if (existingUser && existingUser.id !== id) {
        throw new Error('Email already in use');
      }
    }

    return userRepository.update(id, data);
  }

  async deleteUser(id: number) {
    // Check if user exists
    await this.getUserById(id);
    
    return userRepository.delete(id);
  }
}

export const userService = new UserService();
