import { Module } from '@nestjs/common';
import { UserEntity } from './infrastructure/entities/user.entity';
import { TypeOrmModule } from '@nestjs/typeorm';
import { UserController } from './interface/user.controller';
import { UserRepository } from './infrastructure/repository/user.repository';
import { UserService } from './application/service/user.service';

@Module({
  imports: [TypeOrmModule.forFeature([UserEntity])],
  controllers: [UserController],
  providers: [
    {
      provide: 'USER_REPOSITORY',
      useClass: UserRepository,
    },
    UserService,
  ],
  exports: [],
})
export class UserModule {}
