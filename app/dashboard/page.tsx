"use client";

import { Bar } from "react-chartjs-2";
import { useEffect, useState } from "react";

export default function Dashboard() {

  const [data, setData] = useState<any>(null);

  useEffect(() => {
    fetch("/api/dashboard")
      .then(res => res.json())
      .then(setData);
  }, []);

  if (!data) return <p>Carregando...</p>;

  const chartData = {
    labels: ["Estoque Total", "Estoque Baixo"],
    datasets: [
      {
        label: "Medicamentos",
        data: [data.totalMedicamentos, data.estoqueBaixo]
      }
    ]
  };

  return (
    <div style={{ padding: 40 }}>

      <h1>Dashboard Gerencial</h1>

      <Bar data={chartData} />

      <h3>Medicamento mais vendido:</h3>
      <p>{data.medicamentoMaisSaiu}</p>

    </div>
  );
}