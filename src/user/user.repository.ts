import {
  BadRequestException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service.js';
import { UserRole } from '../generated/prisma/enums.js';
import { UserDTO } from '../dto/user.dto.js';
import * as bcrypt from 'bcrypt';
import { User } from '../generated/prisma/client.js';
import { UpdateUser } from '../interface/user.interface.js';

@Injectable()
export class UserReposiroty {
  constructor(private readonly prisma: PrismaService) {}
  private static readonly BCRYPT_SALT_ROUND = 10;

  async findByEmail(email: string) {
    return await this.prisma.user.findFirst({
      where: { email, deleted_at: null },
    });
  }

  async findById(id: string) {
    return await this.prisma.user.findFirst({
      where: { user_id: id, deleted_at: null },
    });
  }

  async grantSellerRole(id: string) {
    const existUser = await this.findById(id);

    if (!existUser) {
      throw new NotFoundException('such user dont exist or id incorrect');
    }

    return this.prisma.user.update({
      where: { user_id: id },
      data: { role: UserRole.SELLER },
    });
  }

  async revokeSellerRole(id: string) {
    const existUser = await this.findById(id);

    if (!existUser) {
      throw new NotFoundException('such user dont exist or id incorrect');
    }

    return this.prisma.user.update({
      where: { user_id: id },
      data: { role: UserRole.USER },
    });
  }

  async createUser(UserDto: UserDTO) {
    const hashpassword = await bcrypt.hash(
      UserDto.password,
      UserReposiroty.BCRYPT_SALT_ROUND,
    );

    const existingEmail = await this.findByEmail(UserDto.email);

    if (existingEmail) {
      throw new BadRequestException('such email already exist');
    }

    const newUser: Partial<User> = await this.prisma.user.create({
      data: {
        email: UserDto.email,
        name: UserDto.name,
        password: hashpassword,
        role: UserRole.USER,
      },
    });

    return newUser;
  }

  async updateUser(id: string, passData?: UpdateUser) {
    const existUser = await this.findById(id);

    if (!existUser) {
      throw new BadRequestException('such user dont exit or incorrect id');
    }

    const UpdateUser = await this.prisma.user.update({
      where: { user_id: id },
      data: {
        email: passData?.email ?? existUser.email,
        name: passData?.name ?? existUser.name,
      },
    });

    return UpdateUser;
  }

  /* 
    dont use delete http method in conrotel for this
    because if you will be, then user will be permanently deleted
    we dont do that
  */

  async deleteUser(id: string) {
    const existUser = await this.findById(id);

    if (!existUser) {
      throw new BadRequestException('such user dont exit or incorrect id');
    }

    return await this.prisma.user.update({
      where: { user_id: id },
      data: {
        deleted_at: new Date(),
      },
    });
  }
}
