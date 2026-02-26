"use client";

import { useEffect, useState } from "react";

export default function Dashboard() {
  const [data, setData] = useState<any>(null);

  useEffect(() => {
    fetch("/api/dashboard")
      .then(res => res.json())
      .then(setData);
  }, []);

  if (!data) return <p>Carregando...</p>;

  return (
    <div>
      <h1>Dashboard do Gerente</h1>

      <p>Medicamento mais vendido: {data.medicamentoMaisSaiu}</p>
      <p>Médico destaque: {data.medicoTop}</p>
      <p>Funcionário destaque: {data.funcionarioTop}</p>
      <p>UBS destaque: {data.ubsTop}</p>
    </div>
  );
}