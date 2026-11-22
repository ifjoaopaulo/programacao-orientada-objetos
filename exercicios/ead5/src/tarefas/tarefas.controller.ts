import { Body, Controller, Get, Param, ParseIntPipe, Patch, Post } from '@nestjs/common';
import { Tarefa } from './tarefa';
import { TarefasService } from './tarefas.service';

@Controller('tarefas')
export class TarefasController {
  constructor(
    private readonly tarefasService: TarefasService,
  ) { };

  @Get()
  async listarTarefas(): Promise<Tarefa[]> {
    return this.tarefasService.tarefas;
  }

  @Get(':id')
  async buscarTarefa(@Param('id', ParseIntPipe) id: number): Promise<Tarefa> {
    return this.tarefasService.buscarPorId(id);
  }

  @Post()
  async adicionarTarefa(@Body() body: { titulo: string }): Promise<Tarefa> {
    return await this.tarefasService.adicionarTarefa(body);
  }

  @Patch(':id/concluir')
  async concluirTarefa(@Param('id', ParseIntPipe) id: number): Promise<Tarefa> {
    return await this.tarefasService.concluirTarefa(id);
  }
}
