import { db } from "@/lib/database";

export async function POST(req: Request) {

  const body = await req.json();

  const lote = {
    id: Date.now(),
    medicamentoId: body.medicamentoId,
    lote: body.lote,
    validade: body.validade,
    quantidade: body.quantidade
  };

  db.lotes.push(lote);

  return Response.json(lote);
}