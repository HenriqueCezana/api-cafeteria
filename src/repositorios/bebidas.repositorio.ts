import { prisma } from '../config/banco';
import { Bebida as BebidaBanco } from '../generated/prisma/client';
import {
    Bebida,
    BebidaNova,
    BebidaParcial,
    FiltrosBebida,
    Pagina
} from '../tipos/bebida';

// Mapeia o registro do banco para o tipo da aplicação
function paraBebida(registro: BebidaBanco): Bebida {
    return {
        id: registro.id,
        nome: registro.nome,
        tamanhoMl: registro.tamanhoMl,
        preco: Number(registro.preco),
        quente: registro.quente,
        disponivel: registro.disponivel,
        descricao: registro.descricao ?? undefined,
        origem: registro.origem ?? undefined
    };
}

export async function listar(): Promise<Bebida[]> {
    const registros = await prisma.bebida.findMany({
        orderBy: { id: 'asc' }
    });

    return registros.map(paraBebida);
}

export async function buscar(id: number): Promise<Bebida | undefined> {
    const registro = await prisma.bebida.findUnique({
        where: { id }
    });

    return registro ? paraBebida(registro) : undefined;
}

export async function criar(dados: BebidaNova): Promise<Bebida> {
    const registro = await prisma.bebida.create({
        data: {
            nome: dados.nome,
            tamanhoMl: dados.tamanhoMl,
            preco: dados.preco,
            quente: dados.quente,
            disponivel: dados.disponivel,
            descricao: dados.descricao,
            origem: dados.origem
        }
    });

    return paraBebida(registro);
}

export async function substituir(
    id: number,
    dados: BebidaNova
): Promise<Bebida | undefined> {
    if (!(await buscar(id))) {
        return undefined;
    }

    const registro = await prisma.bebida.update({
        where: { id },
        data: {
            nome: dados.nome,
            tamanhoMl: dados.tamanhoMl,
            preco: dados.preco,
            quente: dados.quente,
            disponivel: dados.disponivel,
            descricao: dados.descricao ?? null,
            origem: dados.origem ?? null
        }
    });

    return paraBebida(registro);
}

export async function atualizar(
    id: number,
    dados: BebidaParcial
): Promise<Bebida | undefined> {
    if (!(await buscar(id))) {
        return undefined;
    }

    const registro = await prisma.bebida.update({
        where: { id },
        data: {
            nome: dados.nome,
            tamanhoMl: dados.tamanhoMl,
            preco: dados.preco,
            quente: dados.quente,
            disponivel: dados.disponivel,
            descricao: dados.descricao,
            origem: dados.origem
        }
    });

    return paraBebida(registro);
}

export async function remover(id: number): Promise<boolean> {
    const resultado = await prisma.bebida.deleteMany({
        where: { id }
    });

    return resultado.count > 0;
}

export async function pesquisar(
    filtros: FiltrosBebida
): Promise<Pagina<Bebida>> {
    const where = {
        nome: filtros.busca
            ? { contains: filtros.busca }
            : undefined,
        tamanhoMl: filtros.tamanhoMl,
        preco: {
            gte: filtros.precoMin,
            lte: filtros.precoMax
        },
        disponivel: filtros.disponivel
    };

    const [registros, total] = await Promise.all([
        prisma.bebida.findMany({
            where,
            orderBy: filtros.ordem
                ? { [filtros.ordem]: filtros.direcao }
                : { id: 'asc' },
            skip: (filtros.pagina - 1) * filtros.limite,
            take: filtros.limite
        }),
        prisma.bebida.count({ where })
    ]);

    return {
        dados: registros.map(paraBebida),
        total,
        pagina: filtros.pagina,
        limite: filtros.limite
    };
}

export async function buscarPorNome(
    nome: string
): Promise<Bebida | undefined> {
    const registro = await prisma.bebida.findFirst({
        where: { nome }
    });

    return registro ? paraBebida(registro) : undefined;
}

export async function listarDisponiveis(): Promise<Bebida[]> {
    const registros = await prisma.bebida.findMany({
        where: { disponivel: true },
        orderBy: { id: 'asc' }
    });

    return registros.map(paraBebida);
}
