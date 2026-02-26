"use client";

import { useEffect, useState } from "react";

export default function Receitas() {
  const [receitas, setReceitas] = useState<any[]>([]);
  const [paciente, setPaciente] = useState("");
  const [medicamentoId, setMedicamentoId] = useState(1);
  const [quantidade, setQuantidade] = useState(1);

  async function carregar() {
    const res = await fetch("/api/receitas");
    const data = await res.json();
    setReceitas(data);
  }

  async function criarReceita() {
    await fetch("/api/receitas", {
      method: "POST",
      body: JSON.stringify({ paciente, medicamentoId, quantidade })
    });

    carregar();
  }

  async function entregar(r: any) {
    const res = await fetch("/api/estoque", {
      method: "POST",
      body: JSON.stringify({
        medicamentoId: r.medicamentoId,
        quantidade: r.quantidade
      })
    });

    const data = await res.json();

    if (data.error) {
      alert(data.error);
      return;
    }

    alert("Entrega realizada!");
  }

  useEffect(() => {
    carregar();
  }, []);

  return (
    <div>
      <h1>Receitas</h1>

      <input placeholder="Paciente" onChange={e => setPaciente(e.target.value)} />

      <select onChange={e => setMedicamentoId(Number(e.target.value))}>
        <option value={1}>Dipirona</option>
        <option value={2}>Paracetamol</option>
        <option value={3}>Amoxicilina</option>
      </select>

      <input type="number" onChange={e => setQuantidade(Number(e.target.value))} />

      <button onClick={criarReceita}>Cadastrar Receita</button>

      <hr />

      {receitas.map(r => (
        <div key={r.id}>
          <p>{r.paciente}</p>
          <p>Medicamento: {r.medicamentoId}</p>
          <p>Qtd: {r.quantidade}</p>

          <button onClick={() => entregar(r)}>Entregar</button>
        </div>
      ))}
    </div>
  );
}