import type { Request, Response } from 'express';
import * as servico from '../services/bebidas.service';
import { HttpStatus } from '../tipos/http';
import {ehBebidaNova, ehBebidaParcial, lerId, ehCampoOrdenacao, lerInteiro, lerNumero, lerTexto, ehBoolean} from '../validacao/bebida.validacao';
import { ErroHttp } from '../erros/erro-http';
import type { FiltrosBebida } from '../tipos/bebida';

type RequisicaoComId = Request<{ id: string }>;

export function obterId(req: RequisicaoComId): number {
    const id = lerId(req.params.id);

    if (id === undefined) {
        throw new ErroHttp(HttpStatus.badRequest, 'id inválido');
    }

    return id;
}

export function obterFiltros(query: Request['query']): FiltrosBebida {
    const pagina = lerInteiro(query.pagina, 1);
    const limite = lerInteiro(query.limite, 10);
    const tamanhoMl = lerNumero(query.tamanhoMl);
    const precoMin = lerNumero(query.precoMin);
    const precoMax = lerNumero(query.precoMax);
    const ordem = lerTexto(query.ordem);
    const direcao = lerTexto(query.direcao) ?? 'asc';
    const disponivel = ehBoolean(query.disponivel);

    if (pagina === undefined || limite === undefined || limite > 100) {
        throw new ErroHttp(
            HttpStatus.badRequest,
            'pagina e limite devem ser inteiros positivos (limite máximo: 100)'
        );
    }

    if (
        (tamanhoMl !== undefined && !Number.isInteger(tamanhoMl)) ||
        (precoMin !== undefined && Number.isNaN(precoMin)) ||
        (precoMax !== undefined && Number.isNaN(precoMax))
    ) {
        throw new ErroHttp(
            HttpStatus.badRequest,
            'tamanhoMl deve ser inteiro e os preços devem ser números'
        );
    }

    if (ordem !== undefined && !ehCampoOrdenacao(ordem)) {
        throw new ErroHttp(
            HttpStatus.badRequest,
            'ordem deve ser nome, tamanhoMl ou preco'
        );
    }

    if (direcao !== 'asc' && direcao !== 'desc') {
        throw new ErroHttp(
            HttpStatus.badRequest,
            'direcao deve ser asc ou desc'
        );
    }

    if (query.disponivel !== undefined && disponivel === undefined) {
        throw new ErroHttp(
            HttpStatus.badRequest,
            'disponivel deve ser boolean'
        );
    }

    return {
        busca: lerTexto(query.busca),
        tamanhoMl,
        precoMin,
        precoMax,
        ordem,
        direcao,
        pagina,
        limite,
        disponivel
    };
}

export async function listar(req: Request, res: Response): Promise<void> {
    const resultado = await servico.pesquisar(obterFiltros(req.query));

    res.status(HttpStatus.ok).json(resultado);
}

export async function listarDisponiveis(req: Request, res: Response): Promise<void> {
    const bebidas = await servico.listarDisponiveis();

    res.status(HttpStatus.ok).json(bebidas);
}

export async function buscar(req: RequisicaoComId, res: Response): Promise<void> {
    const bebida = await servico.buscar(obterId(req));

    res.status(HttpStatus.ok).json(bebida);
}

export async function criar(req: Request, res: Response): Promise<void> {
    const corpo: unknown = req.body;

    if (!ehBebidaNova(corpo)) {
        throw new ErroHttp(
            HttpStatus.invalidEntity,
            'Campos obrigatórios: nome, tamanhoMl, preco, quente e disponivel'
        );
    }

    const nova = await servico.criar(corpo);

    res.status(HttpStatus.created)
        .location(`/bebidas/${nova.id}`)
        .json(nova);
}

export async function substituir(
    req: RequisicaoComId,
    res: Response
): Promise<void> {
    const id = obterId(req);
    const corpo: unknown = req.body;

    if (!ehBebidaNova(corpo)) {
        throw new ErroHttp(
            HttpStatus.invalidEntity,
            'Campos obrigatórios: nome, tamanhoMl, preco, quente e disponivel'
        );
    }

    res.status(HttpStatus.ok).json(
        await servico.substituir(id, corpo)
    );
}

export async function atualizar(
    req: RequisicaoComId,
    res: Response
): Promise<void> {
    const id = obterId(req);
    const corpo: unknown = req.body;

    if (!ehBebidaParcial(corpo)) {
        throw new ErroHttp(
            HttpStatus.invalidEntity,
            'Campos com tipo inválido'
        );
    }

    res.status(HttpStatus.ok).json(
        await servico.atualizar(id, corpo)
    );
}

export async function remover(
    req: RequisicaoComId,
    res: Response
): Promise<void> {
    await servico.remover(obterId(req));

    res.status(HttpStatus.noContent).end();
}
