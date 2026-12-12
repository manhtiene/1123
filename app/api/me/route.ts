import { parseJwt } from "@/shared/utlis/jwt.utils";
import { NextRequest, NextResponse } from "next/server";

export async function GET(req: NextRequest) {
  //   const token = req.cookies.get("accessToken")?.value;
  const token = req.cookies.get("accessToken")?.value;

  if (!token) {
    return NextResponse.json({ isAuthenticated: false }, { status: 401 });
  }

  try {
    // const payload = parseJwt(token);
    const payload = parseJwt(token);

    const now = Math.floor(Date.now() / 1000);
    const expiresIn = payload.exp - now;
    const needRefresh = expiresIn < 120;

    return NextResponse.json({
      isAuthenticated: true,
      email: payload.email,
      roles: payload.roles,
      needRefresh,
    });
  } catch (e) {
    return NextResponse.json({ isAuthenticated: false }, { status: 401 });
  }
}
