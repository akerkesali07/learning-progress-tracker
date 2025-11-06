import { useState } from "react";
import "./Auth.css";
import { registerUser } from "../api/authApi";

export default function Register() {
  const [form, setForm] = useState({
    fullName: "",
    email: "",
    password: "",
    confirmPassword: "",
  });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (form.password !== form.confirmPassword) {
      alert("Құпия сөздер сәйкес емес!");
      return;
    }
    const res = await registerUser(form);
    alert(res.message);
  };

  return (
    <div className="auth-container">
      <form className="auth-form" onSubmit={handleSubmit}>
        <h2>Тіркелу</h2>
        <input
          type="text"
          name="fullName"
          placeholder="Аты-жөні"
          onChange={handleChange}
          required
        />
        <input
          type="email"
          name="email"
          placeholder="Email"
          onChange={handleChange}
          required
        />
        <input
          type="password"
          name="password"
          placeholder="Құпия сөз"
          onChange={handleChange}
          required
        />
        <input
          type="password"
          name="confirmPassword"
          placeholder="Құпия сөзді растаңыз"
          onChange={handleChange}
          required
        />
        <button type="submit">Тіркелу</button>
        <p>
          Аккаунтыңыз бар ма? <a href="/login">Кіру</a>
        </p>
      </form>
    </div>
  );
}
