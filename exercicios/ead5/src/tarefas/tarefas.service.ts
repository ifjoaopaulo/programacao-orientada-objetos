import { Injectable, NotFoundException } from '@nestjs/common';
import { Tarefa } from './tarefa';

@Injectable()
export class TarefasService {
  public tarefas: Tarefa[] = [];

  async adicionarTarefa(dados: { titulo: string }): Promise<Tarefa> {
    const novaTarefa: Tarefa = new Tarefa(this.tarefas.length + 1, dados.titulo);
    this.tarefas.push(novaTarefa);

    return novaTarefa;
  }

  async concluirTarefa(id: number): Promise<Tarefa> {
    for (let t of this.tarefas) {
      if (t.id === id) {
        t.concluir();
        return t;
      }
    }

    throw new NotFoundException(`Tarefa ${id} não encontrada.`);
  }

  async buscarPorId(id: number): Promise<Tarefa> {
    for (let t of this.tarefas) {
      if (t.id === id) {
        return t;
      }
    }

    throw new NotFoundException(`Tarefa ${id} não encontrada.`);
  }
}
