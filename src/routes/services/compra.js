import { Router } from "express";
import { PrismaClient } from "@prisma/client";

const route = Router();
const prisma = new PrismaClient();

route.post("/addCompra/:id", async (req, res) => {
  try {
    const compra = req.body;
    const pagadorId = Number(req.params.id);
    const addCompra = await prisma.compraPix.create({
      data: {
        pagador_id: pagadorId,
        valor_total: Number(compra.valor_total),
        pix_id: String(compra.pix_id),
      },
    });

    res.status(201).json(addCompra);
  } catch (error) {
    res.status(500).json({ error: "erro ao gerar compra" });
  }
});

export default route;
