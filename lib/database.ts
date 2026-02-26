export const db = {
    usuarios: [
      { id: 1, email: "gerente@farmacia.com", senha: "123", perfil: "gerente" },
      { id: 2, email: "farmaceutico@farmacia.com", senha: "123", perfil: "farmaceutico" }
    ],
  
    medicamentos: [
      { id: 1, nome: "Dipirona" },
      { id: 2, nome: "Paracetamol" },
      { id: 3, nome: "Amoxicilina" }
    ],
  
    lotes: [
      { id: 1, medicamentoId: 1, validade: "2026-03-01", quantidade: 50 },
      { id: 2, medicamentoId: 1, validade: "2026-01-01", quantidade: 30 },
      { id: 3, medicamentoId: 2, validade: "2026-02-01", quantidade: 40 }
    ],
  
    receitas: []
  };