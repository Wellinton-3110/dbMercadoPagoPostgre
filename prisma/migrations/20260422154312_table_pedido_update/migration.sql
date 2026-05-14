/*
  Warnings:

  - You are about to drop the column `valor_pedido` on the `pedido` table. All the data in the column will be lost.
  - Added the required column `valor_produto` to the `pedido` table without a default value. This is not possible if the table is not empty.

*/
-- AlterTable
ALTER TABLE "pedido" DROP COLUMN "valor_pedido",
ADD COLUMN     "valor_produto" DECIMAL(10,2) NOT NULL;
