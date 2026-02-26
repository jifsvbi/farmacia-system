import { db } from "@/lib/database";

export async function POST(req: Request) {
  const { medicamentoId, quantidade } = await req.json();

  // Ordena por validade (mais próxima primeiro)
  const lotes = db.lotes
    .filter(l => l.medicamentoId === medicamentoId && l.quantidade > 0)
    .sort((a, b) => new Date(a.validade).getTime() - new Date(b.validade).getTime());

  let restante = quantidade;

  for (let lote of lotes) {
    if (restante <= 0) break;

    const retirada = Math.min(lote.quantidade, restante);
    lote.quantidade -= retirada;
    restante -= retirada;
  }

  if (restante > 0) {
    return Response.json({ error: "Estoque insuficiente" }, { status: 400 });
  }

  return Response.json({ message: "Entrega realizada com sucesso" });
}