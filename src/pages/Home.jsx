import { useEffect } from "react";
import Navbar from "../components/Navbar";
import Profil from "./Profil";
import Layanan from "./Layanan";
import Kontak from "./Kontak";
import Pengumuman from "./Pengumuman";
import SliderPengumuman from "../components/SliderPengumuman";

export default function Home() {

  // 🔥 SCROLL FIX
  useEffect(() => {
    const scrollToHash = () => {
      const hash = window.location.hash.replace("#", "");
      if (!hash) return;
  
      const el = document.getElementById(hash);
      if (el) {
        const y =
          el.getBoundingClientRect().top +
          window.pageYOffset -
          90;
  
        window.scrollTo({
          top: y,
          behavior: "smooth"
        });
      }
    };
  
    scrollToHash();
  
    // ❌ JANGAN pakai hashchange lagi (biar ga tabrakan)
  }, []);
  return (
    <div style={{ fontFamily: "sans-serif" }}>

      <Navbar />

      {/* 🔥 HERO BARU */}
      <section id="home" style={heroStyle}>

        <div style={container}>

          {/* LEFT */}
          <div style={left} className="fadeUp">

{/* 🔥 GARIS + TEXT */}
<div style={smallWrap}>
  <div style={line}></div>
  <p style={smallText}>
    Selamat Datang di Klinik Prima Medika
  </p>
</div>

<h1 style={bigTitle}>
  Layanan kesehatan terbaik <br /> 
  untuk Anda <br /> 
  dan keluarga
</h1>

</div>

          {/* RIGHT */}
          <div style={right} className="fadeRight">

            <div style={imageBox}>
              <img
                src="/logo.png"
                alt="logo"
                style={logo}
              />
            </div>

          </div>

        </div>

        {/* 🔥 BACKGROUND SHAPE */}
        <div style={shape1}></div>
        <div style={shape2}></div>

        <style>{`
          .fadeUp {
            animation: fadeUp 1s ease;
          }

          .fadeRight {
            animation: fadeRight 1s ease;
          }

          @keyframes fadeUp {
            from {
              opacity: 0;
              transform: translateY(40px);
            }
            to {
              opacity: 1;
              transform: translateY(0);
            }
          }

          @keyframes fadeRight {
            from {
              opacity: 0;
              transform: translateX(40px);
            }
            to {
              opacity: 1;
              transform: translateX(0);
            }
          }

          /* 🔥 FLOATING LOGO */
          @keyframes float {
            0% { transform: translateY(0px); }
            50% { transform: translateY(-12px); }
            100% { transform: translateY(0px); }
          }

          .wa-float:hover {
            transform: scale(1.1);
          }

          @media(max-width:768px){
            .container {
              grid-template-columns:1fr !important;
              text-align:center;
            }
          }
        `}</style>

      </section>

      <section id="layanan">
  <Layanan />
</section>

{/* 🔥 SECTION TRANSISI + PENGUMUMAN */}
<section id="pengumuman" style={infoSection}>
  
  <div style={infoHeader}>
    <h2 style={infoTitle}>Informasi & Pengumuman</h2>
    <p style={infoSub}>
      Dapatkan informasi terbaru seputar layanan dan kegiatan Klinik Prima Medika
    </p>
  </div>

  {/* 🔥 SLIDER LANGSUNG DI SINI */}
  <SliderPengumuman/>

{/* 🔥 TRANSISI HALUS */}
<div style={fadeToProfile}></div>

</section>


      <section id="profil">
        <Profil />
      </section>

      <section id="kontak">
        <Kontak />
      </section>

      {/* 🔥 WHATSAPP */}
      <a
        href="https://wa.me/6285177925473"
        target="_blank"
        rel="noopener noreferrer"
        className="wa-float"
        style={waButton}
      >
        💬
      </a>

    </div>
  );
}

/* ===== HERO STYLE ===== */

const heroStyle = {
  width: "100%",
  minHeight: "85vh",
  background: "#0f6b6b", // 🔥 TEAL
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
  position: "relative",
  overflow: "hidden"
};

const container = {
  maxWidth: "1200px",
  width: "100%",
  display: "grid",
  gridTemplateColumns: "1fr 1fr",
  gap: "30px",
  alignItems: "center",
  padding: "20px"
};

const bigTitle = {
  fontSize: "48px",
  fontWeight: "800",
  lineHeight: "1.1"
};



const right = {
  display: "flex",
  justifyContent: "center"
};

const imageBox = {
  background: "white",
  padding: "25px",
  borderRadius: "20px",
  boxShadow: "0 10px 30px rgba(0,0,0,0.2)"
};

const logo = {
  width: "220px",
  maxWidth: "100%",
  animation: "float 4s ease-in-out infinite"
};
/* SHAPE */
const shape1 = {
  position: "absolute",
  width: "300px",
  height: "300px",
  background: "rgba(255,255,255,0.08)",
  borderRadius: "50%",
  top: "-80px",
  left: "-80px",
  filter: "blur(60px)"
};

const shape2 = {
  position: "absolute",
  width: "300px",
  height: "300px",
  background: "rgba(255,255,255,0.05)",
  borderRadius: "50%",
  bottom: "-80px",
  right: "-80px",
  filter: "blur(60px)"
};

/* WA */
const waButton = {
  position: "fixed",
  bottom: "25px",
  right: "25px",
  width: "60px",
  height: "60px",
  background: "#25D366",
  color: "white",
  borderRadius: "50%",
  display: "flex",
  justifyContent: "center",
  alignItems: "center",
  fontSize: "28px",
  textDecoration: "none",
  boxShadow: "0 8px 20px rgba(0,0,0,0.2)",
  zIndex: 999,
  transition: "0.3s"
};
const left = {
  color: "white",
  textAlign: "left" // 🔥 biar rata kiri
};

const smallWrap = {
  display: "flex",
  alignItems: "center",
  gap: "10px",
  marginBottom: "10px"
};

const line = {
  width: "40px",
  height: "2px",
  background: "white",
  opacity: 0.7
};

const smallText = {
  opacity: 0.8,
  margin: 0
};
const infoSection = {
  padding: "70px 20px",
  background: "linear-gradient(180deg, #ffffff, #eef6ff)", // 🔥 nyambung dari layanan
  marginTop: "-40px", // 🔥 naik sedikit overlap
  borderTopLeftRadius: "40px",
  borderTopRightRadius: "40px"
};

const infoHeader = {
  textAlign: "center",
  marginBottom: "20px"
};

const infoTitle = {
  color: "#0f6b6b",
  fontSize: "30px",
  marginBottom: "10px"
};

const infoSub = {
  color: "#666",
  maxWidth: "500px",
  margin: "auto"
};
const fadeToProfile = {
  height: "120px",
  background: "linear-gradient(180deg, rgba(238,246,255,0), #eef6ff)"
};