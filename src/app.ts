import express from 'express';
import swaggerUi from 'swagger-ui-express';
import { rotas } from './rotas';
import { ambiente } from './config/ambiente';
import { documentacao } from './config/documentacao';
import { registrarRequisicao } from './middlewares/registrar-requisicao';
import { rotaNaoEncontrada } from './middlewares/rota-nao-encontrada';
import { tratarErros } from './middlewares/tratar-erros';
import { exigirJson } from './middlewares/exigir-json';

export const app = express();

app.disable('x-powered-by');

app.use(registrarRequisicao);

app.use(express.json({
    limit: ambiente.limiteCorpo
}));

// Documentação da API
app.get('/docs/openapi.json', (req, res) => {
    res.json(documentacao);
});

app.use('/docs', swaggerUi.serve, swaggerUi.setup(documentacao));

app.use('/bebidas', (req, res, next) => {
    if (['POST', 'PUT', 'PATCH'].includes(req.method)) {
        exigirJson(req, res, next);
        return;
    }

    next();
});

app.use(rotas);

app.use(rotaNaoEncontrada);
app.use(tratarErros);