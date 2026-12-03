import { ErroNegocio } from '../erros/erro-negocio';
import * as repositorio from '../repositorios/bebidas.repositorio';
import {
    FiltrosBebida,
    Pagina,
    Bebida,
    BebidaNova,
    BebidaParcial,
} from '../tipos/bebida';

// ---------- Regras auxiliares (não exportadas) ----------

function garantirEncontrado(bebida: Bebida | undefined): Bebida {
    if (!bebida) {
        throw new ErroNegocio('nao-encontrado', 'Bebida não encontrada');
    }

    return bebida;
}

function validarPreco(preco: number | undefined): void {
    if (preco !== undefined && preco <= 0) {
        throw new ErroNegocio(
            'regra-violada',
            'O preço deve ser maior que zero'
        );
    }
}

function validarTamanho(tamanhoMl: number | undefined): void {
    if (
        tamanhoMl !== undefined &&
        ![200, 300, 500].includes(tamanhoMl)
    ) {
        throw new ErroNegocio(
            'regra-violada',
            'O tamanho deve ser 200, 300 ou 500 ml'
        );
    }
}

async function garantirNomeDisponivel(
    nome: string | undefined,
    idAtual?: number
): Promise<void> {
    if (nome === undefined) {
        return;
    }

    const existente = await repositorio.buscarPorNome(nome);

    if (existente && existente.id !== idAtual) {
        throw new ErroNegocio(
            'conflito',
            `Já existe uma bebida com o nome "${nome}"`
        );
    }
}

// ---------- Operações ----------

export function pesquisar(
    filtros: FiltrosBebida
): Promise<Pagina<Bebida>> {
    return repositorio.pesquisar(filtros);
}

export async function buscar(id: number): Promise<Bebida> {
    return garantirEncontrado(await repositorio.buscar(id));
}

export async function criar(dados: BebidaNova): Promise<Bebida> {
    validarPreco(dados.preco);
    validarTamanho(dados.tamanhoMl);
    await garantirNomeDisponivel(dados.nome);

    return repositorio.criar(dados);
}

export async function substituir(
    id: number,
    dados: BebidaNova
): Promise<Bebida> {
    await buscar(id);
    validarPreco(dados.preco);
    validarTamanho(dados.tamanhoMl);
    await garantirNomeDisponivel(dados.nome, id);

    return garantirEncontrado(
        await repositorio.substituir(id, dados)
    );
}

export async function atualizar(
    id: number,
    dados: BebidaParcial
): Promise<Bebida> {
    await buscar(id);
    validarPreco(dados.preco);
    validarTamanho(dados.tamanhoMl);
    await garantirNomeDisponivel(dados.nome, id);

    return garantirEncontrado(
        await repositorio.atualizar(id, dados)
    );
}

export async function remover(id: number): Promise<void> {
    const bebida = await buscar(id);

    if (bebida.disponivel) {
        throw new ErroNegocio(
            'conflito',
            'Bebida disponível não pode ser removida. Marque-a como indisponível antes.'
        );
    }

    await repositorio.remover(id);
}


export function listarDisponiveis(): Promise<Bebida[]> {
    return repositorio.listarDisponiveis();
}