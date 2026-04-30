import { Link, useLocation, useNavigate } from "react-router-dom";
import { signOut } from "firebase/auth";
import { auth } from "../firebase/config";

export default function Sidebar() {
  const location = useLocation();
  const navigate = useNavigate();

  const isActive = (path) => {
    return location.pathname.startsWith(path);
  };

  const handleLogout = async () => {
    await signOut(auth);
    navigate("/login");
  };

  return (
    <div style={sidebar}>

      {/* LOGO */}
      <div style={logoWrap}>
        <img src="/logo.png" style={logoImg} />
        <h2 style={logo}>Prima Medika</h2>
      </div>

      {/* MENU */}
      <div style={menu}>

        <Link to="/" className="menuItem homeBtn">
          Beranda
        </Link>

        <Link to="/dashboard" className={`menuItem ${isActive("/dashboard") && "active"}`}>
          Dashboard
        </Link>

        <Link to="/pasien" className={`menuItem ${isActive("/pasien") && "active"}`}>
          Data Pasien
        </Link>

        <Link to="/layanan-admin" className={`menuItem ${isActive("/layanan-admin") && "active"}`}>
          Layanan
        </Link>

        <Link to="/rawat" className={`menuItem ${isActive("/rawat") && "active"}`}>
          Rawat Jalan
        </Link>

        <Link to="/slider" className={`menuItem ${isActive("/slider") && "active"}`}>
          Slider Pengumuman
        </Link>

      </div>

      {/* LOGOUT */}
      <button onClick={handleLogout} className="logoutBtn">
        Logout
      </button>

      {/* 🔥 STYLE */}
      <style>{`

        .menuItem {
          padding: 11px 14px;
          border-radius: 10px;
          text-decoration: none;
          color: #495057;
          font-size: 14px;
          position: relative;
          transition: 0.25s;
        }

        /* 🔥 HOVER */
        .menuItem:hover {
          background: #f1f7ff;
          transform: translateX(5px);
        }

        /* 🔥 ACTIVE */
        .menuItem.active {
          background: #e7f1ff;
          color: #0d6efd;
          font-weight: 600;
        }

        /* 🔥 GARIS ACTIVE */
        .menuItem.active::before {
          content: "";
          position: absolute;
          left: 0;
          top: 20%;
          width: 4px;
          height: 60%;
          background: #0d6efd;
          border-radius: 10px;
        }

        /* 🔥 HOME BUTTON */
        .homeBtn {
          background: linear-gradient(135deg,#0d6efd,#20c997);
          color: white;
          text-align: center;
          font-weight: 500;
          margin-bottom: 10px;
        }

        .homeBtn:hover {
          transform: scale(1.03);
        }

        /* 🔥 LOGOUT */
        .logoutBtn {
          margin-top: 20px;
          padding: 10px;
          border: none;
          border-radius: 10px;
          background: #fff0f0;
          color: #dc3545;
          cursor: pointer;
          transition: 0.2s;
        }

        .logoutBtn:hover {
          background: #ffe5e5;
          transform: translateY(-2px);
        }

      `}</style>

    </div>
  );
}


/* ===== STYLE ===== */

const sidebar = {
  width: "240px",
  minHeight: "100vh",
  background: "linear-gradient(180deg,#ffffff,#f7fbff)", // 🔥 subtle gradient
  padding: "25px 20px",
  borderRight: "1px solid #eef2f7",
  display: "flex",
  flexDirection: "column",
  justifyContent: "space-between",
  position: "sticky",
  top: 0
};

const logoWrap = {
  display: "flex",
  alignItems: "center",
  gap: "10px",
  marginBottom: "30px"
};

const logoImg = {
  width: "40px",
  borderRadius: "8px",
  padding: "5px",
  background: "#fff",
  boxShadow: "0 3px 8px rgba(0,0,0,0.08)"
};

const logo = {
  color: "#0d6efd",
  fontWeight: "700",
  fontSize: "18px",
  margin: 0
};

const menu = {
  display: "flex",
  flexDirection: "column",
  gap: "6px"
};