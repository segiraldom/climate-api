# Climate API

API REST simple construida con NestJS + PostgreSQL + Drizzle ORM.

## Requisitos

- Docker y Docker Compose instalados en tu máquina

## Cómo levantar el proyecto

1. Clona este repositorio y entra en la carpeta:

```bash
cd climate-api
```

2. Levanta los servicios con Docker Compose:

```bash
docker-compose up --build
```

Esto levantará dos servicios:
- **db**: PostgreSQL 16 con la tabla `climate_readings` creada y 1000 registros de prueba cargados automáticamente.
- **api**: La API de NestJS, expuesta en el puerto **3001** de tu máquina (mapeado al puerto 3000 interno del contenedor).

3. La API estará disponible en `http://localhost:3001`.

## Endpoints

### 1. Obtener la medición más reciente

```bash
GET http://localhost:3001/forecast/current
```

### 2. Obtener historial de los últimos N días

```bash
# Últimos 7 días (valor por defecto)
GET http://localhost:3001/forecast/history

# Últimos 30 días
GET http://localhost:3001/forecast/history?days=30
```

### 3. Obtener promedios agrupados por estación

```bash
GET http://localhost:3001/forecast/averages
```

## Variables de entorno

Revisa el archivo `.env.example` para ver las variables disponibles. En Docker Compose ya vienen configuradas.