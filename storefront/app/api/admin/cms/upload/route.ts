import { NextResponse } from "next/server";
import { isAuthorizedCmsRequest } from "@/lib/squargraph-control-cms-auth";
import { supabaseAdmin } from "@/lib/supabase-admin";

const imageTypes = new Set(["image/png", "image/jpeg", "image/webp", "image/avif"]);

export const dynamic = "force-dynamic";

export async function POST(request: Request) {
  if (!(await isAuthorizedCmsRequest(request, "media"))) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  try {
    const formData = await request.formData();
    const file = formData.get("file");

    if (!(file instanceof File) || file.size === 0) {
      return NextResponse.json({ error: "No file provided" }, { status: 400 });
    }

    if (!imageTypes.has(file.type)) {
      return NextResponse.json({ error: "Only image files (PNG, JPG, WebP, AVIF) are allowed" }, { status: 400 });
    }

    // Limit to 10MB
    if (file.size > 10 * 1024 * 1024) {
      return NextResponse.json({ error: "Image size must be under 10MB" }, { status: 400 });
    }

    const db = supabaseAdmin();
    const cleanName = file.name.replace(/[^a-zA-Z0-9._-]/g, "_");
    const filePath = `uploads/${crypto.randomUUID()}-${cleanName}`;
    const buffer = Buffer.from(await file.arrayBuffer());

    const { error: uploadError } = await db.storage.from("site-cms").upload(filePath, buffer, {
      contentType: file.type,
      upsert: false,
      cacheControl: "31536000",
    });

    if (uploadError) {
      return NextResponse.json({ error: `Upload failed: ${uploadError.message}` }, { status: 500 });
    }

    const { data: publicData } = db.storage.from("site-cms").getPublicUrl(filePath);

    return NextResponse.json({
      ok: true,
      success: true,
      url: publicData.publicUrl,
      publicUrl: publicData.publicUrl,
      fileName: cleanName,
    });
  } catch (err) {
    return NextResponse.json(
      { error: err instanceof Error ? err.message : "Failed to upload image" },
      { status: 500 }
    );
  }
}
