import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { UserEntity } from '../entities/user.entity';
import { Repository } from 'typeorm';
import { IUserRepository } from '../../application/interface/user.repository.interface';

export const USER_REPOSITORY = 'USER_REPOSITORY';

@Injectable()
export class UserRepository implements IUserRepository {
  constructor(
    @InjectRepository(UserEntity)
    private readonly userRepository: Repository<UserEntity>,
  ) {}

  async getUsers(): Promise<UserEntity[]> {
    return await this.userRepository.find();
  }

  async createUser(user: Partial<UserEntity>): Promise<UserEntity> {
    const userCreated = this.userRepository.create(user);

    return await this.userRepository.save(userCreated);
  }
}
