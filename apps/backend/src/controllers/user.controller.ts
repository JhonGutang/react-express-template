import { Request, Response } from 'express';
import { userService } from '../services/user.service';
import { CreateUserDto, UpdateUserDto, ApiResponse } from '../types';

export class UserController {
  async getAll(req: Request, res: Response) {
    try {
      const users = await userService.getAllUsers();
      const response: ApiResponse<typeof users> = {
        success: true,
        data: users
      };
      res.json(response);
    } catch (error) {
      const response: ApiResponse<null> = {
        success: false,
        error: error instanceof Error ? error.message : 'Unknown error'
      };
      res.status(500).json(response);
    }
  }

  async getById(req: Request, res: Response) {
    try {
      const id = parseInt(req.params.id);
      const user = await userService.getUserById(id);
      const response: ApiResponse<typeof user> = {
        success: true,
        data: user
      };
      res.json(response);
    } catch (error) {
      const response: ApiResponse<null> = {
        success: false,
        error: error instanceof Error ? error.message : 'Unknown error'
      };
      res.status(404).json(response);
    }
  }

  async create(req: Request, res: Response) {
    try {
      const data: CreateUserDto = req.body;
      const user = await userService.createUser(data);
      const response: ApiResponse<typeof user> = {
        success: true,
        data: user,
        message: 'User created successfully'
      };
      res.status(201).json(response);
    } catch (error) {
      const response: ApiResponse<null> = {
        success: false,
        error: error instanceof Error ? error.message : 'Unknown error'
      };
      res.status(400).json(response);
    }
  }

  async update(req: Request, res: Response) {
    try {
      const id = parseInt(req.params.id);
      const data: UpdateUserDto = req.body;
      const user = await userService.updateUser(id, data);
      const response: ApiResponse<typeof user> = {
        success: true,
        data: user,
        message: 'User updated successfully'
      };
      res.json(response);
    } catch (error) {
      const response: ApiResponse<null> = {
        success: false,
        error: error instanceof Error ? error.message : 'Unknown error'
      };
      res.status(400).json(response);
    }
  }

  async delete(req: Request, res: Response) {
    try {
      const id = parseInt(req.params.id);
      await userService.deleteUser(id);
      const response: ApiResponse<null> = {
        success: true,
        message: 'User deleted successfully'
      };
      res.json(response);
    } catch (error) {
      const response: ApiResponse<null> = {
        success: false,
        error: error instanceof Error ? error.message : 'Unknown error'
      };
      res.status(400).json(response);
    }
  }
}

export const userController = new UserController();
