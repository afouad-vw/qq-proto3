// Test double for the admin system's intake, used only by the browser tests (MOCK_INTAKE=true).
import { NextResponse } from "next/server";
export async function POST() {
  if (process.env.MOCK_INTAKE !== "true") return NextResponse.json({ error: "Not found" }, { status: 404 });
  return NextResponse.json({ ref: "req_test" });
}
