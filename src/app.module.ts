// app.module.ts
// Módulo raíz de la aplicación. Aquí se importan todos los módulos de la app.

import { Module } from '@nestjs/common';
import { ForecastModule } from './forecast/forecast.module';

@Module({
  imports: [ForecastModule], // Importamos el módulo de pronósticos
})
export class AppModule {}
