import { useState, useEffect } from "react";
import { auth } from "../firebase/config";
import { onAuthStateChanged, signOut } from "firebase/auth";

export default function Navbar() {
  const [user, setUser] = useState(null);
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  // STATUS
  const getStatusKlinik = () => {
    const now = new Date();
    const waktu = now.getHours() * 60 + now.getMinutes();

    if (waktu >= 360 && waktu <= 420) return "🟢 Buka • sampai 07:00";
    if (waktu >= 900 && waktu <= 1260) return "🟢 Buka • sampai 21:00";
    if (waktu < 360) return "🔴 Tutup • buka 06:00";
    if (waktu > 420 && waktu < 900) return "🔴 Tutup • buka 15:00";

    return "🔴 Tutup";
  };

  const [status, setStatus] = useState("");

  useEffect(() => {
    const unsub = onAuthStateChanged(auth, (u) => setUser(u));
    return () => unsub();
  }, []);

  useEffect(() => {
    setStatus(getStatusKlinik());
  }, []);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // 🔥 SCROLL HALUS (INI KUNCI)
  const goTo = (id) => {
    setOpen(false);

    const el = document.getElementById(id);
    if (!el) return;

    el.scrollIntoView({
      behavior: "smooth"
    });
  };

  const logout = async () => {
    await signOut(auth);
    window.location.href = "/";
  };

  return (
    <div style={{ ...navWrap, ...(scrolled && navScrolled) }}>
      <div style={navInner}>

        {/* LOGO */}
        <div style={logoWrap} onClick={() => goTo("home")}>
          <img src="/logo.png" style={logo} />
          <div>
            <div style={brand}>Klinik Prima Medika</div>
            <div style={{ fontSize: "12px", color: "#111" }}>
              {status}
            </div>
          </div>
        </div>

        {/* MENU DESKTOP */}
        <div className="menu-desktop" style={menu}>
          <button onClick={() => goTo("home")}>Home</button>
          <button onClick={() => goTo("layanan")}>Layanan</button>
          <button onClick={() => goTo("pengumuman")}>Informasi</button>
          <button onClick={() => goTo("profil")}>Profil</button>
          <button onClick={() => goTo("kontak")}>Kontak</button>

          {user ? (
            <>
              <a href="/dashboard" style={btnPrimary}>Dashboard</a>
              <button onClick={logout} style={btnLogout}>Logout</button>
            </>
          ) : (
            <a href="/login" style={btnPrimary}>Login</a>
          )}
        </div>

        {/* 🔥 HAMBURGER ANIMASI */}
        <div
          className={`hamburger ${open ? "active" : ""}`}
          onClick={() => setOpen(!open)}
        >
          <span></span>
          <span></span>
          <span></span>
        </div>

      </div>

      {/* MOBILE MENU */}
      {open && (
  <div style={mobileMenu}>
    
    <a href="/" className="mobile-btn">Home</a>
    <a href="/#layanan" className="mobile-btn">Layanan</a>
    <a href="/#pengumuman" className="mobile-btn">Informasi</a>
    <a href="/#profil" className="mobile-btn">Profil</a>
    <a href="/#kontak" className="mobile-btn">Kontak</a>

    {/* 🔥 TAMBAHAN LOGIN */}
    {user ? (
      <>
        <a href="/dashboard" style={btnPrimary}>Dashboard</a>
        <button onClick={logout} style={btnLogout}>Logout</button>
      </>
    ) : (
      <a href="/login" style={btnPrimary}>Login Admin</a>
    )}

  </div>
)}

      <style>{`
      .menu-desktop {
  display: flex;
}

/* MOBILE */
@media(max-width:768px){
  .menu-desktop {
    display: none !important;
  }

  .hamburger {
    display: flex !important;
  }
}
        .menu-desktop button {
          background:none;
          border:none;
          cursor:pointer;
          color:#111;
        }

        /* 🔥 HAMBURGER STYLE */
        .hamburger {
          display:none;
          flex-direction:column;
          gap:5px;
          cursor:pointer;
        }

        .hamburger span {
          width:25px;
          height:3px;
          background:#111;
          transition:0.3s;
        }

        .hamburger.active span:nth-child(1){
          transform: rotate(45deg) translate(5px,5px);
        }

        .hamburger.active span:nth-child(2){
          opacity:0;
        }

        .hamburger.active span:nth-child(3){
          transform: rotate(-45deg) translate(5px,-5px);
        }

        @media(max-width:768px){
          .menu-desktop{display:none;}
          .hamburger{display:flex;}
        }
.mobile-btn {
  background: #e9f7f3;
  border: none;
  padding: 12px 14px;
  border-radius: 10px;
  font-size: 14px;
  font-weight: 500;
  color: #0f5132;
  cursor: pointer;
  transition: 0.25s;
}

/* hover lebih smooth */
.mobile-btn:hover {
  background: #20c997;
  color: white;
  box-shadow: 0 5px 15px rgba(32,201,151,0.3);
}
      `}</style>
    </div>
  );
}

/* STYLE (TIDAK DIUBAH) */
const navWrap = {
  position: "fixed",
  top: 0,
  width: "100%",
  zIndex: 999
};

const navScrolled = {
  backdropFilter: "blur(10px)",
  background: "rgba(255,255,255,0.9)"
};

const navInner = {
  maxWidth: "1200px",
  margin: "auto",
  display: "flex",
  justifyContent: "space-between",
  alignItems: "center",
  padding: "10px 20px",
  flexWrap: "wrap"
};

const logoWrap = {
  display: "flex",
  alignItems: "center",
  gap: "10px",
  cursor: "pointer"
};

const logo = { width: "40px" };

const brand = {
  fontWeight: "800",
  fontSize: "15px",
  color: "#000",
  letterSpacing: "0.5px",
  textShadow: "0 1px 2px rgba(0,0,0,0.15)"
};

const menu = {
  display: "flex",
  gap: "15px",
  alignItems: "center"
};

const mobileMenu = {
  position: "absolute",
  top: "70px",
  left: "50%",
  transform: "translateX(-50%)",
  width: "92%",
  background: "rgba(255,255,255,0.95)",
  backdropFilter: "blur(12px)",
  padding: "15px",
  display: "flex",
  flexDirection: "column",
  gap: "10px",
  borderRadius: "15px",
  boxShadow: "0 15px 30px rgba(0,0,0,0.15)",
  animation: "fadeDown 0.3s ease"
};

const btnPrimary = {
  background: "#20c997",
  padding: "6px 12px",
  color: "white",
  borderRadius: "6px",
  textDecoration: "none"
};

const btnLogout = {
  background: "red",
  color: "white",
  border: "none",
  padding: "6px 10px",
  borderRadius: "6px"
};