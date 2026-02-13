import { Module, OnApplicationBootstrap } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { TypeOrmModule } from '@nestjs/typeorm';
import { DatabaseModule } from './common/database/database.module';
import { IngestionModule } from './ingestion/ingestion.module';
import { AnalyticsModule } from './analytics/analytics.module';
import configuration from './config/configuration';
import { VehicleMeterMapping } from './common/database/entities/vehicle-meter-mapping.entity';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';

@Module({
  imports: [
    ConfigModule.forRoot({
      isGlobal: true,
      load: [configuration],
    }),
    DatabaseModule,
    IngestionModule,
    AnalyticsModule,
    TypeOrmModule.forFeature([VehicleMeterMapping]), 
  ],
})
export class AppModule implements OnApplicationBootstrap {
  constructor(
    @InjectRepository(VehicleMeterMapping)
    private mappingRepo: Repository<VehicleMeterMapping>,
  ) {}

  async onApplicationBootstrap() {
    // Seed demo mappings if table is empty
    const count = await this.mappingRepo.count();
    if (count === 0) {
      await this.mappingRepo.save([
        { vehicleId: 'vehicle-001', meterId: 'meter-001' },
        { vehicleId: 'vehicle-002', meterId: 'meter-002' },
        { vehicleId: 'vehicle-003', meterId: 'meter-003' },
      ]);
      console.log('✅ Seeded vehicle–meter mappings');
    }
  }
}