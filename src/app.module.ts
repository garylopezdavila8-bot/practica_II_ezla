import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { HospitalesModule } from './hospitales/hospitales.module';

@Module({
  imports: [HospitalesModule],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
