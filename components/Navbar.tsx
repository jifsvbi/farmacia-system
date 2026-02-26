"use client";

import { useRouter } from "next/navigation";

export default function Navbar() {
  const router = useRouter();

  return (
    <nav className="navbar">
      <h2>Farmácia Bem Estar</h2>

      <div>
        <button onClick={() => router.push("/")}>Home</button>
        <button onClick={() => router.push("/login")}>Login</button>
      </div>
    </nav>
  );
}