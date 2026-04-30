import { useState, useEffect } from "react";
import { db, auth } from "../firebase/config";
import {
  collection, addDoc, getDocs,
  deleteDoc, doc, updateDoc
} from "firebase/firestore";
import { useNavigate } from "react-router-dom";
import { onAuthStateChanged } from "firebase/auth";
import Swal from "sweetalert2";

// 🔥 IMPORT SIDEBAR
import Sidebar from "../components/Sidebar";

export default function RawatJalan() {

  const navigate = useNavigate();

  const [patientId, setPatientId] = useState("");
  const [nik, setNik] = useState("");
  const [namaPasien, setNamaPasien] = useState("");
  const [layanan, setLayanan] = useState("");
  const [keluhan, setKeluhan] = useState("");
  const [diagnosa, setDiagnosa] = useState("");
  const [catatan, setCatatan] = useState("");
  const [status, setStatus] = useState("Proses");

  const [dataRJ, setDataRJ] = useState([]);
  const [listLayanan, setListLayanan] = useState([]);
  const [listPasien, setListPasien] = useState([]);

  const [search, setSearch] = useState("");
  const [filterStatus, setFilterStatus] = useState("Semua");

  const [showForm, setShowForm] = useState(false);
  const [editId, setEditId] = useState(null);
  const [detail, setDetail] = useState(null);

  useEffect(() => {
    const unsub = onAuthStateChanged(auth, (user)=>{
      if(!user) navigate("/login");
    });
    return ()=>unsub();
  }, [navigate]);

  const ambilData = async () => {
    const snap = await getDocs(collection(db, "medicalRecords"));
    setDataRJ(snap.docs.map(doc => ({ id: doc.id, ...doc.data() })));
  };

  const ambilLayanan = async () => {
    const snap = await getDocs(collection(db, "services"));
    setListLayanan(snap.docs.map(doc => doc.data()));
  };

  const ambilPasien = async () => {
    const snap = await getDocs(collection(db, "patients"));
    setListPasien(snap.docs.map(doc => ({
      id: doc.id,
      ...doc.data()
    })));
  };

  useEffect(() => {
    ambilData();
    ambilLayanan();
    ambilPasien();
  }, []);

  const resetForm = () => {
    setPatientId("");
    setNik("");
    setNamaPasien("");
    setLayanan("");
    setKeluhan("");
    setDiagnosa("");
    setCatatan("");
    setStatus("Proses");
    setEditId(null);
  };

  const simpanData = async () => {

    if (!patientId || !layanan) {
      Swal.fire("Oops!", "Data belum lengkap", "warning");
      return;
    }

    if (editId) {
      await updateDoc(doc(db, "medicalRecords", editId), {
        patientId, nik, patientName: namaPasien,
        service: layanan, keluhan, diagnosa, catatan, status
      });

      Swal.fire("Berhasil!", "Data diupdate", "success");

    } else {
      await addDoc(collection(db, "medicalRecords"), {
        patientId, nik, patientName: namaPasien,
        service: layanan, keluhan, diagnosa, catatan, status,
        date: new Date()
      });

      await updateDoc(doc(db,"patients", patientId), {
        lastDiagnosa: diagnosa
      });

      Swal.fire("Berhasil!", "Data disimpan", "success");
    }

    resetForm();
    ambilData();
    setShowForm(false);
  };

  const hapusData = async (id) => {
    const confirm = await Swal.fire({
      title: "Yakin hapus?",
      icon: "warning",
      showCancelButton: true
    });

    if (confirm.isConfirmed) {
      await deleteDoc(doc(db, "medicalRecords", id));
      Swal.fire("Terhapus!", "", "success");
      ambilData();
    }
  };

  const editData = (d) => {
    setPatientId(d.patientId || "");
    setNik(d.nik);
    setNamaPasien(d.patientName);
    setLayanan(d.service);
    setKeluhan(d.keluhan);
    setDiagnosa(d.diagnosa);
    setCatatan(d.catatan);
    setStatus(d.status);
    setEditId(d.id);
    setShowForm(true);
  };

  const filtered = dataRJ.filter(d =>
    (filterStatus==="Semua" || d.status===filterStatus) &&
    (
      d.patientName?.toLowerCase().includes(search.toLowerCase()) ||
      d.nik?.includes(search)
    )
  );

  return (
    <div style={container}>

      {/* 🔥 SIDEBAR FIX */}
      <Sidebar />

      {/* CONTENT */}
      <div style={content}>

        <div style={header}>
          <h1 style={title}>Rawat Jalan</h1>
          <p style={sub}>Kelola pemeriksaan pasien secara realtime</p>
        </div>

        {/* FILTER */}
        <div style={topBar}>
          <input
            placeholder="Cari pasien..."
            value={search}
            onChange={(e)=>setSearch(e.target.value)}
            style={searchInput}
          />

          <select value={filterStatus} onChange={(e)=>setFilterStatus(e.target.value)} style={input}>
            <option value="Semua">Semua</option>
            <option value="Proses">Proses</option>
            <option value="Selesai">Selesai</option>
            <option value="Batal">Batal</option>
          </select>

          <button onClick={()=>setShowForm(!showForm)} style={btnPrimary}>
            + Tambah Data
          </button>
        </div>

        {/* FORM */}
        {showForm && (
          <div style={card}>
            <h3 style={{color:"#0d6efd"}}>
              {editId ? "Edit Data" : "Tambah Rawat Jalan"}
            </h3>

            <select
              value={patientId}
              onChange={(e)=>{
                const p = listPasien.find(x => x.id === e.target.value);
                setPatientId(e.target.value);
                setNamaPasien(p?.name || "");
                setNik(p?.nik || "");
              }}
              style={input}
            >
              <option value="">Pilih Pasien</option>
              {listPasien.map(p=>(
                <option key={p.id} value={p.id}>
                  {p.name} - {p.nik}
                </option>
              ))}
            </select>

            <select value={layanan} onChange={(e)=>setLayanan(e.target.value)} style={input}>
              <option value="">Pilih Layanan</option>
              {listLayanan.map((l,i)=>(
                <option key={i}>{l.name}</option>
              ))}
            </select>

            <textarea placeholder="Keluhan" value={keluhan} onChange={(e)=>setKeluhan(e.target.value)} style={input}/>
            <textarea placeholder="Diagnosa" value={diagnosa} onChange={(e)=>setDiagnosa(e.target.value)} style={input}/>
            <textarea placeholder="Catatan" value={catatan} onChange={(e)=>setCatatan(e.target.value)} style={input}/>

            <select value={status} onChange={(e)=>setStatus(e.target.value)} style={input}>
              <option value="Proses">Proses</option>
              <option value="Selesai">Selesai</option>
              <option value="Batal">Batal</option>
            </select>

            <button onClick={simpanData} style={btnPrimary}>
              {editId ? "Update" : "Simpan"}
            </button>
          </div>
        )}

        {/* TABLE */}
        <div style={card}>
          <table style={table}>
            <thead>
              <tr>
                <th style={th}>Nama</th>
                <th style={th}>Layanan</th>
                <th style={th}>Tanggal</th>
                <th style={th}>Status</th>
                <th style={th}>Aksi</th>
              </tr>
            </thead>

            <tbody>
              {filtered.map((d)=>(
                <tr key={d.id} style={{animation:"fadeUp 0.4s ease"}}>
                  <td style={td}>{d.patientName}</td>
                  <td style={td}>{d.service}</td>

                  <td style={td}>
                    {d.date?.toDate?.().toLocaleDateString()}
                  </td>

                  <td style={td}>
                    <span style={{
                      padding:"5px 12px",
                      borderRadius:"20px",
                      background:
                        d.status==="Selesai"?"#198754":
                        d.status==="Batal"?"#dc3545":"#ffc107",
                      color:"white"
                    }}>
                      {d.status}
                    </span>
                  </td>

                  <td style={td}>
                    <button style={btnEdit} onClick={()=>editData(d)}>Edit</button>
                    <button style={btnDelete} onClick={()=>hapusData(d.id)}>Hapus</button>
                    <button style={btnEdit} onClick={()=>setDetail(d)}>Detail</button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* DETAIL */}
        {detail && (
          <div style={card}>
            <h3>{detail.patientName}</h3>
            <p>Keluhan: {detail.keluhan}</p>
            <p>Diagnosa: {detail.diagnosa}</p>
            <p>Catatan: {detail.catatan}</p>
          </div>
        )}

      </div>
    </div>
  );
}

/* STYLE TETAP SAMA (TIDAK DIUBAH) */

/* ===== STYLE (SAMA DASHBOARD) ===== */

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

/* 🔥 TOP BAR */
const topBar = {
  display:"flex",
  gap:"10px",
  flexWrap:"wrap",
  justifyContent:"space-between",
  marginBottom:"25px"
};

const searchInput = {
  padding:"12px",
  width:"260px",
  borderRadius:"12px",
  border:"1px solid #cfe2ff",
  background:"#ffffff", // 🔥 bukan biru pucat
  outline:"none",
  color:"#212529"
};

const btnPrimary = {
  background:"linear-gradient(135deg,#0d6efd,#20c997)",
  color:"white",
  padding:"12px 16px",
  border:"none",
  borderRadius:"12px",
  cursor:"pointer",
  fontWeight:"500"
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
  marginBottom:"10px",
  borderRadius:"12px",
  border:"1px solid #cfe2ff",
  background:"#ffffff", // 🔥 lebih jelas
  outline:"none",
  color:"#212529", // 🔥 teks gelap
  fontWeight:"500"
};

/* 🔥 TABLE */
const table = {
  width:"100%",
  borderCollapse:"separate",
  borderSpacing:"0 10px"
};

const th = {
  padding:"12px",
  textAlign:"left",
  color:"#495057",
  fontSize:"14px"
};

const td = {
  padding:"15px",
  background:"white",
  borderTop:"1px solid #eef2f7",
  borderBottom:"1px solid #eef2f7"
};

/* 🔥 BUTTON */
const btnEdit = {
  background:"#ffc107",
  border:"none",
  padding:"6px 12px",
  borderRadius:"8px",
  marginRight:"5px",
  cursor:"pointer"
};

const btnDelete = {
  background:"#dc3545",
  color:"white",
  border:"none",
  padding:"6px 12px",
  borderRadius:"8px",
  cursor:"pointer"
};

<style>{`

/* 🔥 CARD HOVER */
div[style*="boxShadow"]:hover {
  transform: translateY(-6px);
  box-shadow: 0 20px 40px rgba(0,0,0,0.12);
}

/* 🔥 INPUT FOCUS */
input:focus, textarea:focus, select:focus {
  border-color:#0d6efd;
  box-shadow:0 0 0 3px rgba(13,110,253,0.15);
}

/* 🔥 BUTTON */
button:hover {
  transform: scale(1.05);
  opacity:0.95;
}

/* 🔥 TABLE ROW */
tbody tr {
  transition:0.3s;
}

tbody tr:hover td {
  background:#f8fbff;
  transform:scale(1.01);
}

/* 🔥 STATUS BADGE */
.status {
  padding:6px 14px;
  border-radius:20px;
  font-size:12px;
  font-weight:500;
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