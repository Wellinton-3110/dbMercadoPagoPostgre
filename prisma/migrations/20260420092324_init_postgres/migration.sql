-- CreateTable
CREATE TABLE "pagador" (
    "id" SERIAL NOT NULL,
    "nome" VARCHAR(100) NOT NULL,
    "senha" VARCHAR(20) NOT NULL,
    "email" VARCHAR(255) NOT NULL DEFAULT 'não informado',
    "cpf" VARCHAR(11) NOT NULL DEFAULT '00000000000',
    "numero" VARCHAR(11),

    CONSTRAINT "pagador_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "compraPix" (
    "id" SERIAL NOT NULL,
    "valor_total" DECIMAL(10,2) NOT NULL,
    "data_pagamento" TIMESTAMP(0) DEFAULT CURRENT_TIMESTAMP,
    "pix_id" VARCHAR(255) DEFAULT 'pix realizado',
    "pagador_id" INTEGER NOT NULL,

    CONSTRAINT "compraPix_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "pedido" (
    "id" SERIAL NOT NULL,
    "valor_pedido" DECIMAL(10,2) NOT NULL,
    "quantidade" INTEGER NOT NULL,
    "compra_id" INTEGER NOT NULL,
    "produto_id" INTEGER NOT NULL,

    CONSTRAINT "pedido_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "celulares" (
    "id" SERIAL NOT NULL,
    "nome" VARCHAR(70) NOT NULL,
    "marca" VARCHAR(50) NOT NULL,
    "valor_item" DECIMAL(10,2) NOT NULL,
    "img" VARCHAR(70),
    "estoque" INTEGER NOT NULL,

    CONSTRAINT "celulares_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE UNIQUE INDEX "pagador_cpf_key" ON "pagador"("cpf");

-- CreateIndex
CREATE UNIQUE INDEX "pagador_numero_key" ON "pagador"("numero");

-- AddForeignKey
ALTER TABLE "compraPix" ADD CONSTRAINT "compraPix_pagador_id_fkey" FOREIGN KEY ("pagador_id") REFERENCES "pagador"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "pedido" ADD CONSTRAINT "pedido_compra_id_fkey" FOREIGN KEY ("compra_id") REFERENCES "compraPix"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "pedido" ADD CONSTRAINT "pedido_produto_id_fkey" FOREIGN KEY ("produto_id") REFERENCES "celulares"("id") ON DELETE RESTRICT ON UPDATE CASCADE;
