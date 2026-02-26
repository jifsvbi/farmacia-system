import { db } from "@/lib/database";

export async function GET() {
  return Response.json(db.receitas);
}

export async function POST(req: Request) {
  const body = await req.json();

  const novaReceita = {
    id: Date.now(),
    paciente: body.paciente,
    medicamentoId: body.medicamentoId,
    quantidade: body.quantidade,
    status: "aberta"
  };

  db.receitas.push(novaReceita);

  return Response.json(novaReceita);
}