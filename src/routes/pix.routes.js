import { Router } from "express";
import dotenv from "dotenv";
dotenv.config();

const routes = Router();

routes.post("/create", async (req, res) => {
  try {
    const { amount, description } = req.body;

    const response = await fetch("https://api.mercadopago.com/v1/payments", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${process.env.MP_ACCESS_TOKEN}`,
        "Content-Type": "application/json",
        "X-Idempotency-Key": crypto.randomUUID(),
      },
      body: JSON.stringify({
        transaction_amount: Number(amount),
        description: description,
        payment_method_id: "pix",
        payer: {
          email: "test_user_123@test.com",
        },
      }),
    });

    const data = await response.json();
    console.log("Resposta Mercado Pago:", data);

    // 🔴 SE DER ERRO, DEVOLVE O ERRO REAL
    if (!response.ok) {
      return res.status(400).json(data);
    }

    const verifyPixStatus = async (qrCodeId) => {
      try {
        const response = await fetch(
          `https://api.mercadopago.com/v1/payments/${qrCodeId}`,
          {
            headers: {
              Authorization: `Bearer ${process.env.MP_ACCESS_TOKEN}`,
              "Content-Type": "application/json",
            },
          },
        );

        if (!response.ok) {
          throw new Error("Erro ao consultar status do Pix");
        }

        const data = await response.json();

        console.log("Status do Pix:", data.status);
        return data;
      } catch (err) {
        console.error("Erro ao verificar status do Pix:", err.message);
      }
    };
    const statusPix = await verifyPixStatus(data.id);

    // ✅ SUCESSO
    res.json({
      id: data.id,
      qr_code: data.point_of_interaction.transaction_data.qr_code,
      qr_code_base64: data.point_of_interaction.transaction_data.qr_code_base64,
      valorTotal: amount,
      statusPix: statusPix.status,
    });
  } catch (err) {
    console.error("Erro real:", err);
    res.status(500).json({ error: "Erro ao gerar Pix" });
  }
});

routes.put("/updateStatusPix", async (req, res) => {
  try {
    const data = req.body;
    const verifyPixStatus = async (qrCodeId) => {
      try {
        const response = await fetch(
          `https://api.mercadopago.com/v1/payments/${qrCodeId}`,
          {
            headers: {
              Authorization: `Bearer ${process.env.MP_ACCESS_TOKEN}`,
              "Content-Type": "application/json",
            },
          },
        );

        if (!response.ok) {
          throw new Error("Erro ao consultar status do Pix");
        }

        const data = await response.json();

        console.log("Status do Pix:", data.status);
        return data;
      } catch (err) {
        console.error("Erro ao verificar status do Pix:", err.message);
      }
    };
    const statusPix = await verifyPixStatus(data.id);

    res.json({
      status: statusPix.status,
    });
  } catch (error) {
    res.status(500).json({ error: "Erro ao verificar status do Pix" });
  }
});

// webhook
routes.post("/webhook", async (req, res) => {
  res.status(200).end();
  const data = req.body;

  try {
    const paymentID = req.body?.data?.id;
    if (!paymentID) return;

    const confirmPayment = await fetch(
      `https://api.mercadopago.com/v1/payments/${paymentID}`,
      {
        headers: {
          Authorization: `Bearer ${process.env.MP_ACCESS_TOKEN}`,
        },
      },
    );

    if (!confirmPayment.ok) return;

    const payment = await confirmPayment.json();
    console.log(data);

    console.log("status:", payment.status);
  } catch (err) {
    console.error(err);
  }
});

export default routes;
