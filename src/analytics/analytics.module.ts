import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { VehicleTelemetry } from '../common/database/entities/vehicle-telemetry.entity';
import { MeterTelemetry } from '../common/database/entities/meter-telemetry.entity';
import { AnalyticsController } from './analytics.controller';
import { AnalyticsService } from './analytics.service';
import { VehicleMeterMapping } from '../common/database/entities/vehicle-meter-mapping.entity'; //

@Module({
  imports: [
    TypeOrmModule.forFeature([VehicleTelemetry, MeterTelemetry,VehicleMeterMapping]),
  ],
  controllers: [AnalyticsController],
  providers: [AnalyticsService],
})
export class AnalyticsModule {}