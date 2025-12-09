// 🚩 IMPORTAÇÃO ESSENCIAL: DEVE SER A PRIMEIRA LINHA
import 'reflect-metadata';

import express from 'express';
import routes from './routes';
import { AppDataSource } from './data-source';

const app = express();
const PORT = 3000;

app.use(express.json()); // Habilita o uso de JSON no corpo das requisições
app.use(routes); // Adiciona as rotas da aplicação

AppDataSource.initialize()
  .then(() => {
    console.log('✅ Conexão com o Banco de Dados inicializada com sucesso!');
    app.listen(PORT, () => {
      console.log(`🚀 Servidor rodando em http://localhost:${PORT}`);
    });
  })
  .catch((error: unknown) => console.log('❌ Erro durante a inicialização do DB:', error));