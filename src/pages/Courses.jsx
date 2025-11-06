import { useEffect, useState } from "react";
import axios from "axios";
import Sidebar from "../components/Sidebar";
import Header from "../components/Header";
import "./Courses.css";

export default function Courses() {
  const [courses, setCourses] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchCourses = async () => {
      try {
        const userId = localStorage.getItem("userId");
        const response = await axios.get(`http://localhost:8080/api/courses/user/${userId}`);
        setCourses(response.data);
      } catch (err) {
        console.error("Курстарды алу кезінде қате:", err);
      } finally {
        setLoading(false);
      }
    };

    fetchCourses();
  }, []);

  if (loading) return <div className="loading">Жүктелуде...</div>;

  if (courses.length === 0)
    return <div className="empty">Сабақтар табылмады 💤</div>;

  return (
    <div className="dashboard-container">
      <Sidebar />
      <div className="main-content">
        <Header />
        <div className="content-area">
          <h2 className="page-title">📚 Сабақтар</h2>
          <div className="table-container">
            <table className="grades-table">
              <thead>
                <tr>
                  <th>Пән</th>
                  <th>Мұғалім</th>
                </tr>
              </thead>
              <tbody>
                {courses.map((item, i) => (
                  <tr key={i}>
                    <td>{item.name}</td>
                    <td>{item.teacher}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
}
