import { Router } from 'express';
import { LivroController } from './controllers/LivroController';

const routes = Router();
const livroController = new LivroController();

// 📕 Rota: Cadastrar um novo livro (Create) [cite: 24]
routes.post('/api/livros', (req, res) => livroController.create(req, res));

// 📕 Rota: Retorna a lista completa de livros (Read All) [cite: 24]
routes.get('/api/livros', (req, res) => livroController.findAll(req, res));

// 📕 Rota: Retorna os detalhes de um livro específico (Read by ID) [cite: 24]
routes.get('/api/livros/:id', (req, res) => livroController.findById(req, res));

// 📕 Rota: Atualiza todas ou parte das informações de um livro (Update) [cite: 24]
routes.put('/api/livros/:id', (req, res) => livroController.update(req, res));
// Nota: O PUT aqui está sendo usado para atualização completa ou parcial, conforme o requisito.

// 📕 Rota: Remove um livro do sistema (Delete) [cite: 24]
routes.delete('/api/livros/:id', (req, res) => livroController.delete(req, res));

export default routes;