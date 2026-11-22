export class Tarefa {
  constructor(
    readonly id: number,
    protected titulo: string,
    protected concluida: boolean = false,
  ) { };

  async concluir(): Promise<void> {
    this.concluida = true;
  };
}
