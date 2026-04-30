import { useEffect, useRef } from "react";

export default function Profil() {

  const ref = useRef([]);

  // 🔥 ANIMASI SCROLL (REPEATABLE)
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            entry.target.classList.add("show");
          } else {
            entry.target.classList.remove("show");
          }
        });
      },
      { threshold: 0.2 }
    );

    ref.current.forEach(el => el && observer.observe(el));

    return () => observer.disconnect();
  }, []);

  return (
    <section id="profil" style={sectionStyle}>

      {/* 🔥 BACKGROUND ANIMASI */}
      <div style={bgCircle1}></div>
      <div style={bgCircle2}></div>
      <div style={bgCircle3}></div>
      {/* 🔥 PENYAMBUNG */}
      <div style={bgGlow}></div>

      {/* HEADER */}
      <div 
        ref={el => ref.current[0] = el} 
        className="fadeSection"
        style={header}
      >
        <h2 style={title} className="shimmer">
          Tentang Klinik Kami
        </h2>

        <p style={subtitle}>
          Klinik Prima Medika berkomitmen memberikan pelayanan kesehatan terbaik, cepat, dan terpercaya.
        </p>
      </div>

      {/* CONTENT */}
      <div style={container}>

        {/* KIRI */}
        <div 
          ref={el => ref.current[1] = el} 
          className="fadeSection"
          style={left}
        >
          <h3 style={{color:"#0d6efd"}}>Visi</h3>
          <p>
            Menjadi klinik terpercaya dengan pelayanan kesehatan yang profesional dan berkualitas.
          </p>

          <h3 style={{color:"#0d6efd", marginTop:"20px"}}>Misi</h3>
          <ul>
            <li>Memberikan pelayanan terbaik</li>
            <li>Mengutamakan kenyamanan pasien</li>
            <li>Meningkatkan kualitas layanan kesehatan</li>
          </ul>
        </div>

        {/* KANAN */}
        <div style={grid}>
          
          {[
            {icon:"🩺", title:"Dokter Profesional"},
            {icon:"⏱️", title:"Pelayanan Cepat"},
            {icon:"💊", title:"Obat Lengkap"},
            {icon:"🏥", title:"Fasilitas Modern"},
          ].map((item, i)=>(
            <div 
              key={i}
              ref={el => ref.current[2 + i] = el}
              className="cardAnim"
              style={{
                ...card,
                animationDelay:`${i * 0.2}s`
              }}
            >
              <div style={icon} className="floatIcon">
                {item.icon}
              </div>
              <h4>{item.title}</h4>
            </div>
          ))}

        </div>

      </div>

      {/* 🔥 STYLE ANIMASI */}
      <style>{`

        /* fade scroll */
        .fadeSection {
          opacity: 0;
          transform: translateY(40px);
          transition: 0.8s ease;
        }

        .fadeSection.show {
          opacity: 1;
          transform: translateY(0);
        }

        /* card muncul */
        .cardAnim {
          opacity: 0;
          transform: translateY(50px);
          animation: cardShow 0.7s ease forwards;
        }

        @keyframes cardShow {
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        /* hover */
        .cardAnim:hover {
          transform: translateY(-10px) scale(1.04);
          box-shadow: 0 15px 30px rgba(13,110,253,0.2);
        }

        /* 🔥 FLOAT ICON (TERUS GERAK) */
        .floatIcon {
          animation: float 3s ease-in-out infinite;
        }

        @keyframes float {
          0% { transform: translateY(0px); }
          50% { transform: translateY(-10px); }
          100% { transform: translateY(0px); }
        }

        /* 🔥 SHIMMER TEXT */
        .shimmer {
          background: linear-gradient(90deg,#0d6efd,#20c997,#0d6efd);
          background-size: 200% auto;
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
          animation: shimmer 3s linear infinite;
        }

        @keyframes shimmer {
          to {
            background-position: 200% center;
          }
        }

      `}</style>

    </section>
  );
}

/* ===== STYLE ===== */

const sectionStyle = {
  padding: "80px 20px",
  background: "linear-gradient(180deg,#eef6ff 0%,#ffffff 40%,#f8ffff 100%)",
  position: "relative",
  overflow: "hidden",
  marginTop: "-40px",
  borderTopLeftRadius: "40px",
  borderTopRightRadius: "40px"
};

/* 🔥 BACKGROUND HIDUP */
const bgCircle1 = {
  position:"absolute",
  width:"300px",
  height:"300px",
  background:"rgba(13,110,253,0.1)",
  borderRadius:"50%",
  top:"-50px",
  left:"-50px",
  filter:"blur(60px)",
  animation:"move1 8s infinite alternate"
};

const bgCircle2 = {
  position:"absolute",
  width:"300px",
  height:"300px",
  background:"rgba(32,201,151,0.1)",
  borderRadius:"50%",
  bottom:"-50px",
  right:"-50px",
  filter:"blur(60px)",
  animation:"move2 10s infinite alternate"
};

const bgCircle3 = {
  position:"absolute",
  width:"250px",
  height:"250px",
  background:"rgba(0,200,255,0.08)",
  borderRadius:"50%",
  top:"40%",
  right:"20%",
  filter:"blur(70px)",
  animation:"move3 12s infinite alternate"
};

const header = {
  textAlign:"center",
  marginBottom:"30px",
  position:"relative",
  zIndex:1
};

const title = {
  fontSize:"32px",
  marginBottom:"10px",
  fontWeight:"600"
};

const subtitle = {
  color:"#666",
  maxWidth:"500px",
  margin:"auto"
};

const container = {
  display:"grid",
  gridTemplateColumns:"repeat(auto-fit,minmax(280px,1fr))",
  gap:"30px",
  alignItems:"center",
  position:"relative",
  zIndex:1
};
const left = {
  color:"#444",
  lineHeight:"1.6"
};

const grid = {
  display:"grid",
  gridTemplateColumns:"repeat(2,1fr)",
  gap:"15px"
};

const card = {
  background:"linear-gradient(180deg,#ffffff,#f8fbff)",
  padding:"20px",
  borderRadius:"14px",
  textAlign:"center",
  boxShadow:"0 10px 25px rgba(0,0,0,0.1)",
  transition:"all 0.3s ease",
  border:"1px solid rgba(13,110,253,0.1)",
  backdropFilter:"blur(6px)"
};

const icon = {
  fontSize:"30px",
  marginBottom:"10px",
  textShadow:"0 5px 15px rgba(13,110,253,0.3)"
};
const bgGlow = {
  position: "absolute",
  width: "500px",
  height: "500px",
  background: "radial-gradient(circle, rgba(13,110,253,0.08), transparent)",
  top: "20%",
  left: "30%",
  transform: "translate(-50%,-50%)",
  filter: "blur(80px)"
};