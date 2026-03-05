"use client";

import { useState } from "react";

export default function Estoque() {

  const [medicamentoId, setMedicamentoId] = useState(1);
  const [lote, setLote] = useState("");
  const [validade, setValidade] = useState("");
  const [quantidade, setQuantidade] = useState(0);

  async function cadastrar() {

    await fetch("/api/entrada", {
      method: "POST",
      body: JSON.stringify({
        medicamentoId,
        lote,
        validade,
        quantidade
      })
    });

    alert("Medicamento cadastrado no estoque");
  }

  return (
    <div style={{ padding: 40 }}>

      <h1>Entrada de Medicamentos</h1>

      <select onChange={e => setMedicamentoId(Number(e.target.value))}>
        <option value={1}>Dipirona</option>
        <option value={2}>Paracetamol</option>
      </select>

      <input
        placeholder="Lote"
        onChange={e => setLote(e.target.value)}
      />

      <input
        type="date"
        onChange={e => setValidade(e.target.value)}
      />

      <input
        type="number"
        placeholder="Quantidade"
        onChange={e => setQuantidade(Number(e.target.value))}
      />

      <button onClick={cadastrar}>
        Registrar entrada
      </button>

    </div>
  );
}