import { UserEntity } from '../../infrastructure/entities/user.entity';

export interface IUserRepository {
  getUsers(): Promise<UserEntity[]>;
  createUser(user: Partial<UserEntity>): Promise<UserEntity>;
}
