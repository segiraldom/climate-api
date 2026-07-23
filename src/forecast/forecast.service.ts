// forecast.service.ts
// Este servicio contiene la lógica para consultar datos climáticos en PostgreSQL.
// Usa Drizzle ORM para construir las consultas SQL de forma segura y simple.

import { Injectable, InternalServerErrorException } from '@nestjs/common';
import { db } from '../db/drizzle.provider';
import { climateReadings } from '../db/schema';
import { desc, gte, avg, sum } from 'drizzle-orm';

@Injectable()
export class ForecastService {
  // 1. GET /forecast/current
  // Devuelve el registro más reciente según la fecha de medición
  async getCurrentReading() {
    try {
      // Buscamos el primer registro ordenado por fecha descendente
      // Convertimos los campos numéricos con Number() para que no lleguen como texto
      const result = await db
        .select({
          id: climateReadings.id,
          recordedAt: climateReadings.recordedAt,
          stationName: climateReadings.stationName,
          temperatureC: climateReadings.temperatureC,
          humidityPercent: climateReadings.humidityPercent,
          rainMm: climateReadings.rainMm,
          waterFlowM3s: climateReadings.waterFlowM3s,
        })
        .from(climateReadings)
        .orderBy(desc(climateReadings.recordedAt))
        .limit(1);

      // Si no hay datos, devolvemos un mensaje claro
      if (result.length === 0) {
        return { message: 'No hay registros climáticos aún' };
      }

      return this.parseNumericFields(result[0]);
    } catch (error) {
      // Error simple: atrapamos cualquier problema de base de datos
      throw new InternalServerErrorException(
        'Error al obtener el registro actual: ' + error.message,
      );
    }
  }

  // 2. GET /forecast/history?days=7
  // Devuelve todos los registros dentro de los últimos N días
  async getHistory(days: number) {
    try {
      // Calculamos la fecha límite: "days" días atrás desde ahora
      const sinceDate = new Date();
      sinceDate.setDate(sinceDate.getDate() - days);

      // Filtramos los registros cuya fecha sea mayor o igual a sinceDate
      const result = await db
        .select()
        .from(climateReadings)
        .where(gte(climateReadings.recordedAt, sinceDate))
        .orderBy(desc(climateReadings.recordedAt));

      // Convertimos los campos numéricos de string a number en cada fila
      return result.map((row) => this.parseNumericFields(row));
    } catch (error) {
      throw new InternalServerErrorException(
        'Error al obtener el historial: ' + error.message,
      );
    }
  }

  // 3. GET /forecast/averages
  // Devuelve promedios agrupados por estación
  async getAverages() {
    try {
      // Usamos funciones SQL de agregación: AVG para promedios, SUM para totales
      const result = await db
        .select({
          stationName: climateReadings.stationName,
          avgTemperature: avg(climateReadings.temperatureC).mapWith(Number),
          avgHumidity: avg(climateReadings.humidityPercent).mapWith(Number),
          totalRain: sum(climateReadings.rainMm).mapWith(Number),
          avgWaterFlow: avg(climateReadings.waterFlowM3s).mapWith(Number),
        })
        .from(climateReadings)
        .groupBy(climateReadings.stationName);

      return result;
    } catch (error) {
      throw new InternalServerErrorException(
        'Error al obtener los promedios: ' + error.message,
      );
    }
  }

  // Función auxiliar simple: convierte los campos numeric (que Postgres/Drizzle
  // devuelven como string) a number, para que la API sea consistente en todos los endpoints
  private parseNumericFields(row: typeof climateReadings.$inferSelect) {
    return {
      ...row,
      temperatureC: Number(row.temperatureC),
      humidityPercent: Number(row.humidityPercent),
      rainMm: Number(row.rainMm),
      waterFlowM3s: Number(row.waterFlowM3s),
    };
  }
}