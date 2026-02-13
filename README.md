# Zynetic – High-Scale Energy Ingestion Engine

A production‑ready backend system for ingesting and analysing telemetry from **10,000+ smart meters and EV fleets**, handling **14.4 million records per day**. Built with **NestJS**, **PostgreSQL**, and **Docker**.

---

## 📋 Table of Contents
- [Overview](#overview)
- [Architecture Decisions](#architecture-decisions)
- [Tech Stack](#tech-stack)
- [Prerequisites](#prerequisites)
- [Getting Started](#getting-started)
- [API Documentation](#api-documentation)
- [Testing the System](#testing-the-system)
- [Scaling Strategy](#scaling-strategy)
- [Future Improvements](#future-improvements)
- [Submission Checklist](#submission-checklist)

---

## 📌 Overview
This system consumes **two independent telemetry streams** every 60 seconds from each device:

| Stream         | Payload                                                                 |
|----------------|-------------------------------------------------------------------------|
| **Meter**      | `{ meterId, kwhConsumedAc, voltage, timestamp }`                       |
| **Vehicle**    | `{ vehicleId, soc, kwhDeliveredDc, batteryTemp, timestamp }`           |

The core challenge: **ingest at high speed** and **provide fast analytical insights** without scanning billions of rows.

---

## 🏗️ Architecture Decisions

### 1. **Hot / Cold Storage Separation**
| Store        | Table              | Operation | Purpose                                    |
|--------------|--------------------|-----------|--------------------------------------------|
| **Hot**      | `device_status`    | UPSERT    | Current state (SoC, last voltage) – O(1)  |
| **Cold**     | `meter_telemetry`  | INSERT    | Audit trail, long‑term analytics          |
| **Cold**     | `vehicle_telemetry`| INSERT    | Audit trail, long‑term analytics          |

**Why?**  
- Dashboard reads become **single‑row lookups** instead of scanning billions of rows.  
- Historical data remains append‑only for maximum write throughput.

### 2. **Indexing Strategy (Performance)**
```sql
CREATE INDEX idx_meter_time ON meter_telemetry (meterId, timestamp);
CREATE INDEX idx_vehicle_time ON vehicle_telemetry (vehicleId, timestamp);

## The analytics query filters exactly on these columns → index seeks, avoiding full table scans even with billions of rows.

3. Correlation
A vehicle_meter_mapping table links each vehicle to its grid meter.
Demo data is seeded on application startup:

vehicle-001 ↔ meter-001

vehicle-002 ↔ meter-002

vehicle-003 ↔ meter-003

4. Polymorphic Ingestion
Two dedicated endpoints accept and validate each telemetry type using DTOs with class-validator.

🛠️ Tech Stack
Framework: NestJS (TypeScript)

Database: PostgreSQL 14

ORM: TypeORM

Validation: class-validator / class-transformer

Containerization: Docker, Docker Compose

📦 Prerequisites
Docker (with Docker Compose)

(Optional) Node.js 20+ for local development

Postman or any HTTP client for testing

🚀 Getting Started
1. Clone the repository
git clone https://github.com/rv446382/Zynetic.git
cd Zynetic

2. Environment configuration
Create a .env file from the example:

cp .env.example .env

3. Run with Docker Compose (recommended)
bash
docker-compose up --build
This starts:

PostgreSQL on port 5432

NestJS app on port 3000 (or 3001 if you changed it)

Wait until you see:

text
energy-app       | [NestApplication] Nest application successfully started
4. Alternative: Run locally (without Docker)
bash
npm install
npm run start:dev
Make sure PostgreSQL is running locally and .env points to it.

📡 API Documentation
1. Ingest Meter Telemetry
POST /telemetry/meter

Request Body:

json
{
  "meterId": "meter-001",
  "kwhConsumedAc": 105.3,
  "voltage": 228.5,
  "timestamp": "{{$isoTimestamp}}"
}
Use Postman variable {{$isoTimestamp}} for current UTC time.

Response:

json
{
  "status": "success",
  "type": "meter"
}
2. Ingest Vehicle Telemetry
POST /telemetry/vehicle

Request Body:

json
{
  "vehicleId": "vehicle-001",
  "soc": 82.5,
  "kwhDeliveredDc": 94.8,
  "batteryTemp": 36.2,
  "timestamp": "{{$isoTimestamp}}"
}
Response:

json
{
  "status": "success",
  "type": "vehicle"
}
3. Get 24‑Hour Performance Summary
GET /v1/analytics/performance/:vehicleId

Example: GET http://localhost:3000/v1/analytics/performance/vehicle-001

Response:

json
{
  "vehicleId": "vehicle-001",
  "totalEnergyConsumedAc": 210.6,
  "totalEnergyDeliveredDc": 189.6,
  "efficiencyRatio": 0.9003,
  "averageBatteryTemp": "36.20"
}
*Efficiency = DC / AC; only data from the last 24 hours is included.*

🧪 Testing the System
Quick test sequence (Postman)
Send two meter payloads (different timestamps but within last 24h).

Send two vehicle payloads (for the same vehicle).

Call the GET analytics endpoint.

Verify the sums and efficiency.

Database verification
To see the stored data:

bash
docker exec -it energy-postgres psql -U postgres -d energy_db
Then run:

sql
SELECT * FROM meter_telemetry;
SELECT * FROM vehicle_telemetry;
SELECT * FROM device_status;
SELECT * FROM vehicle_meter_mapping;
📈 Scaling Strategy (14.4M Records/Day)
With 10,000 devices × 2 streams × 1440 minutes = 28.8M writes/day. Our design scales as follows:

Indexes: All queries use composite indexes → avoid full table scans.

Connection pooling: TypeORM + pg pool handles thousands of concurrent connections.

Batch inserts: For even higher throughput, we could batch multiple telemetry records per INSERT.

Partitioning: Cold tables can be partitioned by day (or week) to keep index size manageable and allow easy data archiving.

Read replicas: Analytics queries can be offloaded to a replica.

Caching: Use Redis to cache frequently accessed hot data (e.g., current device status).

🔮 Future Improvements
Add authentication/authorization (API keys, JWT).

Implement request logging and monitoring (Prometheus + Grafana).

Use message queues (Kafka / RabbitMQ) for guaranteed ingestion.

Add batch ingestion endpoint for historical data loads.

Create dashboard with real‑time updates (WebSocket).

