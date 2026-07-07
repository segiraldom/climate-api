// forecast.module.ts
// Este módulo agrupa el controlador y el servicio de pronósticos climáticos.
// En NestJS, los módulos son la forma de organizar el código por funcionalidad.

import { Module } from '@nestjs/common';
import { ForecastController } from './forecast.controller';
import { ForecastService } from './forecast.service';

@Module({
  controllers: [ForecastController], // El controlador maneja las rutas HTTP
  providers: [ForecastService],       // El servicio tiene la lógica de negocio
})
export class ForecastModule {}