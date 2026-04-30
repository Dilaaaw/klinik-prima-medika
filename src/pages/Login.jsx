import { useState } from "react";
import { auth } from "../firebase/config";
import { signInWithEmailAndPassword } from "firebase/auth";
import Swal from "sweetalert2";

export default function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const login = async () => {
    try {
      await signInWithEmailAndPassword(auth, email, password);

      Swal.fire({
        icon: "success",
        title: "Berhasil Login",
        text: "Selamat datang admin!",
        timer: 1500,
        showConfirmButton: false
      });
      
      setTimeout(() => {
        window.location.href = "/dashboard";
      }, 1500);
    // eslint-disable-next-line no-unused-vars
    } catch (err) {
      Swal.fire({
        icon: "error",
        title: "Login Gagal",
        text: "Email atau password salah",
        confirmButtonColor: "#0d6efd"
      });
    }
  };

  return (
    <div style={container}>

      {/* BACKGROUND SHAPE */}
      <div style={shape1}></div>
      <div style={shape2}></div>

      {/* CARD LOGIN */}
      <div style={card} className="fadeUp">

        {/* LOGO */}
        <img 
          src="/logo.png"
          alt="logo"
          style={logo}
        />

        <h2 style={title}>Login Admin</h2>

        {/* INPUT EMAIL */}
        <div style={inputGroup}>
          <label style={label}>Email</label>
          <input
            placeholder="Masukkan email"
            onChange={(e)=>setEmail(e.target.value)}
            style={input}
          />
        </div>

        {/* INPUT PASSWORD */}
        <div style={inputGroup}>
          <label style={label}>Password</label>
          <input
            type="password"
            placeholder="Masukkan password"
            onChange={(e)=>setPassword(e.target.value)}
            style={input}
          />
        </div>

        {/* BUTTON */}
        <button onClick={login} style={button}>
          Masuk Dashboard
        </button>

        {/* BACK */}
        <p style={backText}>
          ← <a href="/" style={backLink}>Kembali ke Beranda</a>
        </p>

      </div>

      {/* ANIMASI */}
      <style>{`

        .fadeUp {
          animation: fadeUp 1s ease;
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

      `}</style>

    </div>
  );
}

/* ===== STYLE ===== */
const container = {
  width:"100%",
  height:"100vh",
  display:"flex",
  justifyContent:"center",
  alignItems:"center",
  background:"linear-gradient(180deg,#ffffff,#eef6ff)",
  position:"relative",
  overflow:"hidden"
};

const card = {
  background:"rgba(255,255,255,0.9)",
  padding:"40px",
  borderRadius:"20px",
  width:"350px",
  backdropFilter:"blur(10px)",
  boxShadow:"0 10px 30px rgba(0,0,0,0.08)",
  textAlign:"center"
};

const logo = {
  width:"90px",
  marginBottom:"10px",
  animation:"float 4s ease-in-out infinite"
};

const title = {
  color:"#0d6efd",
  marginBottom:"20px"
};

const inputGroup = {
  marginBottom:"15px",
  textAlign:"left"
};

const label = {
  color:"#6c757d",
  fontSize:"14px"
};

const input = {
  width:"100%",
  padding:"12px",
  marginTop:"5px",
  borderRadius:"10px",
  border:"1px solid #e3f0ff",
  background:"#f9fcff",
  outline:"none",
  color:"#0d6efd"
};

const button = {
  width:"100%",
  padding:"12px",
  background:"linear-gradient(to right,#0d6efd,#20c997)",
  color:"white",
  border:"none",
  borderRadius:"10px",
  fontWeight:"bold",
  cursor:"pointer",
  marginTop:"10px",
  transition:"0.3s"
};

const backText = {
  textAlign:"center",
  marginTop:"15px",
  fontSize:"14px",
  color:"#6c757d"
};

const backLink = {
  color:"#0d6efd",
  textDecoration:"none",
  fontWeight:"500"
};

/* SHAPE BACKGROUND */

const shape1 = {
  position:"absolute",
  width:"300px",
  height:"300px",
  background:"rgba(13,110,253,0.1)",
  borderRadius:"50%",
  top:"-80px",
  left:"-80px",
  filter:"blur(60px)"
};

const shape2 = {
  position:"absolute",
  width:"300px",
  height:"300px",
  background:"rgba(32,201,151,0.1)",
  borderRadius:"50%",
  bottom:"-80px",
  right:"-80px",
  filter:"blur(60px)"
};