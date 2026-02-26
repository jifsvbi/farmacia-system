"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

export default function Login() {
  const [email, setEmail] = useState("");
  const [senha, setSenha] = useState("");
  const router = useRouter();

  async function handleLogin() {
    const res = await fetch("/api/auth", {
      method: "POST",
      body: JSON.stringify({ email, senha })
    });

    const data = await res.json();

    if (data.error) {
      alert("Erro no login");
      return;
    }

    localStorage.setItem("user", JSON.stringify(data));

    router.push("/dashboard");
  }

  return (
    <div className="login">
      <h2>Login</h2>

      <input placeholder="Email" onChange={e => setEmail(e.target.value)} />
      <input type="password" placeholder="Senha" onChange={e => setSenha(e.target.value)} />

      <button onClick={handleLogin}>Entrar</button>
    </div>
  );
}