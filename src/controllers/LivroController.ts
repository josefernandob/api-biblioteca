import { Request, Response } from 'express';
import { LivroRepository } from '../repositories/LivroRepository';
import { Livro } from '../models/Livro';

export class LivroController {
  private repository: LivroRepository;

  constructor() {
    this.repository = new LivroRepository();
  }

  // 📖 Implementação: Criar (POST /api/livros) [cite: 24]
  async create(req: Request, res: Response) {
    const { titulo, autor, isbn, anoPublicacao, disponivel } = req.body;

    // Lógica de Negócio: Validação básica dos campos obrigatórios e formato [cite: 20]
    if (!titulo || !autor || !isbn || !anoPublicacao) {
      return res.status(400).json({ error: 'Campos obrigatórios ausentes.' });
    }

    try {
      // Exemplo de regra de negócio: Verificar se o livro já existe pelo ISBN (Simplificado aqui)
      const existingBook = await this.repository.findByISBN(isbn);
      if (existingBook) {
        return res.status(409).json({ error: `Livro com ISBN ${isbn} já cadastrado.` });
      }

      const livroData = { titulo, autor, isbn, anoPublicacao: Number(anoPublicacao), disponivel: disponivel ?? true };
      const novoLivro = await this.repository.create(livroData);
      return res.status(201).json(novoLivro);

    } catch (error) {
      console.error(error);
      return res.status(500).json({ error: 'Erro ao cadastrar livro.' });
    }
  }

  // 📖 Implementação: Ler Todos (GET /api/livros) [cite: 24]
  async findAll(req: Request, res: Response) {
    try {
      const livros = await this.repository.findAll();
      return res.status(200).json(livros);
    } catch (error) {
      console.error(error);
      return res.status(500).json({ error: 'Erro ao buscar livros.' });
    }
  }

  // 📖 Implementação: Ler por ID (GET /api/livros/{id}) [cite: 24]
  async findById(req: Request, res: Response) {
    const id = Number(req.params.id);

    try {
      const livro = await this.repository.findById(id);
      if (!livro) {
        return res.status(404).json({ error: 'Livro não encontrado.' });
      }
      return res.status(200).json(livro);
    } catch (error) {
      console.error(error);
      return res.status(500).json({ error: 'Erro ao buscar livro por ID.' });
    }
  }

  // 📖 Implementação: Atualizar (PUT /api/livros/{id}) [cite: 24]
  async update(req: Request, res: Response) {
    const id = Number(req.params.id);
    const updates = req.body; // Permite PUT ou PATCH

    try {
      let livro = await this.repository.findById(id);

      if (!livro) {
        return res.status(404).json({ error: 'Livro não encontrado para atualização.' });
      }

      // Aplica as atualizações no objeto livro existente (lógica de PATCH/PUT)
      Object.assign(livro, updates);

      // Lógica de Negócio: Validação de ano de publicação
      if (updates.anoPublicacao && Number(updates.anoPublicacao) > new Date().getFullYear()) {
          return res.status(400).json({ error: 'Ano de publicação inválido.' });
      }

      const livroAtualizado = await this.repository.update(livro as Livro);
      return res.status(200).json(livroAtualizado);

    } catch (error) {
      console.error(error);
      return res.status(500).json({ error: 'Erro ao atualizar livro.' });
    }
  }

  // 📖 Implementação: Excluir (DELETE /api/livros/{id}) [cite: 24]
  async delete(req: Request, res: Response) {
    const id = Number(req.params.id);

    try {
      const livro = await this.repository.findById(id);

      if (!livro) {
        // Retorna 204 se o recurso não existe, mas a operação é idempotentemente concluída
        return res.status(204).send(); 
      }

      await this.repository.delete(id);
      return res.status(204).send();
    } catch (error) {
      console.error(error);
      return res.status(500).json({ error: 'Erro ao excluir livro.' });
    }
  }
}