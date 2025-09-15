import { NextResponse } from "next/server";
import { v2 as cloudinary } from "cloudinary";

// Force Node runtime (Cloudinary SDK needs Node, not Edge)
export const runtime = "nodejs";

cloudinary.config({
  cloud_name: process.env.CLOUDINARY_CLOUD_NAME!,
  api_key: process.env.CLOUDINARY_API_KEY!,
  api_secret: process.env.CLOUDINARY_API_SECRET!,
});

function uploadStream(buffer: Buffer, options: Record<string, any>) {
  return new Promise<{ secure_url: string }>((resolve, reject) => {
    const stream = cloudinary.uploader.upload_stream(options, (error, result) => {
      if (error || !result) return reject(error);
      resolve(result as any);
    });
    stream.end(buffer);
  });
}

export async function POST(req: Request) {
  try {
    const formData = await req.formData();
    const file = formData.get("file") as File | null;
    const folder = (formData.get("folder") as string) || "fluently/challenges";

    if (!file) {
      return NextResponse.json({ error: "No file provided" }, { status: 400 });
    }

    const arrayBuffer = await file.arrayBuffer();
    const buffer = Buffer.from(arrayBuffer);

    const result = await uploadStream(buffer, {
      folder,
      resource_type: "image",     // change to "auto" if you’ll also upload audio from here
      upload_preset: process.env.CLOUDINARY_UPLOAD_PRESET, // optional if using a preset
      // Optional: normalize output
      transformation: [{ fetch_format: "auto", quality: "auto" }],
    });
    console.log(result.secure_url);
    
    return NextResponse.json({ url: result.secure_url });
  } catch (err: any) {
    console.error("Upload error:", err);
    return NextResponse.json({ error: err.message ?? "Upload failed" }, { status: 500 });
  }
}
