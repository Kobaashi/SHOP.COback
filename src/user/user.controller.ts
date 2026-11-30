import {
  BadRequestException,
  Body,
  Controller,
  Get,
  Param,
  Patch,
  Post,
  Query,
} from '@nestjs/common';
import { UserService } from './user.service.js';
import { UserReposiroty } from './user.repository.js';
import { UserDTO } from '../dto/user.dto.js';
import type { UpdateUser } from '../interface/user.interface.js';

@Controller('user')
export class UserController {
  constructor(private readonly userService: UserService) {}

  @Get('email/:email')
  async findUserByEmail(@Param('email') email: string) {
    return await this.userService.findUserByEmail(email);
  }

  @Get('id/:id')
  async findUserById(@Param('id') id: string) {
    return await this.userService.findUserById(id);
  }

  @Patch('role/:id/grant')
  async grantSellerRole(@Param('id') id: string) {
    return await this.userService.grantSellerRole(id);
  }

  @Patch('role/:id/revoke')
  async revokeSellerRole(@Param('id') id: string) {
    return await this.userService.revokeSellerRole(id);
  }

  @Post('/create')
  async createUser(@Body() userDto: UserDTO) {
    return await this.userService.createUser(userDto);
  }

  @Patch('/:id/update')
  async updateUser(@Param('id') id: string, @Body() passData?: UpdateUser) {
    return await this.userService.updateUser(id, passData);
  }

  @Patch('/:id/delete')
  async deleteUser(@Param('id') id: string) {
    return await this.userService.deleteUser(id);
  }
}
