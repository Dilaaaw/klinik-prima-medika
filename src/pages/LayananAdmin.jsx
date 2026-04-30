import { useState, useEffect } from "react";
import { db, auth } from "../firebase/config";
import {
  collection,
  addDoc,
  getDocs,
  deleteDoc,
  doc,
  updateDoc
} from "firebase/firestore";
import { useNavigate } from "react-router-dom";
import { onAuthStateChanged } from "firebase/auth";
import Swal from "sweetalert2";

// 🔥 IMPORT SIDEBAR
import Sidebar from "../components/Sidebar";

export default function LayananAdmin() {

  const navigate = useNavigate();

  const [nama, setNama] = useState("");
  const [deskripsi, setDeskripsi] = useState("");
  const [icon, setIcon] = useState("🩺");

  const [dataLayanan, setDataLayanan] = useState([]);
  const [editId, setEditId] = useState(null);

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (user) => {
      if (!user) navigate("/login");
    });
    return () => unsubscribe();
  }, []);

  // 🔥 SIMPAN / UPDATE
  const simpanLayanan = async () => {
    if (!nama || !deskripsi) {
      Swal.fire({
        icon: "warning",
        title: "Oops!",
        text: "Semua field harus diisi"
      });
      return;
    }

    if (editId) {
      await updateDoc(doc(db, "services", editId), {
        name: nama,
        description: deskripsi,
        icon: icon
      });

      Swal.fire("Berhasil update");
      setEditId(null);
    } else {
      await addDoc(collection(db, "services"), {
        name: nama,
        description: deskripsi,
        icon: icon
      });

      Swal.fire("Berhasil ditambahkan");
    }

    setNama("");
    setDeskripsi("");
    setIcon("🩺");
    ambilData();
  };

  // 🔥 DELETE
  const hapusLayanan = async (id) => {
    const confirm = await Swal.fire({
      title: "Yakin hapus?",
      icon: "warning",
      showCancelButton: true
    });

    if (confirm.isConfirmed) {
      await deleteDoc(doc(db, "services", id));
      Swal.fire("Dihapus");
      ambilData();
    }
  };

  // EDIT
  const editLayanan = (data) => {
    setNama(data.name);
    setDeskripsi(data.description);
    setIcon(data.icon);
    setEditId(data.id);
  };

  const ambilData = async () => {
    const snapshot = await getDocs(collection(db, "services"));
    const hasil = snapshot.docs.map(doc => ({
      id: doc.id,
      ...doc.data()
    }));
    setDataLayanan(hasil);
  };

  useEffect(() => {
    ambilData();
  }, []);

  return (
    <div style={container}>

      {/* 🔥 SIDEBAR (SAMA SEMUA HALAMAN) */}
      <Sidebar />

      {/* CONTENT */}
      <div style={content}>

        <div style={header}>
          <h1 style={title}>Layanan Medis</h1>
          <p style={sub}>Kelola layanan klinik yang tersedia</p>
        </div>

        <div style={card}>
          <h3>{editId ? "Edit Layanan" : "Tambah Layanan"}</h3>

          <input 
            value={nama} 
            onChange={(e)=>setNama(e.target.value)} 
            placeholder="Nama layanan" 
            style={input}
          />

          <textarea 
            value={deskripsi} 
            onChange={(e)=>setDeskripsi(e.target.value)} 
            placeholder="Deskripsi" 
            style={input}
          />

          <select 
            value={icon} 
            onChange={(e)=>setIcon(e.target.value)} 
            style={input}
          >
            <option>🩺</option>
            <option>👨‍⚕️</option>
            <option>🧪</option>
            <option>💊</option>
            <option>💉</option>
          </select>

          <div style={preview}>
            <div style={{fontSize:"30px"}}>{icon}</div>
            <h4>{nama || "Nama Layanan"}</h4>
            <p>{deskripsi || "Deskripsi layanan..."}</p>
          </div>

          <button onClick={simpanLayanan} style={button}>
            {editId ? "Update" : "Simpan"}
          </button>
        </div>

        <div style={card}>
          <h3>Daftar Layanan</h3>

          <div style={grid}>
            {dataLayanan.map((l)=>(
              <div key={l.id} style={serviceCard}>
                <div style={{fontSize:"30px"}}>{l.icon}</div>
                <h4 style={{margin:"10px 0 5px", color:"#212529"}}>
  {l.name}
</h4>

<p style={{
  fontSize:"14px",
  color:"#6c757d",
  minHeight:"40px"
}}>
  {l.description}
</p>

                <div style={{display:"flex", gap:"10px", marginTop:"10px", justifyContent:"center"}}>
                  <button onClick={()=>editLayanan(l)} style={editBtn}>
                    Edit
                  </button>
                  <button onClick={()=>hapusLayanan(l.id)} style={deleteBtn}>
                    Hapus
                  </button>
                </div>
              </div>
            ))}
          </div>

        </div>

      </div>
    </div>
  );
}


/* ===== STYLE ===== */

const container = {
  display:"flex",
  minHeight:"100vh",
  fontFamily:"sans-serif",
  background:"linear-gradient(135deg,#f0f7ff,#f7fbff)"
};

const content = {
  flex:1,
  padding:"40px"
};

const header = {
  marginBottom:"30px"
};

const title = {
  fontSize:"28px",
  color:"#0d6efd",
  margin:0,
  fontWeight:"700"
};

const sub = {
  color:"#6c757d",
  marginTop:"8px"
};

/* 🔥 CARD */
const card = {
  background:"white",
  padding:"25px",
  borderRadius:"18px",
  marginBottom:"20px",
  boxShadow:"0 10px 30px rgba(0,0,0,0.06)",
  transition:"0.3s"
};

/* 🔥 INPUT */
const input = {
  width:"100%",
  padding:"12px",
  margin:"10px 0",
  borderRadius:"12px",
  border:"1px solid #dee2e6",
  outline:"none",
  transition:"0.2s",
  color:"#212529", // 🔥 teks gelap
  background:"#f9fbff"
  
};

/* 🔥 BUTTON */
const button = {
  padding:"12px",
  background:"linear-gradient(135deg,#0d6efd,#20c997)",
  color:"white",
  border:"none",
  borderRadius:"12px",
  cursor:"pointer",
  fontWeight:"500",
  transition:"0.2s"
};

const editBtn = {
  padding:"6px 12px",
  background:"#20c997",
  color:"white",
  border:"none",
  borderRadius:"8px",
  transition:"0.2s"
};

const deleteBtn = {
  padding:"6px 12px",
  background:"#dc3545",
  color:"white",
  border:"none",
  borderRadius:"8px",
  transition:"0.2s"
};

/* 🔥 GRID */
const grid = {
  display:"grid",
  gridTemplateColumns:"repeat(auto-fit,minmax(240px,1fr))",
  gap:"18px"
};

/* 🔥 CARD LAYANAN */
const serviceCard = {
  background:"linear-gradient(135deg,#ffffff,#f8fbff)",
  padding:"20px",
  borderRadius:"16px",
  textAlign:"center",
  boxShadow:"0 10px 25px rgba(0,0,0,0.06)",
  transition:"0.3s",
  border:"1px solid #eef2f7"
};

/* 🔥 PREVIEW */
const preview = {
  background:"linear-gradient(135deg,#e7f1ff,#f0fff9)",
  padding:"20px",
  borderRadius:"14px",
  textAlign:"center",
  margin:"15px 0",
  border:"1px solid #d0e7ff",
  transition:"0.3s"
};

<style>{`

/* 🔥 INPUT FOCUS */
input:focus, textarea:focus, select:focus {
  border-color:#0d6efd;
  box-shadow:0 0 0 3px rgba(13,110,253,0.15);
}

/* 🔥 CARD HOVER */
div[style*="boxShadow"]:hover {
  transform: translateY(-6px);
  box-shadow: 0 20px 40px rgba(0,0,0,0.12);
}

/* 🔥 SERVICE CARD HOVER */
div[style*="linear-gradient"]:hover {
  transform: translateY(-8px) scale(1.02);
}

/* 🔥 BUTTON */
button:hover {
  transform: scale(1.05);
  opacity:0.95;
}

/* 🔥 PREVIEW ANIMASI */
div[style*="f0fff9"]:hover {
  transform: scale(1.02);
}

/* 🔥 FADE */
@keyframes fadeUp {
  from {
    opacity:0;
    transform:translateY(20px);
  }
  to {
    opacity:1;
    transform:translateY(0);
  }
}

`}</style>