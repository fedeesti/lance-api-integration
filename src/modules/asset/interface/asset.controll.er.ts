import { Controller, Post } from '@nestjs/common';
import { AssetService } from '../application/service/asset.service';

@Controller('asset')
export class AssetController {
  constructor(private readonly assetService: AssetService) {}

  @Post('')
  async createTrustline() {
    return this.assetService.createTrustline();
  }
}
