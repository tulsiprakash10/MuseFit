import { useState } from "react";

export default function CloudinaryUpload() {
  const [imageUrl, setImageUrl] = useState("");
  const cloudinaryUploadPreset = "musefit_upload";
  const cloudName = "dxyz123abc";

  const uploadImage = async (e) => {
    const file = e.target.files[0];

    const formData = new FormData();
    formData.append("file", file);
    formData.append("upload_preset", cloudinaryUploadPreset);

    const res = await fetch(
      `https://api.cloudinary.com/v1_1/${cloudName}/image/upload`,
      {
        method: "POST",
        body: formData,
      }
    );

    const data = await res.json();
    setImageUrl(data.secure_url);
  };

  return (
    <div style={{ padding: "20px" }}>
      <input type="file" accept="image/*" onChange={uploadImage} />

      {imageUrl && (
        <img
          src={imageUrl}
          alt="uploaded"
          style={{ width: 250, marginTop: 20, borderRadius: 12 }}
        />
      )}
    </div>
  );
}