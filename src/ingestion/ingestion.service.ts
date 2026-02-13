import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { DeviceStatus } from '../common/database/entities/device-status.entity';
import { MeterTelemetry } from '../common/database/entities/meter-telemetry.entity';
import { VehicleTelemetry } from '../common/database/entities/vehicle-telemetry.entity';
import { MeterTelemetryDto } from './dto/meter-telemetry.dto';
import { VehicleTelemetryDto } from './dto/vehicle-telemetry.dto';

@Injectable()
export class IngestionService {
  constructor(
    @InjectRepository(DeviceStatus)
    private deviceStatusRepo: Repository<DeviceStatus>,
    @InjectRepository(MeterTelemetry)
    private meterTelemetryRepo: Repository<MeterTelemetry>,
    @InjectRepository(VehicleTelemetry)
    private vehicleTelemetryRepo: Repository<VehicleTelemetry>,
  ) {}

  async processMeterTelemetry(dto: MeterTelemetryDto) {
    const timestamp = new Date(dto.timestamp);

    await this.meterTelemetryRepo.save({
      meterId: dto.meterId,
      kwhConsumedAc: dto.kwhConsumedAc,
      voltage: dto.voltage,
      timestamp,
    });

    await this.deviceStatusRepo.upsert(
      {
        deviceId: dto.meterId,       
        meterId: dto.meterId,
        kwhConsumedAc: dto.kwhConsumedAc,
        voltage: dto.voltage,
        timestamp,
      },
      ['deviceId'],                 
    );

    return { status: 'success', type: 'meter' };
  }

  async processVehicleTelemetry(dto: VehicleTelemetryDto) {
    const timestamp = new Date(dto.timestamp);

    
    await this.vehicleTelemetryRepo.save({
      vehicleId: dto.vehicleId,
      soc: dto.soc,
      kwhDeliveredDc: dto.kwhDeliveredDc,
      batteryTemp: dto.batteryTemp,
      timestamp,
    });

    
    await this.deviceStatusRepo.upsert(
      {
        deviceId: dto.vehicleId,
        vehicleId: dto.vehicleId,
        soc: dto.soc,
        kwhDeliveredDc: dto.kwhDeliveredDc,
        batteryTemp: dto.batteryTemp,
        timestamp,
      },
      ['deviceId'],
    );

    return { status: 'success', type: 'vehicle' };
  }
}