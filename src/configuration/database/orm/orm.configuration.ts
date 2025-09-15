import { DataSourceOptions } from 'typeorm';
import { SnakeNamingStrategy } from 'typeorm-naming-strategies';
import { ENVIRONMENT } from '../../enum/environment.enum';
import { Injectable } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import environmentConfiguration from '../../environment.configuration';

@Injectable()
export class ConnectionOptionsFactory {
  constructor(private readonly configService: ConfigService) {
    this.configService = new ConfigService(environmentConfiguration());
  }

  private createBaseOptions(): DataSourceOptions {
    return {
      type: 'postgres',
      host: this.configService.get<string>('database.host'),
      port: this.configService.get<number>('database.port'),
      username: this.configService.get<string>('database.username'),
      password: this.configService.get<string>('database.password'),
      database: this.configService.get<string>('database.database'),
    };
  }

  private createProductionOptions(): DataSourceOptions {
    const baseOptions = this.createBaseOptions();
    return {
      ...baseOptions,
      synchronize: true,
    };
  }

  private createStagingOptions(): DataSourceOptions {
    return this.createBaseOptions();
  }

  private createDevelopmentOptions(): DataSourceOptions {
    const baseOptions = this.createBaseOptions();
    return {
      ...baseOptions,
      synchronize: true,
    };
  }

  private createTestOptions(): DataSourceOptions {
    return {
      type: 'postgres',
      host: this.configService.get<string>('test.host'),
      port: this.configService.get<number>('test.port'),
      username: this.configService.get<string>('test.username'),
      password: this.configService.get<string>('test.password'),
      database: this.configService.get<string>('test.database'),
      synchronize: true,
      dropSchema: true,
      namingStrategy: new SnakeNamingStrategy(),
    };
  }

  getConnectionOptions(): DataSourceOptions {
    const env = this.configService.get<string>('server.nodeEnvironment');

    switch (env) {
      case ENVIRONMENT.PRODUCTION:
        return this.createProductionOptions();
      case ENVIRONMENT.STAGING:
        return this.createStagingOptions();
      case ENVIRONMENT.DEVELOPMENT:
        return this.createDevelopmentOptions();
      case ENVIRONMENT.AUTOMATED_TEST:
      case ENVIRONMENT.TEST:
        return this.createTestOptions();
      default:
        throw new Error('No environment defined');
    }
  }
}

const configService = new ConfigService(environmentConfiguration());
const connectionOptionsFactory = new ConnectionOptionsFactory(configService);

const connectionOptions = connectionOptionsFactory.getConnectionOptions();

export default connectionOptions;
