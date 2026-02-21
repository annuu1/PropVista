import { Role } from "@prisma/client";
import crypto from "node:crypto";
import { NextResponse } from "next/server";
import { getSession } from "@/lib/session";

export async function POST(request: Request) {
  const session = await getSession();
  if (!session?.user || session.user.role !== Role.ADMIN) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const formData = await request.formData();
  const files = formData.getAll("files").filter((item): item is File => item instanceof File);

  if (!files.length) {
    return NextResponse.json({ error: "No images uploaded" }, { status: 400 });
  }

  const cloudName = process.env.CLOUDINARY_CLOUD_NAME;
  const apiKey = process.env.CLOUDINARY_API_KEY;
  const apiSecret = process.env.CLOUDINARY_API_SECRET;

  if (!cloudName || !apiKey || !apiSecret) {
    return NextResponse.json({ error: "Cloudinary is not configured in environment variables" }, { status: 500 });
  }

  try {
    const uploaded = [];

    for (const file of files) {
      if (!file.type.startsWith("image/")) {
        return NextResponse.json({ error: `Invalid file type for ${file.name}. Only images are allowed.` }, { status: 400 });
      }

      if (file.size > 8 * 1024 * 1024) {
        return NextResponse.json({ error: `File ${file.name} exceeds 8MB limit.` }, { status: 400 });
      }

      const timestamp = Math.floor(Date.now() / 1000);
      const folder = "propvista/properties";
      const signature = crypto
        .createHash("sha1")
        .update(`folder=${folder}&timestamp=${timestamp}${apiSecret}`)
        .digest("hex");

      const cloudinaryData = new FormData();
      cloudinaryData.append("file", file);
      cloudinaryData.append("api_key", apiKey);
      cloudinaryData.append("timestamp", String(timestamp));
      cloudinaryData.append("folder", folder);
      cloudinaryData.append("signature", signature);

      const response = await fetch(`https://api.cloudinary.com/v1_1/${cloudName}/image/upload`, {
        method: "POST",
        body: cloudinaryData
      });

      const json = await response.json();

      if (!response.ok) {
        return NextResponse.json(
          { error: json?.error?.message || `Failed to upload ${file.name} to Cloudinary` },
          { status: 502 }
        );
      }

      uploaded.push({
        url: json.secure_url as string,
        publicId: json.public_id as string,
        width: json.width as number,
        height: json.height as number,
        format: json.format as string
      });
    }

    return NextResponse.json({ images: uploaded }, { status: 201 });
  } catch {
    return NextResponse.json({ error: "Image upload failed. Please try again." }, { status: 500 });
  }
}
