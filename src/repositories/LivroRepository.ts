import { Livro } from '../models/Livro';
import { AppDataSource } from '../data-source';
import { Repository } from 'typeorm';

export class LivroRepository {
  private ormRepository: Repository<Livro>;

  constructor() {
    this.ormRepository = AppDataSource.getRepository(Livro);
  }

  // Lógica para Criar (Create) [cite: 24]
  async create(livroData: Omit<Livro, 'id'>): Promise<Livro> {
    const livro = this.ormRepository.create(livroData);
    await this.ormRepository.save(livro);
    return livro;
  }

  // Lógica para Ler Todos (Read All) [cite: 24]
  async findAll(): Promise<Livro[]> {
    return this.ormRepository.find();
  }

  // Lógica para Buscar por ISBN (Read by ISBN)
  async findByISBN(isbn: string): Promise<Livro | null> {
    return this.ormRepository.findOneBy({ isbn });
  }

  // Lógica para Ler por ID (Read by ID) [cite: 24]
  async findById(id: number): Promise<Livro | null> {
    return this.ormRepository.findOneBy({ id });
  }

  // Lógica para Atualizar (Update) [cite: 24]
  async update(livro: Livro): Promise<Livro> {
    return this.ormRepository.save(livro);
  }

  // Lógica para Excluir (Delete) [cite: 24]
  async delete(id: number): Promise<void> {
    await this.ormRepository.delete(id);
  }
}