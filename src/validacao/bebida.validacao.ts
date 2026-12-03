import {CampoOrdenacao, BebidaNova, BebidaParcial} from '../tipos/bebida';

export function lerId(text: string): number | undefined {
    const id = Number(text);

    if (id <= 0 || !Number.isInteger(id)) {
        return undefined;
    }

    return id;
}

export function ehBebidaParcial(valor: unknown): valor is BebidaParcial {
    if (typeof valor !== 'object' || valor == null) {
        return false;
    }

    const candidato = valor as Record<string, unknown>;

    return (
        (typeof candidato.nome === 'string' || candidato.nome === undefined) &&
        (typeof candidato.tamanhoMl === 'number' || candidato.tamanhoMl === undefined) &&
        (typeof candidato.preco === 'number' || candidato.preco === undefined) &&
        (typeof candidato.quente === 'boolean' || candidato.quente === undefined) &&
        (typeof candidato.disponivel === 'boolean' || candidato.disponivel === undefined) &&
        (typeof candidato.descricao === 'string' || candidato.descricao === undefined) &&
        (typeof candidato.origem === 'string' || candidato.origem === undefined)
    );
}

export function ehBebidaNova(valor: unknown): valor is BebidaNova {
    if (typeof valor !== 'object' || valor == null) {
        return false;
    }

    const candidato = valor as Record<string, unknown>;

    return (
        typeof candidato.nome === 'string' &&
        typeof candidato.tamanhoMl === 'number' &&
        typeof candidato.preco === 'number' &&
        typeof candidato.quente === 'boolean' &&
        typeof candidato.disponivel === 'boolean' &&
        (typeof candidato.descricao === 'string' || candidato.descricao === undefined) &&
        (typeof candidato.origem === 'string' || candidato.origem === undefined)
    );
}

export function lerTexto(valor: unknown): string | undefined {
    return typeof valor === 'string' && valor.trim() !== ''
        ? valor.trim()
        : undefined;
}

export function lerNumero(valor: unknown): number | undefined {
    const texto = lerTexto(valor);
    return texto === undefined ? undefined : Number(texto);
}

export function lerInteiro(valor: unknown, padrao: number): number | undefined {
    const texto = lerTexto(valor);
    return texto === undefined ? padrao : lerId(texto);
}

const CAMPOS_ORDENACAO: string[] = [
    'nome',
    'tamanhoMl',
    'preco'
];

export function ehCampoOrdenacao(valor: string): valor is CampoOrdenacao {
    return CAMPOS_ORDENACAO.includes(valor);
}

export function ehBoolean(valor: unknown): boolean | undefined {
    if (valor === 'true' || valor === true) {
        return true;
    }

    if (valor === 'false' || valor === false) {
        return false;
    }

    return undefined;
}
