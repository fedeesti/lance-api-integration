import { Controller, Get } from '@nestjs/common';
import { UserService } from '../application/service/user.service';
import { UserEntity } from '../infrastructure/entities/user.entity';

const baseEndpoint = '/user';

@Controller(baseEndpoint)
export class UserController {
  constructor(private readonly userService: UserService) {}

  @Get('')
  async getUsers(): Promise<UserEntity[]> {
    return await this.userService.getUsers();
  }
}
