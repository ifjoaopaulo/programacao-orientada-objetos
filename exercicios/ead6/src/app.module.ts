import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { FilmesModule } from './filmes/filmes.module';
import { TypeOrmModule } from '@nestjs/typeorm';
import { opcoesBanco } from './banco';

@Module({
  imports: [TypeOrmModule.forRoot(opcoesBanco), FilmesModule],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
