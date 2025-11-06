import { useEffect, useState } from "react";
import Sidebar from "../components/Sidebar";
import Header from "../components/Header";
import { getUserProfile } from "../api/profileApi";
import "./Profile.css";

export default function Profile() {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const userId = localStorage.getItem("userId"); // 👈 логиннен кейін сақталған id

    if (!userId) {
      setError("Пайдаланушы жүйеге кірмеген");
      setLoading(false);
      return;
    }

    getUserProfile(userId)
      .then((data) => {
        if (!data || Object.keys(data).length === 0) {
          setError("Пайдаланушы табылмады");
        } else {
          setUser(data);
        }
      })
      .catch(() => setError("Сервер қателігі немесе байланыс жоқ"))
      .finally(() => setLoading(false));
  }, []);

  return (
    <div className="dashboard-container">
      <Sidebar />
      <div className="main-content">
        <Header />
        <div className="content-area">
         
          {loading ? (
            <p className="info-text">Жүктелуде...</p>
          ) : error ? (
            <p className="error-text">{error} 😔</p>
          ) : (
            <div className="profile-card">
              <p><strong>Аты-жөні:</strong> {user.fullName}</p>
              <p><strong>Email:</strong> {user.email}</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
