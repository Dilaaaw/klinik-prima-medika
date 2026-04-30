import { useEffect, useState } from "react";
import { db } from "../firebase/config";
import { collection, getDocs } from "firebase/firestore";

export default function Layanan() {

  const [layanan, setLayanan] = useState([]);
  const [loading, setLoading] = useState(true);

  const ambilData = async () => {
    try {
      const snapshot = await getDocs(collection(db, "services"));

      const hasil = snapshot.docs.map(doc => ({
        id: doc.id,
        ...doc.data()
      }));

      setLayanan(hasil);
    } catch (error) {
      console.error("Error ambil data:", error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    ambilData();
  }, []);

  return (
    <section style={sectionStyle}>

      {/* 🔥 BOX PUTIH FLOAT */}
      <div style={box}>

        {loading && (
          <p style={{textAlign:"center"}}>Memuat data...</p>
        )}

        <div style={grid}>
          {layanan.map((item, index)=>(
            <div 
              key={item.id} 
              style={{
                ...card,
                animationDelay: `${index * 0.15}s`
              }}
              className="cardAnim"
            >

              <div style={icon} className="iconAnim">
                {item.icon || "🩺"}
              </div>

              <h3 style={titleCard}>
                {item.name}
              </h3>

              <p style={desc}>
                {item.description}
              </p>

              <div style={arrow}>→</div>

            </div>
          ))}
        </div>

      </div>

      {/* 🔥 ANIMASI */}
      <style>{`

.cardAnim {
  opacity: 0;
  transform: translateY(40px);
  animation: cardShow 0.6s ease forwards;
}

@keyframes cardShow {
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

/* 🔥 HOVER CARD PREMIUM */
.cardAnim:hover {
  transform: translateY(-12px) scale(1.02);
  box-shadow: 0 20px 40px rgba(0,0,0,0.2);
  background: linear-gradient(180deg, #ffffff, #e9f7f7);
}

/* 🔥 ICON FLOAT */
.iconAnim {
  animation: float 3s ease-in-out infinite;
}

@keyframes float {
  0% { transform: translateY(0px); }
  50% { transform: translateY(-8px); }
  100% { transform: translateY(0px); }
}

/* 🔥 ARROW GERAK */
.cardAnim:hover div:last-child {
  transform: translateX(5px);
}

/* 🔥 BORDER GLOW HALUS */
.cardAnim::before {
  content: "";
  position: absolute;
  inset: 0;
  border-radius: 15px;
  padding: 1px;
  background: linear-gradient(120deg, transparent, rgba(15,107,107,0.3), transparent);
  -webkit-mask: linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0);
  -webkit-mask-composite: xor;
  opacity: 0;
  transition: 0.3s;
}

.cardAnim:hover::before {
  opacity: 1;
}

`}</style>

    </section>
  );
}

/* ===== STYLE ===== */

const sectionStyle = {
  marginTop: "-100px", // 🔥 INI KUNCINYA (NAIK KE HERO)
  padding: "0 20px 50px",
  position: "relative",
  zIndex: 10
};

const box = {
  maxWidth: "1100px",
  margin: "auto",
  background: "rgba(255,255,255,0.9)",
  borderRadius: "20px",
  padding: "30px 20px",
  boxShadow: "0 20px 50px rgba(0,0,0,0.15)",
  backdropFilter: "blur(10px)"
};

const grid = {
  display: "grid",
  gridTemplateColumns: "repeat(auto-fit,minmax(220px,1fr))",
  gap: "30px"
};

const card = {
  textAlign: "center",
  padding: "20px",
  borderRadius: "15px",
  transition: "all 0.3s ease",
  cursor: "pointer",
  background: "linear-gradient(180deg, #ffffff, #f7fdfd)",
  border: "1px solid rgba(15,107,107,0.1)"
};

const icon = {
  fontSize: "40px",
  marginBottom: "15px",
  color: "#0f6b6b",
  textShadow: "0 5px 15px rgba(15,107,107,0.3)"
};

const titleCard = {
  color: "#0f6b6b",
  fontWeight: "600",
  marginBottom: "10px",
  fontSize: "17px"
};
const desc = {
  fontSize: "14px",
  color: "#666"
};

const arrow = {
  marginTop: "15px",
  fontSize: "20px",
  color: "#0f6b6b",
  transition: "0.3s"
};