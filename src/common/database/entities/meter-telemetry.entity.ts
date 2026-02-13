import { Entity, Column, PrimaryGeneratedColumn, Index } from 'typeorm';

@Entity('meter_telemetry')
@Index(['meterId', 'timestamp']) // ✅ Critical for fast analytics queries
export class MeterTelemetry {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column()
  meterId: string;

  @Column('float')
  kwhConsumedAc: number;

  @Column('float')
  voltage: number;

  @Column('timestamp')
  timestamp: Date;
}