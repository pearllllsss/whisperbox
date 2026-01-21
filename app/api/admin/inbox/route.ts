import { NextResponse } from "next/server";
import { supabaseServer } from "@/app/lib/supabaseServer";

export async function GET(req: Request) {
  const key = new URL(req.url).searchParams.get("key");

  if (!key || key !== process.env.ADMIN_KEY) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const supabase = supabaseServer();

  const { data, error } = await supabase
    .from("confessions")
    .select("id, content, status, created_at")
    .order("created_at", { ascending: false })
    .limit(200);

  if (error) {
    return NextResponse.json({ error: "Database error." }, { status: 500 });
  }

  return NextResponse.json({ data });
}
