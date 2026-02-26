import { db } from "@/lib/database";

export async function POST(req: Request) {
  const { email, senha } = await req.json();

  const user = db.usuarios.find(
    u => u.email === email && u.senha === senha
  );

  if (!user) {
    return Response.json({ error: "Usuário inválido" }, { status: 401 });
  }

  return Response.json({
    id: user.id,
    email: user.email,
    perfil: user.perfil
  });
}