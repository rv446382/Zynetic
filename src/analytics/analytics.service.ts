import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { VehicleTelemetry } from '../common/database/entities/vehicle-telemetry.entity';
import { MeterTelemetry } from '../common/database/entities/meter-telemetry.entity';
import { VehicleMeterMapping } from '../common/database/entities/vehicle-meter-mapping.entity';
import { PerformanceDto } from './dto/performance.dto';

@Injectable()
export class AnalyticsService {
  constructor(
    @InjectRepository(VehicleTelemetry)
    private vehicleRepo: Repository<VehicleTelemetry>,
    @InjectRepository(MeterTelemetry)
    private meterRepo: Repository<MeterTelemetry>,
    @InjectRepository(VehicleMeterMapping)
    private mappingRepo: Repository<VehicleMeterMapping>,
  ) {}

  async getVehiclePerformance(vehicleId: string): Promise<PerformanceDto> {
    const twentyFourHoursAgo = new Date(Date.now() - 24 * 60 * 60 * 1000);

    // 1️⃣ Get the associated meterId
    const mapping = await this.mappingRepo.findOneBy({ vehicleId });
    if (!mapping) {
      throw new Error(`No meter mapping found for vehicle ${vehicleId}`);
    }

    // 2️⃣ Aggregate vehicle telemetry (DC) – uses index on (vehicleId, timestamp)
    const vehicleAgg = await this.vehicleRepo
      .createQueryBuilder('v')
      .select('SUM(v.kwhDeliveredDc)', 'totalDc')
      .addSelect('AVG(v.batteryTemp)', 'avgTemp')
      .where('v.vehicleId = :vehicleId', { vehicleId })
      .andWhere('v.timestamp >= :time', { time: twentyFourHoursAgo })
      .getRawOne();

    // 3️⃣ Aggregate meter telemetry (AC) – uses index on (meterId, timestamp)
    const meterAgg = await this.meterRepo
      .createQueryBuilder('m')
      .select('SUM(m.kwhConsumedAc)', 'totalAc')
      .where('m.meterId = :meterId', { meterId: mapping.meterId })
      .andWhere('m.timestamp >= :time', { time: twentyFourHoursAgo })
      .getRawOne();

    const totalAc = meterAgg?.totalAc || 0;
    const totalDc = vehicleAgg?.totalDc || 0;
    const efficiency = totalAc > 0 ? totalDc / totalAc : 0;

    return {
      vehicleId,
      totalEnergyConsumedAc: Number(totalAc),
      totalEnergyDeliveredDc: Number(totalDc),
      efficiencyRatio: Number(efficiency.toFixed(4)),
      averageBatteryTemp: Number(vehicleAgg?.avgTemp || 0).toFixed(2),
    };
  }
}