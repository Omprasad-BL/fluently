// export async function uploadToCloudinary(file: File, folder?: string) {
//   const fd = new FormData();
//   fd.append("file", file);
//   if (folder) fd.append("folder", folder);

//   const res = await fetch("/api/upload", {
//     method: "POST",
//     body: fd,
//   });

//   if (!res.ok) {
//     const msg = await res.text();
//     throw new Error(msg || "Upload failed");
//   }

//   const data = await res.json();
//   return data.url as string;
// }


// lib/cloudinary.ts
export async function uploadToCloudinary(file: File) {
  const formData = new FormData();
  formData.append("file", file);
  formData.append("upload_preset", "fluently"); // unsigned preset
  formData.append("folder", "FluentlyMedia");   // organize in folder

  const res = await fetch(
    `https://api.cloudinary.com/v1_1/${process.env.NEXT_PUBLIC_CLOUDINARY_CLOUD_NAME}/upload`,
    {
      method: "POST",
      body: formData,
    }
  );

  const data = await res.json();
  if (!res.ok) {
    throw new Error(data.error?.message || "Cloudinary upload failed");
  }

  return data.secure_url; // URL you can save in DB
}
