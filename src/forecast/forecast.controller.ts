// forecast.controller.ts
// Este controlador define las rutas HTTP para el módulo de pronósticos.
// Cada método corresponde a un endpoint de la API.

import { Controller, Get, Query } from '@nestjs/common';
import { ForecastService } from './forecast.service';

@Controller('forecast') // Todas las rutas aquí empiezan con /forecast
export class ForecastController {
  // Inyectamos el servicio para usarlo en los endpoints
  constructor(private readonly forecastService: ForecastService) {}

  // 1. GET /forecast/current
  // Devuelve la medición más reciente
  @Get('current')
  async getCurrent() {
    return await this.forecastService.getCurrentReading();
  }

  // 2. GET /forecast/history?days=7
  // Devuelve el historial de los últimos N días
  @Get('history')
  async getHistory(@Query('days') days: string) {
    // Convertimos el query param a número, si no viene o es inválido usamos 7 por defecto
    let daysNumber = days ? parseInt(days, 10) : 7;
    if (isNaN(daysNumber) || daysNumber <= 0) {
      daysNumber = 7;
    }
    return await this.forecastService.getHistory(daysNumber);
  }

  // 3. GET /forecast/averages
  // Devuelve promedios agrupados por estación
  @Get('averages')
  async getAverages() {
    return await this.forecastService.getAverages();
  }
}