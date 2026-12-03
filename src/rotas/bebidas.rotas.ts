import { Router } from 'express';
import * as controller from '../controllers/bebidas.controller';
import { metodoNaoPermitido } from '../middlewares/metodo-nao-permitido';

const bebidasRotas = Router();

bebidasRotas
    .route('/disponiveis')
    .get(controller.listarDisponiveis)
    .all(metodoNaoPermitido);
    
bebidasRotas
    .route('/')
    .get(controller.listar)
    .post(controller.criar)
    .all(metodoNaoPermitido);

bebidasRotas
    .route('/:id')
    .get(controller.buscar)
    .patch(controller.atualizar)
    .put(controller.substituir)
    .delete(controller.remover)
    .all(metodoNaoPermitido);

export default bebidasRotas;