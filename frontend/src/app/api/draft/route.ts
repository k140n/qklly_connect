import { draftMode } from "next/headers";
import { redirect } from "next/navigation";
import { NextRequest, NextResponse } from "next/server";

export async function GET(req: NextRequest) {
  const { searchParams } = new URL(req.url);
  const secret = searchParams.get("secret");
  const slug = searchParams.get("slug") || "/";
  const expected = process.env.DRAFT_SECRET || "qklly-draft-secret";

  if (secret !== expected) {
    return NextResponse.json({ error: "Invalid draft secret" }, { status: 401 });
  }

  const draft = await draftMode();
  draft.enable();

  const target = slug === "home" || slug === "/" ? "/" : `/${slug.replace(/^\/+/, "")}`;
  redirect(target);
}

