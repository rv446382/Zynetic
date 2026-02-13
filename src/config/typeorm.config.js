"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.typeOrmConfig = void 0;
var meter_telemetry_entity_1 = require("../common/database/entities/meter-telemetry.entity");
var vehicle_telemetry_entity_1 = require("../common/database/entities/vehicle-telemetry.entity");
var device_status_entity_1 = require("../common/database/entities/device-status.entity");
var typeOrmConfig = function (configService) { return ({
    type: 'postgres',
    host: configService.get('database.host'),
    port: configService.get('database.port'),
    username: configService.get('database.username'),
    password: configService.get('database.password'),
    database: configService.get('database.database'),
    entities: [meter_telemetry_entity_1.MeterTelemetry, vehicle_telemetry_entity_1.VehicleTelemetry, device_status_entity_1.DeviceStatus],
    synchronize: true, // ✅ Auto-create tables – perfect for assignment
    logging: true, // ✅ See SQL queries in console (helpful for debugging)
}); };
exports.typeOrmConfig = typeOrmConfig;
