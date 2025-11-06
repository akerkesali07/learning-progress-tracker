import "./Header.css";
import { getUserProfile } from "../api/profileApi";
export default function Header() {
  return (
    <div className="header">
      <div className="header-title">
        <h1>Learning Progress Tracker</h1>
      </div>
      <div className="user-info">
        <span className="greeting">👋</span>
        <img
          className="avatar"
          src="https://cdn-icons-png.flaticon.com/512/3135/3135715.png"
          alt="user"
        />
      </div>
    </div>
  );
}
