-- CreateTable
CREATE TABLE `bebidas` (
    `id` INTEGER NOT NULL AUTO_INCREMENT,
    `nome` VARCHAR(100) NOT NULL,
    `tamanho_ml` INTEGER NOT NULL,
    `preco` DECIMAL(10, 2) NOT NULL,
    `quente` BOOLEAN NOT NULL DEFAULT false,
    `disponivel` BOOLEAN NOT NULL DEFAULT true,
    `descricao` VARCHAR(255) NULL,
    `criado_em` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
    `atualizado_em` DATETIME(3) NOT NULL,

    UNIQUE INDEX `bebidas_nome_key`(`nome`),
    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
