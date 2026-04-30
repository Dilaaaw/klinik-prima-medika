export default function Galeri() {
    return (
      <section id="galeri" style={{padding:"50px"}}>
        <h2 style={{textAlign:"center"}}>Galeri</h2>
  
        <div style={{
          display:"grid",
          gridTemplateColumns:"repeat(auto-fit,minmax(250px,1fr))",
          gap:"20px"
        }}>
          <div style={{height:"150px", background:"#ddd"}}></div>
          <div style={{height:"150px", background:"#ddd"}}></div>
          <div style={{height:"150px", background:"#ddd"}}></div>
        </div>
      </section>
    );
  }