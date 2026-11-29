import { DataSourceOptions } from 'typeorm';

import { Filme } from './filmes/filme';

export const opcoesBanco: DataSourceOptions = {
  type: 'postgres',
  host: 'localhost',
  port: 5432,
  username: 'postgres',
  password: 'postgres',
  database: 'filmes',
  entities: [Filme],
  synchronize: true,
};
