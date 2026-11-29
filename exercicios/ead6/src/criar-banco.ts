import { DataSource } from 'typeorm';

export async function criarBanco() {
  const servidor = new DataSource({
    type: 'postgres',
    host: 'localhost',
    port: 5432,
    username: 'postgres',
    password: 'postgres',
    database: 'postgres',
  });

  await servidor.initialize();
  await servidor.createQueryRunner().createDatabase('filmes', true);
  await servidor.destroy();
}
