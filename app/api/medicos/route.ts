import { db } from "@/lib/database";

export async function GET() {
  return Response.json(db.medicos);
}

export async function POST(req: Request) {
  const body = await req.json();

  const medico = {
    id: Date.now(),
    nome: body.nome,
    crm: body.crm,
    ubsId: body.ubsId
  };

  db.medicos.push(medico);

  return Response.json(medico);
}