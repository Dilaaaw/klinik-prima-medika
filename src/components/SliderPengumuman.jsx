import { useEffect, useState, useRef } from "react";
import { db } from "../firebase/config";
import { collection, getDocs } from "firebase/firestore";

export default function SliderPengumuman(){

  const [data,setData] = useState([]);
  const [index,setIndex] = useState(0);

  const startX = useRef(0);
  const isDragging = useRef(false);

  // 🔥 AMBIL DATA
  useEffect(()=>{
    const ambil = async()=>{
      try{
        const snap = await getDocs(collection(db,"announcements"));

        let hasil = snap.docs.map(d=>({
          id:d.id,
          ...d.data()
        }));

        hasil.sort((a,b)=>(a.order||0)-(b.order||0));
        setData(hasil);

      }catch(err){
        console.error("ERROR FIREBASE:", err);
      }
    };

    ambil();
  },[]);

  // 🔥 SLIDE FUNCTION (HARUS DI ATAS)
  const nextSlide = ()=>{
    setIndex(prev => (prev + 1) % data.length);
  };

  const prevSlide = ()=>{
    setIndex(prev => (prev - 1 + data.length) % data.length);
  };

  // 🔥 AUTO SLIDE
  useEffect(()=>{
    if(!data || data.length === 0) return;

    const interval = setInterval(()=>{
      nextSlide();
    },4000);

    return ()=>clearInterval(interval);
  },[data]);

  // 🔥 LOADING
  if(!data || data.length === 0){
    return (
      <div style={{textAlign:"center", padding:"50px"}}>
        Tidak ada data slider
      </div>
    );
  }

  const item = data[index] || {};

  // 🔥 DRAG
  const handleStart = (x)=>{
    startX.current = x;
    isDragging.current = true;
  };

  const handleEnd = (x)=>{
    if(!isDragging.current) return;

    const diff = startX.current - x;

    if(diff > 50) nextSlide();
    if(diff < -50) prevSlide();

    isDragging.current = false;
  };

  return(
    <div 
      style={wrap}
      onMouseDown={(e)=>handleStart(e.clientX)}
      onMouseUp={(e)=>handleEnd(e.clientX)}
      onTouchStart={(e)=>handleStart(e.touches[0].clientX)}
      onTouchEnd={(e)=>handleEnd(e.changedTouches[0].clientX)}
    >

      {/* IMAGE */}
      {item.image && (
        <img 
          src={item.image}
          alt="slider"
          style={{
            ...img,
          }}
        />
      )}

      {/* TITLE */}
      {item.title && (
        <div style={overlay}>
          <h2>{item.title}</h2>
        </div>
      )}

      {/* ARROW */}
      <button style={arrowLeft} onClick={prevSlide}>‹</button>
      <button style={arrowRight} onClick={nextSlide}>›</button>
      {data.map((_,i)=>(
    <span 
      key={i}
      style={{
        ...dot,
        transform: i === index ? "scale(1.3)" : "scale(1)",
        opacity: i === index ? 1 : 0.4
      }}
    />
  ))}
    </div>
    
  );
}

/* STYLE */



const wrap = {
  maxWidth:"1100px",
  margin:"20px auto",
  borderRadius:"20px",
  overflow:"hidden",
  position:"relative",
  cursor:"grab",
  aspectRatio:"16/6",
  boxShadow:"0 20px 60px rgba(0,0,0,0.25)",
  background:"linear-gradient(135deg, #0f6b6b, #0a4f4f)"
};

const img = {
  width:"100%",
  height:"100%",
  objectFit:"cover",
  objectPosition:"center",
  animation:"zoomSlide 6s ease-in-out infinite alternate",
  transition:"transform 0.5s ease"
};

const overlay = {
  position:"absolute",
  bottom:0,
  width:"100%",
  padding:"25px",
  background:"linear-gradient(180deg, rgba(0,0,0,0) 0%, rgba(0,0,0,0.8) 100%)",
  color:"white",
  backdropFilter:"blur(3px)"
};

const arrowBase = {
  position:"absolute",
  top:"50%",
  transform:"translateY(-50%)",
  background:"rgba(0,0,0,0.4)",
  color:"white",
  border:"none",
  width:"45px",
  height:"45px",
  borderRadius:"50%",
  fontSize:"28px",
  cursor:"pointer"
};

const arrowLeft = { ...arrowBase, left:"15px" };
const arrowRight = { ...arrowBase, right:"15px" };


const dot = {
  width:"8px",
  height:"8px",
  borderRadius:"50%",
  background:"white",
  transition:"0.3s"
};