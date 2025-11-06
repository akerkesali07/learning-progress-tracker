import { useEffect, useState } from "react";
import axios from "axios";
import Header from "../components/Header";
import "./AdminPanel.css";

export default function AdminPanel() {
  const [users, setUsers] = useState([]);
  const [courses, setCourses] = useState([]);
  const [grades, setGrades] = useState([]);

  const [newCourse, setNewCourse] = useState({ name: "", teacher: "", userId: "" });
  const [newGrade, setNewGrade] = useState({
    courseName: "",
    task: "",
    score: "",
    date: "",
    userId: ""
  });

  useEffect(() => {
    axios.get("http://localhost:8080/api/admin/users").then(res => setUsers(res.data));
    axios.get("http://localhost:8080/api/admin/courses").then(res => setCourses(res.data));
    axios.get("http://localhost:8080/api/admin/grades").then(res => setGrades(res.data));
  }, []);

  const addCourse = async () => {
    if (!newCourse.name || !newCourse.teacher) {
      alert("Пән атауы мен мұғалім атын енгізіңіз!");
      return;
    }
    await axios.post("http://localhost:8080/api/admin/courses", newCourse);
    alert("Пән қосылды!");
    setNewCourse({ name: "", teacher: "", userId: "" });
  };

  const addGrade = async () => {
    if (!newGrade.courseName || !newGrade.score) {
      alert("Пән мен бағаны енгізіңіз!");
      return;
    }
    await axios.post("http://localhost:8080/api/admin/grades", newGrade);
    alert("Баға енгізілді!");
    setNewGrade({ courseName: "", task: "", score: "", date: "", userId: "" });
  };

  return (
    <div className="dashboard-container">
      <div className="main-content">
        <Header />
        <div className="content-area">
          <h2 className="page-title">🧑‍💼 Admin панель</h2>

          <div className="admin-grid">
            {/* 👨‍🎓 Пайдаланушылар */}
            <section className="admin-card">
              <h3>👨‍🎓 Пайдаланушылар</h3>
              <ul className="user-list">
                {users.map(u => (
                  <li key={u.id}>
                    <strong>{u.fullName}</strong> — {u.email}
                    <span className="user-id">ID: {u.id}</span>
                  </li>
                ))}
              </ul>
            </section>

            {/* 📘 Пән қосу */}
            <section className="admin-card">
              <h3>📘 Пән қосу</h3>
              <div className="form-group">
                <input
                  placeholder="Пән атауы"
                  value={newCourse.name}
                  onChange={e => setNewCourse({ ...newCourse, name: e.target.value })}
                />
                <input
                  placeholder="Мұғалім аты"
                  value={newCourse.teacher}
                  onChange={e => setNewCourse({ ...newCourse, teacher: e.target.value })}
                />
                <input
                  placeholder="User ID (студент)"
                  value={newCourse.userId}
                  onChange={e => setNewCourse({ ...newCourse, userId: e.target.value })}
                />
                <button onClick={addCourse}>Қосу</button>
              </div>
            </section>

            {/* 🧾 Баға енгізу */}
            <section className="admin-card">
              <h3>🧾 Баға енгізу</h3>
              <div className="form-group">
                <select
                  value={newGrade.courseName}
                  onChange={e => setNewGrade({ ...newGrade, courseName: e.target.value })}
                >
                  <option value="">Пән таңдаңыз</option>
                  {courses.map(course => (
                    <option key={course.id} value={course.name}>
                      {course.name} ({course.teacher})
                    </option>
                  ))}
                </select>

                <input
                  placeholder="Тапсырма атауы"
                  value={newGrade.task}
                  onChange={e => setNewGrade({ ...newGrade, task: e.target.value })}
                />
                <input
                  placeholder="Баға (мысалы: 95)"
                  type="number"
                  value={newGrade.score}
                  onChange={e => setNewGrade({ ...newGrade, score: e.target.value })}
                />
                <input
                  type="date"
                  value={newGrade.date}
                  onChange={e => setNewGrade({ ...newGrade, date: e.target.value })}
                />
                <input
                  placeholder="User ID (студент)"
                  value={newGrade.userId}
                  onChange={e => setNewGrade({ ...newGrade, userId: e.target.value })}
                />
                <button onClick={addGrade}>Баға қосу</button>
              </div>
            </section>
          </div>
        </div>
      </div>
    </div>
  );
}
