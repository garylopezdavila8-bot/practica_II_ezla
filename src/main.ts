import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';

async function bootstrap() {
  //instancia de la aplicación
  const app = await NestFactory.create(AppModule);

  // CONFIGURACIÓN DE CORS:
  // permite que el cliente java (que corre en un proceso distinto)
  // pueda realizar peticiones GET, POST, PUT y DELETE sin ser bloqueado.
  app.enableCors();

  // Escuchar en el puerto 3000 (Local) o el que asigne Render (Producción)
  await app.listen(process.env.PORT || 3000);
}
bootstrap();