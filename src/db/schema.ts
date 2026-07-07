import {
  pgTable,
  serial,
  timestamp,
  varchar,
  numeric,
} from "drizzle-orm/pg-core";

export const climateReadings = pgTable("climate_readings", {
  id: serial("id").primaryKey(),

  recordedAt: timestamp("recorded_at").notNull(),

  stationName: varchar("station_name", {
    length: 100,
  }).notNull(),

  temperatureC: numeric("temperature_c", {
    precision: 5,
    scale: 2,
  }).notNull(),

  humidityPercent: numeric("humidity_percent", {
    precision: 5,
    scale: 2,
  }).notNull(),

  rainMm: numeric("rain_mm", {
    precision: 5,
    scale: 2,
  }).notNull(),

  waterFlowM3s: numeric("water_flow_m3s", {
    precision: 8,
    scale: 2,
  }).notNull(),
});