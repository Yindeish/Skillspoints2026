import { NextResponse } from "next/server";

export async function POST() {
  return NextResponse.json(
    {
      msg: "Password reset endpoint is not implemented yet.",
      error: true,
    },
    { status: 501 },
  );
}
