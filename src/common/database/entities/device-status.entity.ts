import { Entity, Column, PrimaryColumn, UpdateDateColumn } from 'typeorm';

@Entity('device_status')
export class DeviceStatus {
  @PrimaryColumn()
  deviceId: string; 

  @Column({ type: 'varchar', nullable: true })
  meterId?: string;

  @Column({ type: 'varchar', nullable: true })
  vehicleId?: string;

  @Column({ type: 'float', nullable: true })
  kwhConsumedAc?: number;

  @Column({ type: 'float', nullable: true })
  voltage?: number;

  @Column({ type: 'float', nullable: true })
  soc?: number;

  @Column({ type: 'float', nullable: true })
  kwhDeliveredDc?: number;

  @Column({ type: 'float', nullable: true })
  batteryTemp?: number;

  @Column({ type: 'timestamp' })
  timestamp: Date;

  @UpdateDateColumn()
  updatedAt: Date;
}