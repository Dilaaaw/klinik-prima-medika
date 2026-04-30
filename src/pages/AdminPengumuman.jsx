import { useState, useEffect } from "react";
import { db } from "../firebase/config";
import {
  collection,
  addDoc,
  getDocs,
  deleteDoc,
  doc,
  updateDoc
} from "firebase/firestore";
import Swal from "sweetalert2";
import { uploadImage } from "../utils/uploadCloudinary";
import Sidebar from "../components/Sidebar";

import Cropper from "react-easy-crop";
import getCroppedImg from "../utils/cropImage";

export default function AdminPengumuman(){

  const [title,setTitle] = useState("");
  const [file,setFile] = useState(null);
  const [preview,setPreview] = useState(null);
  const [order,setOrder] = useState(0);
  const [data,setData] = useState([]);
  const [editId,setEditId] = useState(null);

  const [crop,setCrop] = useState({x:0,y:0});
  const [zoom,setZoom] = useState(1);
  const [croppedArea,setCroppedArea] = useState(null);

  const onCropComplete = (_, areaPixels)=>{
    setCroppedArea(areaPixels);
  };

  const ambil = async()=>{
    const snap = await getDocs(collection(db,"announcements"));
    let hasil = snap.docs.map(d=>({id:d.id,...d.data()}));
    hasil.sort((a,b)=>(a.order||0)-(b.order||0));
    setData(hasil);
  };

  useEffect(()=>{ ambil(); },[]);

  const handleFile = (e)=>{
    const f = e.target.files[0];
    setFile(f);
    if(f){
      setPreview(URL.createObjectURL(f));
    }
  };

  const simpan = async()=>{

    if(!editId && !file){
      return Swal.fire({
        icon:"warning",
        title:"Oops...",
        text:"Pilih gambar dulu!"
      });
    }
  
    try{
  
      Swal.fire({
        title:"Memproses...",
        allowOutsideClick:false,
        didOpen:()=>Swal.showLoading()
      });
  
      let imageUrl = preview; // 🔥 default pakai lama
  
      // 🔥 hanya upload kalau ada file baru
      if(file){
        let finalImage = file;
  
        if(preview && croppedArea){
          finalImage = await getCroppedImg(preview, croppedArea);
        }
  
        imageUrl = await uploadImage(finalImage);
      }
  
      if(editId){
        await updateDoc(doc(db,"announcements",editId),{
          title,
          image:imageUrl,
          order:Number(order)
        });
  
        Swal.fire({
          icon:"success",
          title:"Berhasil!",
          text:"Data berhasil diupdate"
        });
  
      }else{
  
        await addDoc(collection(db,"announcements"),{
          title,
          image:imageUrl,
          order:Number(order),
          createdAt:new Date()
        });
  
        Swal.fire({
          icon:"success",
          title:"Berhasil!",
          text:"Data berhasil ditambahkan"
        });
      }
  
      // reset
      setTitle("");
      setFile(null);
      setPreview(null);
      setOrder(0);
      setEditId(null);
  
      ambil();
  
    }catch(err){
      console.error(err);
      Swal.fire("Error", "Terjadi kesalahan!", "error");
    }
  };

  const hapus = async(id)=>{

    const result = await Swal.fire({
      title:"Yakin hapus?",
      text:"Data tidak bisa dikembalikan!",
      icon:"warning",
      showCancelButton:true,
      confirmButtonColor:"#dc3545",
      cancelButtonColor:"#6c757d",
      confirmButtonText:"Ya, hapus!",
      cancelButtonText:"Batal"
    });
  
    if(!result.isConfirmed) return;
  
    await deleteDoc(doc(db,"announcements",id));
  
    Swal.fire({
      icon:"success",
      title:"Terhapus!",
      text:"Data berhasil dihapus"
    });
  
    ambil();
  };
  const edit = (d)=>{
    setTitle(d.title || "");
    setOrder(d.order || 0);
    setEditId(d.id);
    setPreview(d.image);
  };

  return (
    <div style={container}>

      <Sidebar />

      <div style={content}>

        <h2>Kelola Slider</h2>

        <div style={form}>

        <input 
  placeholder="Judul"
  value={title}
  onChange={(e)=>setTitle(e.target.value)}
  style={inputStyle}
/>

<input type="file" onChange={handleFile} style={inputStyle} />

<input 
  type="number"
  value={order}
  onChange={(e)=>setOrder(e.target.value)}
  style={inputStyle}
/>

          <input type="file" onChange={handleFile} />

          {/* 🔥 CROP */}
          {preview && (
            <div style={previewFrame}>
              <Cropper
                image={preview}
                crop={crop}
                zoom={zoom}
                aspect={16/6}
                onCropChange={setCrop}
                onZoomChange={setZoom}
                onCropComplete={onCropComplete}
              />
            </div>
          )}


          <button onClick={simpan} style={btn}>
            {editId ? "Update" : "Tambah"}
          </button>

        </div>

        {data.map(d=>(
          <div key={d.id} style={item}>
            <div style={previewFrame}>
              <img src={d.image} style={previewImg}/>
            </div>

            <p>{d.title}</p>

            <button onClick={()=>edit(d)} style={btnEdit}>Edit</button>
            <button onClick={()=>hapus(d.id)} style={btnDelete}>Hapus</button>
          </div>
        ))}

      </div>
    </div>
  );
}
const container = {
  display:"flex",
  minHeight:"100vh",
  background:"linear-gradient(135deg,#f0f7ff,#f7fbff)"
};

const content = {
  flex:1,
  padding:"40px"
};

/* 🔥 FORM */
const form = {
  background:"white",
  padding:"25px",
  borderRadius:"18px",
  marginBottom:"25px",
  boxShadow:"0 10px 30px rgba(0,0,0,0.06)",
  display:"flex",
  flexDirection:"column",
  gap:"12px",
  transition:"0.3s"
};

/* 🔥 INPUT */
const inputStyle = {
  padding:"12px",
  borderRadius:"12px",
  border:"1px solid #cfe2ff",
  outline:"none",
  background:"#fff",
  color:"#212529",
  fontWeight:"500"
};

/* 🔥 PREVIEW */
const previewFrame = {
  width:"100%",
  maxWidth:"900px",
  aspectRatio:"16/6",
  position:"relative",
  borderRadius:"16px",
  overflow:"hidden",
  background:"#f1f6ff",
  border:"1px solid #dce9ff"
};

const previewImg = {
  width:"100%",
  height:"100%",
  objectFit:"cover",
  transition:"0.4s"
};

/* 🔥 BUTTON */
const btn = {
  marginTop:"10px",
  background:"linear-gradient(135deg,#0d6efd,#20c997)",
  color:"#fff",
  border:"none",
  padding:"12px",
  borderRadius:"12px",
  cursor:"pointer",
  fontWeight:"500",
  transition:"0.2s"
};

const btnEdit = {
  background:"#20c997",
  color:"#fff",
  border:"none",
  padding:"6px 12px",
  borderRadius:"8px",
  cursor:"pointer",
  transition:"0.2s"
};

const btnDelete = {
  background:"#dc3545",
  color:"#fff",
  border:"none",
  padding:"6px 12px",
  borderRadius:"8px",
  cursor:"pointer",
  transition:"0.2s"
};

/* 🔥 ITEM LIST */
const item = {
  background:"white",
  padding:"20px",
  borderRadius:"16px",
  marginBottom:"20px",
  boxShadow:"0 10px 25px rgba(0,0,0,0.06)",
  display:"flex",
  flexDirection:"column",
  gap:"10px",
  transition:"0.3s"
};

<style>{`

/* 🔥 CARD HOVER */
div[style*="boxShadow"]:hover {
  transform: translateY(-6px);
  box-shadow: 0 20px 40px rgba(0,0,0,0.12);
}

/* 🔥 BUTTON */
button:hover {
  transform: scale(1.05);
  opacity:0.95;
}

/* 🔥 INPUT FOCUS */
input:focus {
  border-color:#0d6efd;
  box-shadow:0 0 0 3px rgba(13,110,253,0.15);
}

/* 🔥 IMAGE HOVER */
img:hover {
  transform: scale(1.03);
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