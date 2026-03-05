import { db } from "@/lib/database";

export async function GET() {

  const medicamentosSaida: any = {};

  db.receitas.forEach(r => {
    medicamentosSaida[r.medicamentoId] =
      (medicamentosSaida[r.medicamentoId] || 0) + r.quantidade;
  });

  const maisSaiu = Object.entries(medicamentosSaida)
    .sort((a: any, b: any) => b[1] - a[1])[0];

  const medicamento = db.medicamentos.find(m => m.id === Number(maisSaiu?.[0]));

  const estoqueBaixo = db.lotes.filter(l => l.quantidade < 10).length;

  const totalMedicamentos = db.lotes.reduce(
    (total, lote) => total + lote.quantidade,
    0
  );

  return Response.json({
    medicamentoMaisSaiu: medicamento?.nome || "Nenhum",
    estoqueBaixo,
    totalMedicamentos
  });
}