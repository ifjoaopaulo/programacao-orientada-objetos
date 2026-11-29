import { Inject, Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Filme } from './filme';
import { Repository } from 'typeorm';
import { CriarFilmeDTO } from './dtos/CriarFilme.dto';

@Injectable()
export class FilmesService {
  constructor(
    @InjectRepository(Filme) private readonly repositorio: Repository<Filme>,
  ) {}

  async listar(): Promise<Filme[]> {
    return await this.repositorio.find();
  }

  async buscar(id: number): Promise<Filme> {
    const resultado = await this.repositorio.findOneBy({ id });

    if (resultado === null) {
      throw new NotFoundException(`Filme com id ${id} não encontrado!`);
    }

    return resultado;
  }

  async cadastrar(body: CriarFilmeDTO): Promise<Filme> {
    const filme = this.repositorio.create(body);
    return await this.repositorio.save(filme);
  }
}
