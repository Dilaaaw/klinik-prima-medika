import { useNavigate } from "react-router-dom";
import { useEffect, useState } from "react";
import { auth, db } from "../firebase/config";
import { onAuthStateChanged, signOut } from "firebase/auth";
import { collection, getDocs } from "firebase/firestore";

// 🔥 SIDEBAR BARU
import Sidebar from "../components/Sidebar";

/* CHART */
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend
} from "chart.js";

import { Bar } from "react-chartjs-2";

ChartJS.register(
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend
);

export default function Dashboard() {

  const navigate = useNavigate();

  const [totalPasien, setTotalPasien] = useState(0);
  const [totalLayanan, setTotalLayanan] = useState(0);
  const [totalRawat, setTotalRawat] = useState(0);
  const [aktivitas, setAktivitas] = useState([]);

  const [chartData, setChartData] = useState(null);
  const [mode, setMode] = useState("harian");

  const [selectedMonth, setSelectedMonth] = useState(new Date().getMonth());
  const [selectedYear, setSelectedYear] = useState(new Date().getFullYear());

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (user) => {
      if (!user) navigate("/login");
    });
    return () => unsubscribe();
  }, []);

  const generateChart = (data) => {
    const result = {};

    data.forEach(item => {
      const date = item.date?.toDate?.();
      if (!date) return;

      if (date.getMonth() !== selectedMonth) return;
      if (date.getFullYear() !== selectedYear) return;

      let key;

      if (mode === "harian") {
        key = date.getDate();
      } else if (mode === "bulanan") {
        key = date.toLocaleDateString("id-ID", { month: "short" });
      } else {
        key = date.getFullYear();
      }

      result[key] = (result[key] || 0) + 1;
    });

    setChartData({
      labels: Object.keys(result),
      datasets: [
        {
          label: "Kunjungan",
          data: Object.values(result),
          backgroundColor: "#0d6efd",
          borderRadius: 6,
          maxBarThickness: 40
        }
      ]
    });
  };

  const ambilData = async () => {
    try {
      const pasien = await getDocs(collection(db, "patients"));
      const layanan = await getDocs(collection(db, "services"));
      const rawat = await getDocs(collection(db, "medicalRecords"));

      setTotalPasien(pasien.size);
      setTotalLayanan(layanan.size);
      setTotalRawat(rawat.size);

      const rawatData = rawat.docs.map(doc => doc.data());

      setAktivitas(rawatData.slice(-5).reverse());

      generateChart(rawatData);

    } catch (error) {
      console.error(error);
    }
  };

  useEffect(() => {
    ambilData();
  }, [mode, selectedMonth, selectedYear]);

  const chartOptions = {
    responsive: true,
    plugins: {
      legend: { display: false },
      tooltip: { backgroundColor: "#0d6efd" }
    },
    scales: {
      y: {
        beginAtZero: true,
        ticks: {
          stepSize: 1,
          precision: 0
        }
      }
    }
  };

  return (
    <div style={container}>

      {/* 🔥 SIDEBAR GLOBAL */}
      <Sidebar />

      {/* CONTENT */}
      <div style={content}>

        <div style={header}>
          <h1 style={title}>Dashboard</h1>
          <p style={sub}>Overview data klinik secara realtime</p>
        </div>

        {/* MODE */}
        <div style={{marginBottom:"10px"}}>
          <button onClick={()=>setMode("harian")} style={btn}>Harian</button>
          <button onClick={()=>setMode("bulanan")} style={btn}>Bulanan</button>
          <button onClick={()=>setMode("tahunan")} style={btn}>Tahunan</button>
        </div>

        {/* FILTER */}
        <div style={{marginBottom:"20px", display:"flex", gap:"10px"}}>
          <select value={selectedMonth} onChange={(e)=>setSelectedMonth(Number(e.target.value))} style={filter}>
            {[...Array(12)].map((_, i)=>(
              <option key={i} value={i}>
                {new Date(0, i).toLocaleString("id-ID", { month: "long" })}
              </option>
            ))}
          </select>

          <select value={selectedYear} onChange={(e)=>setSelectedYear(Number(e.target.value))} style={filter}>
            {[2023,2024,2025,2026].map(y=>(
              <option key={y}>{y}</option>
            ))}
          </select>
        </div>

        {/* STAT */}
        <div style={grid} className="fadeIn">
          <div style={cardBlue}>
            <h2 style={numberBlue}>{totalPasien}</h2>
            <p style={label}>Total Pasien</p>
          </div>

          <div style={cardGreen}>
            <h2 style={numberGreen}>{totalLayanan}</h2>
            <p style={label}>Layanan</p>
          </div>

          <div style={cardSoft}>
            <h2 style={numberYellow}>{totalRawat}</h2>
            <p style={label}>Rawat Jalan</p>
          </div>
        </div>

        {/* GRAFIK */}
        <div style={chartBox}>
          <h3>Statistik Kunjungan</h3>
          {chartData && <Bar data={chartData} options={chartOptions} />}
        </div>

        {/* TABLE */}
        <div style={tableBox}>
          <h3>Aktivitas Terbaru</h3>
          <table style={table}>
            <thead>
              <tr>
                <th style={th}>Nama</th>
                <th style={th}>Layanan</th>
                <th style={th}>Tanggal</th>
              </tr>
            </thead>
            <tbody>
              {aktivitas.map((item, i)=>(
                <tr key={i}>
                  <td style={td}>{item.patientName}</td>
                  <td style={td}>{item.service}</td>
                  <td style={td}>
                    {item.date?.toDate?.().toLocaleDateString() || "-"}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

      </div>
    </div>
  );
}

/* STYLE */
const btn = {
  marginRight:"10px",
  padding:"8px 14px",
  borderRadius:"8px",
  border:"none",
  background:"#e7f1ff",
  color:"#0d6efd",
  fontWeight:"500",
  cursor:"pointer",
  transition:"0.2s"
};

const filter = {
  padding:"10px 12px",
  borderRadius:"10px",
  border:"1px solid #d0d7de",
  background:"#ffffff",
  color:"#212529",
  fontWeight:"500",
  cursor:"pointer",
  outline:"none",
  appearance:"none"
};
const chartBox = {
  marginTop:"20px",
  background:"white",
  padding:"25px",
  borderRadius:"15px",
  boxShadow:"0 10px 30px rgba(0,0,0,0.06)"
};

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
  fontWeight:"700",
  color:"#0d6efd"
};

const sub = {
  color:"#6c757d"
};

const grid = {
  display:"grid",
  gridTemplateColumns:"repeat(auto-fit,minmax(220px,1fr))",
  gap:"20px"
};

/* 🔥 CARD BASE */
const baseCard = {
  padding:"25px",
  borderRadius:"16px",
  background:"white",
  boxShadow:"0 8px 25px rgba(0,0,0,0.06)",
  transition:"0.25s",
  cursor:"pointer"
};

/* 🔥 VARIASI WARNA */
const cardBlue = {
  ...baseCard,
  borderLeft:"5px solid #0d6efd"
};

const cardGreen = {
  ...baseCard,
  borderLeft:"5px solid #20c997"
};

const cardSoft = {
  ...baseCard,
  borderLeft:"5px solid #f59f00"
};

/* 🔥 ANGKA */
const numberBlue = {
  fontSize:"34px",
  color:"#0d6efd",
  marginBottom:"5px"
};

const numberGreen = {
  fontSize:"34px",
  color:"#20c997",
  marginBottom:"5px"
};

const numberYellow = {
  fontSize:"34px",
  color:"#f59f00",
  marginBottom:"5px"
};

const label = {
  color:"#6c757d"
};

/* 🔥 TABLE */
const tableBox = {
  marginTop:"30px",
  background:"white",
  padding:"25px",
  borderRadius:"15px",
  boxShadow:"0 10px 30px rgba(0,0,0,0.05)"
};

const table = {
  width:"100%",
  borderCollapse:"collapse"
};

const th = {
  padding:"12px",
  textAlign:"left",
  borderBottom:"1px solid #eee",
  color:"#495057"
};

const td = {
  padding:"12px",
  borderBottom:"1px solid #f1f1f1"
};
<style>{`

/* 🔥 HOVER CARD */
div[style*="borderLeft"]:hover {
  transform: translateY(-6px);
  box-shadow: 0 15px 35px rgba(0,0,0,0.12);
}

/* 🔥 BUTTON HOVER */
button:hover {
  background:#0d6efd !important;
  color:white !important;
}

/* 🔥 TABLE ROW */
tbody tr:hover {
  background:#f8fbff;
  transition:0.2s;
}

/* 🔥 FADE MASUK */
.fadeIn {
  animation: fadeIn 0.6s ease;
}

@keyframes fadeIn {
  from {opacity:0; transform:translateY(10px);}
  to {opacity:1; transform:translateY(0);}
}
  select {
  transition: 0.2s;
}

select:hover {
  border-color: #0d6efd;
}

select:focus {
  border-color: #0d6efd;
  box-shadow: 0 0 0 3px rgba(13,110,253,0.15);
}

`}</style>