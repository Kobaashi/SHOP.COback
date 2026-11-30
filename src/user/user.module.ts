import { Module } from '@nestjs/common';
import { UserController } from './user.controller.js';
import { UserService } from './user.service.js';
import { UserReposiroty } from './user.repository.js';

@Module({
  controllers: [UserController],
  providers: [UserService, UserReposiroty],
})
export class UserModule {}
