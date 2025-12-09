import 'reflect-metadata';
import { DataSource } from 'typeorm';
import { Livro } from './src/models/Livro'

// Configuração para usar SQLite, que cria um arquivo 'biblioteca.sqlite'
export const AppDataSource = new DataSource({
  type: 'sqlite',
  database: 'biblioteca.sqlite', // O arquivo do banco de dados será criado aqui
  synchronize: true, // Cria a estrutura do DB automaticamente com base nas entidades (use 'false' em produção)
  logging: false,
  entities: [Livro],
  migrations: [],
  subscribers: [],
});