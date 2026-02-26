import Navbar from "@/components/Navbar";

export default function Home() {
  return (
    <div>
      <Navbar />

      <section className="hero">
        <h1>Sua Saúde em Primeiro Lugar</h1>
        <p>Entrega rápida e segura</p>
      </section>

      <section className="cards">
        <div className="card">Ofertas do Dia</div>
        <div className="card">Retire na Loja</div>
        <div className="card">Atendimento Online</div>
      </section>

      <section className="produtos">
        <h2>Mais Vendidos</h2>
        <div className="grid">
          <div className="produto">Dipirona</div>
          <div className="produto">Paracetamol</div>
          <div className="produto">Amoxicilina</div>
        </div>
      </section>
    </div>
  );
}