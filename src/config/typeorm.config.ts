import { TypeOrmModuleOptions } from '@nestjs/typeorm';
import { ConfigService } from '@nestjs/config';
import { MeterTelemetry } from '../common/database/entities/meter-telemetry.entity';
import { VehicleTelemetry } from '../common/database/entities/vehicle-telemetry.entity';
import { DeviceStatus } from '../common/database/entities/device-status.entity';
import { VehicleMeterMapping } from '../common/database/entities/vehicle-meter-mapping.entity'; 

export const typeOrmConfig = (configService: ConfigService): TypeOrmModuleOptions => ({
  type: 'postgres',
  host: configService.get('database.host'),
  port: configService.get('database.port'),
  username: configService.get('database.username'),
  password: configService.get('database.password'),
  database: configService.get('database.database'),
  entities: [
    MeterTelemetry,
    VehicleTelemetry,
    DeviceStatus,
    VehicleMeterMapping, 
  ],
  synchronize: true,
  logging: true,
});