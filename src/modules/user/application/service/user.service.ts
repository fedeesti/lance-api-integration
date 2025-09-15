import { Inject, Injectable } from '@nestjs/common';
import { USER_REPOSITORY } from '../../infrastructure/repository/user.repository';
import { IUserRepository } from '../interface/user.repository.interface';
import { UserEntity } from '../../infrastructure/entities/user.entity';

@Injectable()
export class UserService {
  constructor(
    @Inject(USER_REPOSITORY)
    private readonly userRepository: IUserRepository,
  ) {}

  async getUsers(): Promise<UserEntity[]> {
    return await this.userRepository.getUsers();
  }
}
