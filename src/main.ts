// main.ts
// Punto de entrada de la aplicación NestJS.
// Aquí se configura la app, los middleware y se arranca el servidor.

import 'dotenv/config'; // Carga las variables del .env cuando se corre fuera de Docker
import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import cookieParser from 'cookie-parser';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);

  // Habilitamos cookie-parser como middleware global
  // Esto permite leer cookies en las peticiones (útil para auth más adelante)
  app.use(cookieParser());

  // Arrancamos el servidor en el puerto indicado (por defecto 3000)
  await app.listen(process.env.PORT ?? 3000);
}
bootstrap();