import { db } from "@/lib/database";

export async function GET() {
  return Response.json(db.ubs);
}

export async function POST(req: Request) {
  const body = await req.json();

  const ubs = {
    id: Date.now(),
    nome: body.nome,
    endereco: body.endereco
  };

  db.ubs.push(ubs);

  return Response.json(ubs);
}