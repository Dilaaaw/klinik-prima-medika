import SliderPengumuman from "../components/SliderPengumuman";

export default function Pengumuman(){

  return(
    <section style={section}>

      <h2 style={title}>
        Informasi & Pengumuman Klinik
      </h2>

      <SliderPengumuman/>

    </section>
  );
}

const section = {
  padding:"60px 20px",
  background:"#f4f9ff"
};

const title = {
  textAlign:"center",
  color:"#0f6b6b",
  marginBottom:"20px"
};