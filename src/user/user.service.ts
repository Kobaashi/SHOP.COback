import {
  BadRequestException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { UserReposiroty } from './user.repository.js';
import { UserDTO } from '../dto/user.dto.js';
import type { UpdateUser } from '../interface/user.interface.js';

@Injectable()
export class UserService {
  constructor(private readonly UserRepo: UserReposiroty) {}

  async findUserByEmail(email: string) {
    if (!email) {
      throw new BadRequestException('email query parameter is required');
    }

    const userByEmail = await this.UserRepo.findByEmail(email);

    if (!userByEmail) {
      throw new NotFoundException(
        `user with email: ${email} not found or dont exist`,
      );
    }

    return userByEmail;
  }

  async findUserById(id: string) {
    if (!id) {
      throw new BadRequestException('id query parameter is required');
    }

    const userById = await this.UserRepo.findById(id);

    if (!userById) {
      throw new NotFoundException(
        `user with id: ${id} not found or dont exist`,
      );
    }

    return userById;
  }

  async grantSellerRole(id: string) {
    if (!id) {
      throw new BadRequestException('id query parameter is required');
    }

    return await this.UserRepo.grantSellerRole(id);
  }

  async revokeSellerRole(id: string) {
    if (!id) {
      throw new BadRequestException('id query parameter is required');
    }

    return await this.UserRepo.revokeSellerRole(id);
  }

  async createUser(UserDto: UserDTO) {
    return await this.UserRepo.createUser(UserDto);
  }

  async updateUser(id: string, passData?: UpdateUser) {
    if (!id) {
      throw new BadRequestException('id query parameter is required');
    }

    return await this.UserRepo.updateUser(id, passData);
  }

  async deleteUser(id: string) {
    if (!id) {
      throw new BadRequestException('id query parameter is required');
    }

    return await this.UserRepo.deleteUser(id);
  }
}
