import { useState, useEffect } from "react";
import { NavLink, useNavigate } from "react-router-dom";
import "./Sidebar.css";

export default function Sidebar() {
  const [showProfile, setShowProfile] = useState(false);
  const [user, setUser] = useState(null);
  const navigate = useNavigate();

  useEffect(() => {
    const userId = localStorage.getItem("userId");
    if (!userId) return;

    fetch(`http://localhost:8080/api/users/${userId}`)
      .then((res) => res.json())
      .then((data) => setUser(data))
      .catch(() => setUser(null));
  }, [showProfile]); // модаль ашылған сайын жаңартады

  const handleLogout = () => {
    localStorage.removeItem("userId");
    navigate("/login");
  };

  return (
    <>
      <aside className="sidebar">
        <h2 className="logo">🎓 LPT</h2>
        <nav>
          <NavLink to="/dashboard" end>📊 Басты бет</NavLink>
          <NavLink to="/courses">📘 Сабақтар</NavLink>
          <NavLink to="/grades">🧾 Бағалар</NavLink>
          <NavLink to="/homework">🏠 Үй тапсырмасы</NavLink>
          <button className="profile-btn" onClick={() => setShowProfile(true)}>
            👤 Профиль
          </button>
        </nav>
      </aside>

      {showProfile && (
        <div className="modal-overlay" onClick={() => setShowProfile(false)}>
          <div className="modal-card" onClick={(e) => e.stopPropagation()}>
            <button className="close-btn" onClick={() => setShowProfile(false)}>✖</button>
            <h3>👤 Пайдаланушы профилі</h3>

            {!user ? (
              <p>Жүктелуде немесе табылмады...</p>
            ) : (
              <>
                <p><strong>Аты-жөні:</strong> {user.fullName || "—"}</p>
                <p><strong>Email:</strong> {user.email || "—"}</p>
              </>
            )}

            <button className="logout-btn" onClick={handleLogout}>Аккаунттан шығу</button>
          </div>
        </div>
      )}
    </>
  );
}
