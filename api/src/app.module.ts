import 'dotenv/config';
import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { ParticipantesModule } from './participantes/participantes.module';
import { Participante } from './participantes/entities/participante.entity';

@Module({
  imports: [
    TypeOrmModule.forRoot({
      type: 'mysql',
      host: process.env.DB_HOST || 'localhost',
      port: Number(process.env.DB_PORT) || 3306,
      username: process.env.DB_USERNAME || 'root',
      password: process.env.DB_PASSWORD || '',
      database: process.env.DB_NAME || 'cadastro_participantes',
      entities: [Participante],
      synchronize: true,
      autoLoadEntities: true,
    }),
    ParticipantesModule,
  ],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule { }
