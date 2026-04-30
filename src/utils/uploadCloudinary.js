export const uploadImage = async (file) => {
    const formData = new FormData();
  
    formData.append("file", file);
    formData.append("upload_preset", "klinik_upload"); // 🔥 dari tadi
    formData.append("folder", "klinik"); // opsional biar rapi
  
    const res = await fetch(
      "https://api.cloudinary.com/v1_1/dedhbncla/image/upload",
      {
        method: "POST",
        body: formData
      }
    );
  
    const data = await res.json();
    return data.secure_url;
  };