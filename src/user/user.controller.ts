import {
  BadRequestException,
  Controller,
  Get,
  Patch,
  Post,
} from '@nestjs/common';
import { UserService } from './user.service.js';
import { UserReposiroty } from './user.repository.js';
import { UserDTO } from '../dto/user.dto.js';
import type { UpdateUser } from '../interface/user.interface.js';

@Controller('user')
export class UserController {
  constructor(
    private readonly userService: UserService,
    private readonly UserRepo: UserReposiroty,
  ) {}

  @Get()
  async findUserByEmail(email: string) {
    if (!email) {
      throw new BadRequestException('email query parameter is required');
    }

    return await this.UserRepo.findByEmail(email);
  }

  @Get()
  async findUserById(id: string) {
    if (!id) {
      throw new BadRequestException('id query parameter is required');
    }

    return await this.UserRepo.findById(id);
  }

  @Patch()
  async grantSellerRole(id: string) {
    if (!id) {
      throw new BadRequestException('id query parameter is required');
    }

    return await this.UserRepo.grantSellerRole(id);
  }

  @Patch()
  async revokeSellerRole(id: string) {
    if (!id) {
      throw new BadRequestException('id query parameter is required');
    }

    return await this.UserRepo.revokeSellerRole(id);
  }

  @Post()
  async createUser(UserDto: UserDTO) {
    return await this.UserRepo.createUser(UserDto);
  }

  @Patch()
  async updateUser(id: string, passData?: UpdateUser) {
    if (!id) {
      throw new BadRequestException('id query parameter is required');
    }

    return await this.UserRepo.updateUser(id, passData);
  }

  // used patch for soft delete
  @Patch()
  async deleteUser(id: string) {
    if (!id) {
      throw new BadRequestException('id query parameter is required');
    }

    return await this.UserRepo.deleteUser(id);
  }
}
