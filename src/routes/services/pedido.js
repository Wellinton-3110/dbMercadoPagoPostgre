import { Router } from "express";
import { PrismaClient } from "@prisma/client";

const route = Router();
const prisma = new PrismaClient();

route.post("/addPedido", async (req, res) => {
  try {
    const pedido = req.body;

    const attEstoque = await prisma.celulares.updateMany({
      where: {
        id: pedido.produto_id,
        estoque: {
          gte: pedido.quantidade, //não fica negativo
        },
      },
      data: {
        estoque: {
          decrement: pedido.quantidade,
        },
      },
    });

    if (attEstoque.count === 0) {
      return res.status(400).json({ error: "Estoque insuficiente" });
    }

    const addPedido = await prisma.pedido.create({
      data: {
        valor_produto: pedido.valor_produto,
        quantidade: pedido.quantidade,
        compra_id: pedido.compra_id,
        produto_id: pedido.produto_id,
      },
    });

    res.status(201).json(addPedido);
  } catch (error) {
    res.status(500).json({ error: "erro ao gerar pedido" });
  }
});

route.get("/teste", (req, res) => {
  res.send("rota funcionando");
});

export default route;
