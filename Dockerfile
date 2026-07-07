# Etapa 1: Construcción (build) de la app
FROM node:20-alpine AS builder

WORKDIR /app

# Copiamos los archivos de dependencias primero (aprovecha caché de Docker)
COPY package.json package-lock.json ./

# Instalamos todas las dependencias (incluyendo devDependencies para compilar)
RUN npm install

# Copiamos el resto del código fuente
COPY tsconfig.json tsconfig.build.json nest-cli.json ./
COPY src ./src

# Compilamos TypeScript a JavaScript en la carpeta dist/
RUN npm run build

# Etapa 2: Imágen final más liviana (solo lo necesario para correr)
FROM node:20-alpine

WORKDIR /app

# Copiamos solo las dependencias de producción
COPY package.json package-lock.json ./
RUN npm install --production

# Copiamos el código compilado de la etapa anterior
COPY --from=builder /app/dist ./dist

# Variable de entorno para producción
ENV NODE_ENV=production

# Puerto donde corre la app
EXPOSE 3000

# Comando para arrancar la API
CMD ["node", "dist/main"]