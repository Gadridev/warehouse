import dbConnect from "@/lib/mongodb";
import { NextResponse } from "next/server";



export async function GET() {
  try {
    const conn = await dbConnect();

    return NextResponse.json({
      ok: true,
      readyState: conn.connection.readyState, // 1 = connected
      host: conn.connection.host,
      db: conn.connection.name,
    });
  } catch (error) {
    return NextResponse.json(
      {
        ok: false,
        error: error instanceof Error ? error.message : "Unknown error",
      },
      { status: 500 },
    );
  }
}