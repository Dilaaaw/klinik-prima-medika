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
import { onAuthStateChanged, signOut } from "firebase/auth";
import { Link, useNavigate, useLocation } from "react-router-dom";
import Swal from "sweetalert2";
import * as XLSX from "xlsx";
import { saveAs } from "file-saver";
import Sidebar from "../components/Sidebar";

export default function Pasien() {

  const navigate = useNavigate();
  const location = useLocation();

  // ===== STATE =====
  const [showForm, setShowForm] = useState(false);
  const [editId, setEditId] = useState(null);
  const [detail, setDetail] = useState(null);
  const [riwayat, setRiwayat] = useState([]);

  const [nik, setNik] = useState("");
  const [nama, setNama] = useState("");
  const [alamat, setAlamat] = useState("");
  const [nohp, setNohp] = useState("");
  const [ttl, setTtl] = useState("");
  const [jk, setJk] = useState("");
  const [diagnosa, setDiagnosa] = useState("");
  const [layanan, setLayanan] = useState("");
  const [catatan, setCatatan] = useState("");
// ===== TAMBAHAN STATE (JANGAN HAPUS YANG LAMA) =====
const [jenis, setJenis] = useState("Umum");
const [status, setStatus] = useState("Aktif");

  const [search, setSearch] = useState("");
  const [dataPasien, setDataPasien] = useState([]);

  // ===== AUTH =====
  useEffect(() => {
    const unsub = onAuthStateChanged(auth, (user) => {
      if (!user) navigate("/login");
    });
    return () => unsub();
  }, [navigate]);

  const handleLogout = async () => {
    await signOut(auth);
    navigate("/login");
  };

  // ===== AUTO RM =====
  const generateRM = async () => {
    const snapshot = await getDocs(collection(db, "patients"));
    return "RM-" + String(snapshot.size + 1).padStart(4, "0");
  };

  const resetForm = () => {
    setNik(""); setNama(""); setAlamat("");
    setNohp(""); setTtl(""); setJk("");
    setDiagnosa(""); setLayanan(""); setCatatan("");
    setJenis("Umum");
    setStatus("Aktif");
    setEditId(null);
  };

  // ===== SIMPAN =====
  const simpanPasien = async () => {
    if (!nik || !nama || !alamat) {
      Swal.fire("Oops!", "Data belum lengkap", "warning");
      return;
    }

    if (editId) {
      await updateDoc(doc(db, "patients", editId), {
        nik,
        name: nama,
        address: alamat,
        phone: nohp,
        birth: ttl,
        gender: jk,
        diagnosa,
        layanan,
        catatan,
      
        // 🔥 TAMBAHAN
        status,
        jenis
      });

      Swal.fire("Update!", "Berhasil diubah", "success");

    } else {

      const rm = await generateRM();

      await addDoc(collection(db, "patients"), {
        noRM: rm,
        nik,
        name: nama,
        address: alamat,
        phone: nohp,
        birth: ttl,
        gender: jk,
        diagnosa,
        layanan,
        catatan,
      
        // 🔥 TAMBAHAN
        status,
        jenis,
      
        createdAt: new Date()
      });

      Swal.fire("Berhasil!", "Data ditambahkan", "success");
    }

    setShowForm(false);
    resetForm();
    ambilData();
  };

  // ===== EDIT =====
  const handleEdit = (p) => {
    setEditId(p.id);
    setNik(p.nik || "");
    setNama(p.name || "");
    setAlamat(p.address || "");
    setNohp(p.phone || "");
    setTtl(p.birth || "");
    setJk(p.gender || "");
    setDiagnosa(p.diagnosa || "");
    setLayanan(p.layanan || "");
    setCatatan(p.catatan || "");
  
    // 🔥 TAMBAHAN
    setJenis(p.jenis || "Umum");
    setStatus(p.status || "Aktif");
  
    setShowForm(true);
  };

  // ===== DELETE =====
  const handleDelete = async (id) => {
    const confirm = await Swal.fire({
      title: "Hapus data?",
      icon: "warning",
      showCancelButton: true
    });

    if (confirm.isConfirmed) {
      await deleteDoc(doc(db, "patients", id));
      Swal.fire("Terhapus!", "", "success");
      ambilData();
    }
  };

  // ===== GET DATA =====
  const ambilData = async () => {
    const snapshot = await getDocs(collection(db, "patients"));
    setDataPasien(snapshot.docs.map(doc => ({
      id: doc.id,
      ...doc.data()
    })));
  };

  useEffect(() => {
    ambilData();
  }, []);

  // ===== SEARCH ADVANCED =====
  const filtered = dataPasien.filter(p =>
    p.name?.toLowerCase().includes(search.toLowerCase()) ||
    p.nik?.includes(search) ||
    p.phone?.includes(search)
  );

  // ===== RIWAYAT =====
  const ambilRiwayat = async (nama) => {
    const snapshot = await getDocs(collection(db, "medicalRecords"));

    const hasil = snapshot.docs
      .map(doc => doc.data())
      .filter(d => d.patientName === nama);

    setRiwayat(hasil);
  };

  const isActive = (path) => location.pathname === path;
// 🔥 EXPORT EXCEL
const exportExcel = () => {
  const data = dataPasien.map(p => ({
    "No RM": p.noRM,
    "NIK": p.nik,
    "Nama": p.name,
    "Alamat": p.address,
    "No HP": p.phone,
    "Diagnosa": p.diagnosa,
    "Status": p.status,
    "Jenis": p.jenis
  }));

  const ws = XLSX.utils.json_to_sheet(data);
  const wb = XLSX.utils.book_new();
  XLSX.utils.book_append_sheet(wb, ws, "Pasien");

  const excelBuffer = XLSX.write(wb, { bookType: "xlsx", type: "array" });
  const file = new Blob([excelBuffer], { type: "application/octet-stream" });

  saveAs(file, "data_pasien.xlsx");
};

// 🔥 KARTU PASIEN (PRINT)
const printKartu = (p) => {

  // 🔥 HITUNG UMUR OTOMATIS
  const today = new Date();
  const birthDate = new Date(p.birth);
  let umur = today.getFullYear() - birthDate.getFullYear();
  const m = today.getMonth() - birthDate.getMonth();
  if (m < 0 || (m === 0 && today.getDate() < birthDate.getDate())) {
    umur--;
  }

  const isi = `
  <html>
  <head>
    <title>Kartu Pasien</title>

    <style>
      @page {
        size: A4;
        margin: 0;
      }

      body {
        margin: 0;
        display: flex;
        justify-content: center;
        align-items: center;
        height: 100vh;
        background: white;

        -webkit-print-color-adjust: exact;
        print-color-adjust: exact;
      }

      .card {
        width: 520px;
        height: 300px;
        border-radius: 20px;
        overflow: hidden;
        box-shadow: 0 15px 35px rgba(0,0,0,0.15);
        background: white;
        position: relative;
        font-family: sans-serif;
      }

      /* HEADER */
      .header {
        background: linear-gradient(135deg,#0d6efd,#20c997);
        color: white;
        padding: 15px;
        display: flex;
        align-items: center;
        gap: 10px;
      }

      .logo {
        width: 40px;
        height: 40px;
        object-fit: contain;
        background: white;
        border-radius: 10px;
        padding: 3px;
      }

      .title {
        font-weight: bold;
        font-size: 16px;
      }

      .subtitle {
        font-size: 12px;
        opacity: 0.9;
      }

      /* RM BADGE */
      .rm {
        position: absolute;
        top: 15px;
        right: 15px;
        background: white;
        color: #0d6efd;
        padding: 6px 12px;
        border-radius: 10px;
        font-weight: bold;
        font-size: 12px;
        box-shadow: 0 4px 10px rgba(0,0,0,0.1);
      }

      /* CONTENT */
      .content {
        padding: 20px;
        display: grid;
        grid-template-columns: 1fr 1fr;
        gap: 10px;
        font-size: 13px;
      }

      .item {
        margin-bottom: 5px;
      }

      .label {
        font-weight: bold;
        color: #0d6efd;
      }

      /* DECOR */
      .line {
        height: 2px;
        background: linear-gradient(to right,#0d6efd,#20c997);
        margin: 10px 0;
      }

      /* FOOTER */
      .footer {
        position: absolute;
        bottom: 10px;
        width: 100%;
        text-align: center;
        font-size: 11px;
        color: #888;
      }

    </style>
  </head>

  <body>

    <div class="card">

      <div class="header">
        <img src="/logo.png" class="logo" />
        <div>
          <div class="title">KLINIK PRIMA MEDIKA</div>
          <div class="subtitle">Kartu Pasien</div>
        </div>
      </div>

      <div class="rm">
        ${p.noRM}
      </div>

      <div class="content">

        <div class="item"><span class="label">Nama:</span><br>${p.name}</div>
        <div class="item"><span class="label">NIK:</span><br>${p.nik}</div>

        <div class="item"><span class="label">TTL:</span><br>${p.birth}</div>
        <div class="item"><span class="label">Umur:</span><br>${umur} Tahun</div>

        <div class="item"><span class="label">Jenis Kelamin:</span><br>${p.gender}</div>
        <div class="item"><span class="label">No HP:</span><br>${p.phone}</div>

        <div class="item" style="grid-column: span 2;">
          <span class="label">Alamat:</span><br>${p.address}
        </div>

      </div>

      <div class="line"></div>

      <div class="footer">
        Klinik Prima Medika • Brebes
      </div>

    </div>

  </body>
  </html>
  `;

  const win = window.open("", "", "width=700,height=500");
  win.document.write(isi);
  win.document.close();
  win.print();
};

return (
<div style={container}>
<Sidebar />

    {/* SIDEBAR (SAMA PERSIS DASHBOARD) */}


    {/* CONTENT */}
    <div style={content}>

      {/* HEADER (SAMA DASHBOARD) */}
      <div style={header}>
        <h1 style={title}>Data Pasien</h1>
        <p style={sub}>Kelola data pasien secara realtime</p>
      </div>

      {/* TOPBAR */}
      <div style={topBar}>
        <input
          placeholder="Cari pasien..."
          value={search}
          onChange={(e)=>setSearch(e.target.value)}
          style={searchInput}
        />

        <div style={{display:"flex", gap:"10px"}}>
          <button onClick={exportExcel} style={btnPrimary}>
            Export Excel
          </button>

          <button onClick={()=>{
            resetForm();
            setShowForm(true);
          }} style={btnPrimary}>
            + Tambah Pasien
          </button>
        </div>
      </div>

          {/* 🔥 FIX FORM MUNCUL */}
        </div>

        {/* 🔥 FORM (INI YANG TADI HILANG) */}
        {showForm && (
          <div style={modal}>
            <div style={formBox}>

              <h3>{editId ? "Edit Pasien" : "Tambah Pasien"}</h3>

              <input placeholder="NIK" value={nik} onChange={(e)=>setNik(e.target.value)} style={input}/>
              <input placeholder="Nama" value={nama} onChange={(e)=>setNama(e.target.value)} style={input}/>
              <input placeholder="Alamat" value={alamat} onChange={(e)=>setAlamat(e.target.value)} style={input}/>
              <input placeholder="No HP" value={nohp} onChange={(e)=>setNohp(e.target.value)} style={input}/>
              <input type="date" value={ttl} onChange={(e)=>setTtl(e.target.value)} style={input}/>

              <select value={jk} onChange={(e)=>setJk(e.target.value)} style={input}>
                <option value="">Jenis Kelamin</option>
                <option>Laki-laki</option>
                <option>Perempuan</option>
              </select>
              <select value={jenis} onChange={(e)=>setJenis(e.target.value)} style={input}>
  <option>Umum</option>
  <option>BPJS</option>
</select>

<select value={status} onChange={(e)=>setStatus(e.target.value)} style={input}>
  <option>Aktif</option>
  <option>Nonaktif</option>
  <option>Selesai</option>
</select>
              <input placeholder="Diagnosa" value={diagnosa} onChange={(e)=>setDiagnosa(e.target.value)} style={input}/>
              <input placeholder="Layanan" value={layanan} onChange={(e)=>setLayanan(e.target.value)} style={input}/>
              <textarea placeholder="Catatan" value={catatan} onChange={(e)=>setCatatan(e.target.value)} style={input}/>

              <div style={{display:"flex", gap:"10px"}}>
                <button onClick={simpanPasien} style={btnPrimary}>Simpan</button>
                <button onClick={()=>setShowForm(false)} style={btnCancel}>Batal</button>
              </div>

            </div>
          </div>
        )}

        {/* TABLE */}
        <div style={card}>
          <table style={table}>
            <thead>
              <tr>
                <th style={th}>Nama</th>
                <th style={th}>Alamat</th>
                <th style={th}>Diagnosa</th>
                <th style={th}>Aksi</th>
              </tr>
            </thead>

            <tbody>
              {filtered.map(p=>(
                <tr key={p.id}>
                  <td style={td}>{p.name}</td>
                  <td style={td}>{p.address}</td>
                  <td style={td}>{p.diagnosa}</td>
                  <td style={td}>

<button onClick={()=>{
  setDetail(p);
  ambilRiwayat(p.name);
}} style={btnSmall}>
  Detail
</button>

<button onClick={()=>printKartu(p)} style={btnSmall}>
  Kartu
</button>

<button onClick={()=>handleEdit(p)} style={btnEdit}>
  Edit
</button>

<button onClick={()=>handleDelete(p.id)} style={btnDelete}>
  Hapus
</button>

</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
{/* 🔥 DETAIL PASIEN (INI YANG HILANG TADI) */}
{detail && (
  <div style={modal}>
    <div style={detailBox}>

      <h3 style={{color:"#0d6efd"}}>Detail Pasien</h3>

      <p><b>No RM:</b> {detail.noRM || "-"}</p>
      <p><b>NIK:</b> {detail.nik}</p>
      <p><b>Nama:</b> {detail.name}</p>
      <p><b>Alamat:</b> {detail.address}</p>
      <p><b>No HP:</b> {detail.phone}</p>
      <p><b>Tanggal Lahir:</b> {detail.birth}</p>
      <p><b>Jenis Kelamin:</b> {detail.gender}</p>

      <p><b>Status:</b> {detail.status || "Aktif"}</p>
      <p><b>Jenis Pasien:</b> {detail.jenis || "Umum"}</p>
      <p><b>Tanggal Daftar:</b> {
  detail.createdAt?.toDate?.().toLocaleDateString() || "-"
}</p>
      <p><b>Diagnosa:</b> {detail.diagnosa}</p>
      <p><b>Layanan:</b> {detail.layanan}</p>
      <p><b>Catatan:</b> {detail.catatan || "-"}</p>

      <h4 style={{marginTop:"15px"}}>Riwayat Kunjungan</h4>

      {riwayat.length === 0 ? (
        <p>- Belum ada riwayat</p>
      ) : (
        riwayat.map((r,i)=>(
          <div key={i} style={{fontSize:"14px"}}>
            {new Date(r.date?.seconds * 1000).toLocaleDateString()} 
- {r.service} 
- {r.diagnosa || "-"}
          </div>
        ))
      )}

      <button onClick={()=>setDetail(null)} style={btnCancel}>
        Tutup
      </button>

    </div>
  </div>
)}
      </div>

  );
}

/* STYLE (TIDAK DIUBAH) */
/* ===== STYLE FINAL (SAMA DASHBOARD) ===== */


/* 🔥 CONTENT */
const container = {
  display:"flex",
  minHeight:"100vh",
  fontFamily:"sans-serif",
  background:"linear-gradient(135deg,#f0f7ff,#f7fbff)"
};

const content = {
  flex:1,
  padding:"40px",
  maxWidth:"1200px",
  margin:"auto"
};

const header = {
  marginBottom:"30px"
};

const title = {
  margin:0,
  fontSize:"28px",
  color:"#0d6efd",
  fontWeight:"700"
};

const sub = {
  marginTop:"8px",
  color:"#6c757d"
};

/* 🔥 TOPBAR */
const topBar = {
  display:"flex",
  justifyContent:"space-between",
  marginBottom:"20px",
  flexWrap:"wrap",
  gap:"10px",
  alignItems:"center"
};

/* 🔥 SEARCH */
const searchInput = {
  padding:"12px 14px",
  width:"260px",
  borderRadius:"12px",
  border:"1px solid #d0d7de",
  background:"#ffffff",
  color:"#212529",
  outline:"none",
  transition:"0.2s"
};

/* 🔥 BUTTON */
const btnPrimary = {
  background:"linear-gradient(135deg,#0d6efd,#20c997)",
  color:"white",
  padding:"10px 14px",
  border:"none",
  borderRadius:"10px",
  cursor:"pointer",
  fontWeight:"500",
  transition:"0.2s"
};

const btnCancel = {
  background:"#f1f3f5",
  padding:"10px",
  border:"none",
  borderRadius:"10px",
  cursor:"pointer"
};

const btnSmall = {
  background:"#20c997",
  color:"white",
  padding:"6px 10px",
  border:"none",
  borderRadius:"8px",
  marginRight:"5px",
  transition:"0.2s"
};

const btnEdit = {
  background:"#ffc107",
  padding:"6px 10px",
  border:"none",
  borderRadius:"8px",
  marginRight:"5px",
  transition:"0.2s"
};

const btnDelete = {
  background:"#dc3545",
  color:"white",
  padding:"6px 10px",
  border:"none",
  borderRadius:"8px",
  transition:"0.2s"
};

/* 🔥 CARD */
const card = {
  background:"white",
  padding:"25px",
  borderRadius:"16px",
  boxShadow:"0 10px 30px rgba(0,0,0,0.06)",
  transition:"0.3s"
};

/* 🔥 TABLE */
const table = {
  width:"100%",
  borderCollapse:"collapse"
};

const th = {
  padding:"14px",
  textAlign:"left",
  color:"#6c757d",
  fontSize:"14px",
  borderBottom:"1px solid #eef2f7"
};

const td = {
  padding:"14px",
  borderBottom:"1px solid #f1f3f5",
  color:"#343a40"
};

/* 🔥 MODAL */
const modal = {
  position:"fixed",
  top:0,left:0,right:0,bottom:0,
  background:"rgba(0,0,0,0.2)",
  backdropFilter:"blur(6px)",
  display:"flex",
  justifyContent:"center",
  alignItems:"center",
  zIndex:999
};

const formBox = {
  background:"white",
  padding:"25px",
  borderRadius:"16px",
  width:"420px",
  boxShadow:"0 20px 40px rgba(0,0,0,0.1)",
  animation:"fadeUp 0.4s ease"
};

const input = {
  width:"100%",
  padding:"10px",
  marginBottom:"10px",
  borderRadius:"10px",
  border:"1px solid #dee2e6",
  outline:"none"
};

const detailBox = {
  background:"white",
  padding:"25px",
  borderRadius:"16px",
  width:"420px",
  boxShadow:"0 20px 40px rgba(0,0,0,0.1)",
  animation:"fadeUp 0.4s ease"
};

<style>{`

/* 🔥 SEARCH FOCUS */
input:focus {
  border-color:#0d6efd;
  box-shadow:0 0 0 3px rgba(13,110,253,0.15);
}

/* 🔥 CARD HOVER */
div[style*="boxShadow"]:hover {
  transform: translateY(-5px);
  box-shadow: 0 20px 40px rgba(0,0,0,0.12);
}

/* 🔥 TABLE HOVER */
tbody tr:hover {
  background:#f8fbff;
  transition:0.2s;
}

/* 🔥 BUTTON HOVER */
button:hover {
  transform: scale(1.03);
  opacity:0.95;
}

/* 🔥 MODAL ANIMATION */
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