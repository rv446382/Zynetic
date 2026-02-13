import { Controller, Post, Body } from '@nestjs/common';
import { IngestionService } from './ingestion.service';
import { MeterTelemetryDto } from './dto/meter-telemetry.dto';
import { VehicleTelemetryDto } from './dto/vehicle-telemetry.dto';

@Controller('telemetry')
export class IngestionController {
  constructor(private readonly ingestionService: IngestionService) {}

  @Post('meter')
  async ingestMeter(@Body() dto: MeterTelemetryDto) {
    return this.ingestionService.processMeterTelemetry(dto);
  }

  @Post('vehicle')
  async ingestVehicle(@Body() dto: VehicleTelemetryDto) {
    return this.ingestionService.processVehicleTelemetry(dto);
  }
}