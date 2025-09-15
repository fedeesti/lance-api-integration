import { Transform, Type } from 'class-transformer';
import { IsEnum, IsInt, IsOptional, Max, Min } from 'class-validator';

import { Order } from '@/common/domain/enum/order.enum.domain';

export class PageOptionsDto {
  @IsEnum(Order)
  @IsOptional()
  @Transform(({ value }) => value?.toUpperCase() || Order.ASC)
  readonly order?: Order = Order.ASC;

  @Type(() => Number)
  @IsInt()
  @Min(1, { message: 'Page must be greater than or equal to 1' })
  @IsOptional()
  @Transform(({ value }) => (value ? Number(value) : 1))
  readonly page?: number = 1;

  @Type(() => Number)
  @IsInt()
  @Min(1, {
    message:
      'Take must be greater than or equal to 1 and less than or equal to 20',
  })
  @Max(20, {
    message:
      'Take must be greater than or equal to 1 and less than or equal to 20',
  })
  @IsOptional()
  @Transform(({ value }) => (value ? Number(value) : 10))
  readonly take?: number = 10;
}
