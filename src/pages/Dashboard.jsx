import { useEffect, useState } from "react";
import axios from "axios";
import Sidebar from "../components/Sidebar";
import Header from "../components/Header";
import "./Dashboard.css";

export default function Dashboard() {
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const userId = localStorage.getItem("userId");
    if (!userId) {
      setLoading(false);
      return;
    }

    axios
      .get(`http://localhost:8080/api/dashboard/${userId}`)
      .then(res => setStats(res.data))
      .catch(err => {
        console.error("Dashboard data fetch error:", err);
        setStats(null);
      })
      .finally(() => setLoading(false));
  }, []);

  if (loading) return <p style={{ padding: "2rem" }}>Жүктелуде...</p>;

  if (!stats) return <p style={{ padding: "2rem" }}>Деректер табылмады 😔</p>;

  const overallAverage =
    stats?.overallAverage !== undefined ? stats.overallAverage.toFixed(1) : "—";

  return (
    <div className="dashboard-container">
      <Sidebar />
      <div className="main-content">
        <Header />
        <div className="content-area">
          <h2 className="page-title">📊 Басты бет</h2>

          <div className="stats-grid">
            <div className="stat-card blue">
              <h3>Сабақтар</h3>
              <p>{stats?.courseCount ?? 0} пән</p>
            </div>
            <div className="stat-card green">
              <h3>Орташа баға</h3>
              <p>{overallAverage}%</p>
            </div>
          </div>

          <div className="summary">
            <h3>📚 Пәндер бойынша орташа баға</h3>
            {stats?.subjectAverages &&
            Object.keys(stats.subjectAverages).length > 0 ? (
              <ul>
                {Object.entries(stats.subjectAverages).map(([subject, avg]) => (
                  <li key={subject}>
                    {subject}: <strong>{avg !== undefined ? avg.toFixed(1) : "—"}%</strong>
                  </li>
                ))}
              </ul>
            ) : (
              <p>Бағалар әлі енгізілмеген</p>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
