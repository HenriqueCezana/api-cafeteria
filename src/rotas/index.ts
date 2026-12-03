import { Router } from 'express';
import bebidasRotas from './bebidas.rotas';

export const rotas = Router();

rotas.use('/bebidas', bebidasRotas);