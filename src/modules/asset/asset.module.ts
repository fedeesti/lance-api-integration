import { Module } from '@nestjs/common';
import { AssetController } from './interface/asset.controll.er';
import { AssetService } from './application/service/asset.service';

@Module({
  imports: [],
  controllers: [AssetController],
  providers: [AssetService],
  exports: [],
})
export class AssetModule {}
