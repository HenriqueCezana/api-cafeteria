import { prisma } from '../src/config/banco';

const bebidas = [
    { nome: 'Café Expresso', tamanhoMl: 200, preco: 5.00, quente: true, disponivel: true, descricao: 'Café expresso tradicional', origem: 'Nacional' },
    { nome: 'Cappuccino', tamanhoMl: 300, preco: 9.50, quente: true, disponivel: true, descricao: 'Café com leite vaporizado e espuma', origem: 'Nacional' },
    { nome: 'Café Americano', tamanhoMl: 300, preco: 7.00, quente: true, disponivel: true, descricao: 'Café expresso diluído em água', origem: 'Nacional' },
    { nome: 'Chocolate Quente', tamanhoMl: 300, preco: 10.00, quente: true, disponivel: true, descricao: 'Bebida cremosa de chocolate', origem: 'Nacional' },
    { nome: 'Chá Verde', tamanhoMl: 200, preco: 6.00, quente: true, disponivel: true, descricao: 'Chá verde tradicional', origem: 'Importada' },
    { nome: 'Suco de Laranja', tamanhoMl: 500, preco: 8.50, quente: false, disponivel: true, descricao: 'Suco natural de laranja', origem: 'Nacional' },
    { nome: 'Limonada', tamanhoMl: 300, preco: 7.00, quente: false, disponivel: true, descricao: 'Limonada natural', origem: 'Nacional' },
    { nome: 'Milk-shake de Morango', tamanhoMl: 500, preco: 14.00, quente: false, disponivel: true, descricao: 'Milk-shake cremoso de morango', origem: 'Nacional' },
    { nome: 'Água Mineral', tamanhoMl: 500, preco: 3.50, quente: false, disponivel: true, descricao: 'Água mineral sem gás', origem: null },
    { nome: 'Chá Gelado', tamanhoMl: 300, preco: 6.50, quente: false, disponivel: true, descricao: 'Chá gelado de limão', origem: 'Importada' },
];

async function semear(): Promise<void> {
    await prisma.bebida.deleteMany();
    await prisma.bebida.createMany({ data: bebidas });

    console.log(`${bebidas.length} bebidas cadastradas.`);
}

semear()
    .catch((erro) => {
        console.error(erro);
        process.exitCode = 1;
    })
    .finally(() => prisma.$disconnect());
