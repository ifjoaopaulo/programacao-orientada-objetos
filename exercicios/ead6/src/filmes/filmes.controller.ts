import {
  Body,
  Controller,
  Get,
  Param,
  ParseIntPipe,
  Post,
} from '@nestjs/common';
import { FilmesService } from './filmes.service';
import { Filme } from './filme';
import { CriarFilmeDTO } from './dtos/CriarFilme.dto';

@Controller('filmes')
export class FilmesController {
  constructor(private readonly service: FilmesService) {}

  @Get()
  async listar(): Promise<Filme[]> {
    return await this.service.listar();
  }

  @Get(':id')
  async buscar(@Param('id', ParseIntPipe) id: number): Promise<Filme> {
    return await this.service.buscar(id);
  }

  @Post()
  async cadastrar(@Body() body: CriarFilmeDTO): Promise<Filme> {
    return await this.service.cadastrar(body);
  }
}
