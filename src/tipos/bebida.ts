export interface Bebida {
    id: number;
    nome: string;
    tamanhoMl: number;
    preco: number;
    quente: boolean;
    disponivel: boolean;
    descricao?: string;
    origem?: string;
}

export type BebidaNova = Omit<Bebida, "id">;

export type BebidaParcial = Partial<Bebida>;

export type CampoOrdenacao = 'nome' | 'tamanhoMl' | 'preco';

export type Direcao = 'asc' | 'desc';

export interface FiltrosBebida {
    busca?: string;
    tamanhoMl?: number;
    precoMin?: number;
    precoMax?: number;
    disponivel?: boolean;
    ordem?: CampoOrdenacao;
    direcao: Direcao;
    pagina: number;
    limite: number;
}

export interface Pagina<T> {
    dados: T[];
    total: number;
    pagina: number;
    limite: number;
}
