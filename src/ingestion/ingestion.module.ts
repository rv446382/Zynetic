import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { DeviceStatus } from '../common/database/entities/device-status.entity';
import { MeterTelemetry } from '../common/database/entities/meter-telemetry.entity';
import { VehicleTelemetry } from '../common/database/entities/vehicle-telemetry.entity';
import { IngestionController } from './ingestion.controller';
import { IngestionService } from './ingestion.service';

@Module({
  imports: [
    TypeOrmModule.forFeature([DeviceStatus, MeterTelemetry, VehicleTelemetry]),
  ],
  controllers: [IngestionController],
  providers: [IngestionService],
})
export class IngestionModule {}