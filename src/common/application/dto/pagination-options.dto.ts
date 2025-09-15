import { Order } from '@/common/domain/enum/order.enum.domain';

export class PaginationOptions {
  constructor(
    public readonly order: Order = Order.ASC,
    public readonly page: number = 1,
    public readonly take: number = 10,
  ) {}
}
