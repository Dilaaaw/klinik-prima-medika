export default function Kontak() {
  return (
    <section id="kontak" style={sectionStyle}>

      <div style={topFade}></div>

      {/* HEADER */}
      <div style={header} className="fadeUp">
        <h2 style={title}>Kontak & Lokasi</h2>
        <p style={subtitle}>
          Kunjungi klinik kami atau hubungi melalui kontak berikut
        </p>
      </div>

      <div style={container}>

{/* KIRI */}
<div className="glowWrapper fadeLeft">
  <div style={infoBox}>
    
    <div style={infoItem}>
      <span style={icon}>📍</span>
      <div>
        <h4 style={label}>Alamat</h4>
        <p style={text}>Brebes, Jawa Tengah</p>
      </div>
    </div>

    <div style={infoItem}>
      <span style={icon}>📞</span>
      <div>
        <h4 style={label}>Telepon</h4>
        <p style={text}>+62 851-7792-5473</p>
      </div>
    </div>

    <div style={infoItem}>
      <span style={icon}>⏰</span>
      <div>
        <h4 style={label}>Jam Operasional</h4>
        <p style={text}>Pagi: 06.00 - 07.00</p>
        <p style={text}>Sore: 15.00 - 21.00</p>
      </div>
    </div>

  </div>
</div> {/* 🔥 INI PENUTUP YANG KAMU KURANG */}

{/* KANAN */}
<div style={mapContainer} className="fadeRight">
  <div style={bgGlow}></div>
          <iframe
            title="Lokasi Klinik"
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3960.7394586635155!2d108.9900991!3d-6.9217179!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x2e6fa5d345a999b1%3A0x2e12f8c4c53b7234!2sKlinik%20kesehatan%20dan%20kecantikan!5e0!3m2!1sid!2sid!4v1776004219862!5m2!1sid!2sid"
            width="100%"
            height="300"
            style={{
              border:0,
              borderRadius:"15px",
              filter:"brightness(1.05)"
            }}
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
          ></iframe>

        </div>
        </div>
   
     

      {/* 🔥 ANIMASI */}
      <style>{`

       /* 🔥 HOVER INFO ITEM */
.fadeLeft div:hover {
  transform: translateX(5px);
}

/* 🔥 ICON FLOAT */
span {
  animation: floatIcon 3s ease-in-out infinite;
}

@keyframes floatIcon {
  0% { transform: translateY(0px); }
  50% { transform: translateY(-6px); }
  100% { transform: translateY(0px); }
}

/* 🔥 MAP HOVER ZOOM */
iframe:hover {
  transform: scale(1.02);
}

/* 🔥 BOX HOVER */
.fadeLeft {
  transition: 0.3s;
}

.fadeLeft:hover {
  transform: translateY(-8px);
}

/* 🔥 TITLE GLOW */
h2 {
  text-shadow: 0 5px 20px rgba(13,110,253,0.2);
}

/* 🔥 SUBTEXT SMOOTH */
p {
  transition: 0.3s;
}

.fadeLeft:hover p {
  color:#333;
}
  /* 🔥 WRAPPER GLOW */
.glowWrapper {
  position: relative;
  border-radius: 20px;
  padding: 2px;
  overflow: hidden;
}

/* 🔥 BORDER MUTER */
.glowWrapper::before {
  content: "";
  position: absolute;
  inset: -50%;
  background: conic-gradient(
    from 0deg,
    transparent,
    #0d6efd,
    #20c997,
    #0d6efd,
    transparent
  );
  animation: rotateGlow 6s linear infinite;
}

/* 🔥 BLUR GLOW */
.glowWrapper::after {
  content: "";
  position: absolute;
  inset: 0;
  background: radial-gradient(circle, rgba(13,110,253,0.2), transparent 70%);
  filter: blur(25px);
  opacity: 0.6;
}

/* 🔥 INNER FIX (biar isi di atas glow) */
.glowWrapper > div {
  position: relative;
  z-index: 1;
  border-radius: 18px;
}

/* 🔥 ANIMASI PUTAR */
@keyframes rotateGlow {
  0% {
    transform: rotate(0deg);
  }
  100% {
    transform: rotate(360deg);
  }
}
  .glowWrapper:hover::before {
  animation-duration: 2s; /* makin cepat */
}

.glowWrapper:hover {
  transform: scale(1.02);
}
  /* 🔥 LIGHT SWEEP */
.glowWrapper::after {
  animation: glowPulse 4s ease-in-out infinite;
}

@keyframes glowPulse {
  0%,100% { opacity: 0.4; }
  50% { opacity: 0.8; }
}

      `}</style>

    </section>
  );
}

/* ===== STYLE ===== */

const sectionStyle = {
  padding:"80px 20px",
  background:"linear-gradient(180deg,#ffffff 0%,#f4f9ff 50%,#eef6ff 100%)",
  position:"relative",
  overflow:"hidden"
};
const topFade = {
  position:"absolute",
  top:"-120px",
  left:0,
  width:"100%",
  height:"150px",
  background:"linear-gradient(180deg, rgba(255,255,255,0), #ffffff)",
};

const header = {
  textAlign:"center",
  marginBottom:"30px"
};

const title = {
  fontSize:"32px",
  color:"#0d6efd",
  marginBottom:"10px"
};

const subtitle = {
  color:"#6c757d",
  maxWidth:"500px",
  margin:"auto"
};

const container = {
  display:"grid",
  gridTemplateColumns:"1fr 1fr",
  gap:"30px",
  maxWidth:"1000px",
  margin:"auto"
};

const infoBox = {
  background:"rgba(255,255,255,0.9)",
  padding:"30px",
  borderRadius:"18px",
  boxShadow:"0 15px 40px rgba(0,0,0,0.1)",
  display:"flex",
  flexDirection:"column",
  gap:"20px",
  backdropFilter:"blur(10px)",
  border:"1px solid rgba(13,110,253,0.1)"
};
const infoItem = {
  display:"flex",
  alignItems:"flex-start",
  gap:"15px"
};

const icon = {
  fontSize:"26px",
  textShadow:"0 5px 15px rgba(13,110,253,0.3)"
};

const label = {
  margin:0,
  color:"#0d6efd"
};

const text = {
  margin:0,
  color:"#6c757d"
};

const mapContainer = {
  borderRadius:"18px",
  overflow:"hidden",
  boxShadow:"0 15px 40px rgba(0,0,0,0.15)",
  transition:"0.3s"
};
const bgGlow = {
  position:"absolute",
  width:"400px",
  height:"400px",
  background:"radial-gradient(circle, rgba(13,110,253,0.08), transparent)",
  top:"20%",
  left:"50%",
  transform:"translateX(-50%)",
  filter:"blur(80px)"
};