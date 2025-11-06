import { useState } from "react";
import axios from "axios";
import "./Auth.css";

export default function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();

    // 🔐 Admin логині
    if (email === "admin@admin.com" && password === "admin") {
      localStorage.setItem("role", "admin");
      alert("Admin ретінде кірдіңіз ✅");
      window.location.href = "/admin"; 
      return;
    }

    try {
      const response = await axios.post("http://localhost:8080/api/auth/login", {
        email,
        password,
      });

      if (response.data.userId) {
        // ✅ userId және role сақтау
        localStorage.setItem("userId", response.data.userId);
        localStorage.setItem("role", response.data.role || "student");

        alert("Кіру сәтті өтті!");
        // басты бетке бағыттау
        window.location.href = "/dashboard";
      } else {
        alert(response.data.message || "Қате email немесе пароль");
      }
    } catch (err) {
      console.error(err);
      alert("Сервермен байланыс жоқ.");
    }
  };

  return (
    <div className="auth-container">
      <form className="auth-form" onSubmit={handleSubmit}>
        <h2>Login</h2>
        <input
          type="email"
          placeholder="Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
        />
        <input
          type="password"
          placeholder="Пароль"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          required
        />
        <button type="submit">Кіру</button>
        <p>
          Аккаунтыңыз жоқ па? <a href="/register">Тіркелу</a>
        </p>
      </form>
    </div>
  );
}
