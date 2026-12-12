// middleware.ts
import { routing } from "@/language/i18n/routing";
import { parseJwt } from "@/shared/utlis/jwt.utils";
import createIntlMiddleware from "next-intl/middleware";
import { NextRequest, NextResponse } from "next/server";

// --- [Middleware kiểm tra Admin & Token] ---
// Phân giải accessToken từ cookie, gắn thông tin user vào header và báo hiệu khi sắp hết hạn token.
async function checkAdmin(req: NextRequest): Promise<NextResponse> {
  const accessToken = req.cookies.get("accessToken")?.value;
  const refreshToken = req.cookies.get("refreshToken")?.value;

  if (!accessToken) {
    if (!refreshToken) {
      return NextResponse.redirect(
        new URL("/tai-khoan/dang-nhap", req.nextUrl.origin)
      );
    }

    // Có refreshToken nhưng không có accessToken => cho qua, để FE tự xử lý refresh
    const res = NextResponse.next();
    return res;
  }

  try {
    const payload = parseJwt(accessToken);
    if (!payload.roles || payload.roles.includes("user")) {
      return NextResponse.redirect(new URL("/", req.nextUrl.origin));
    }
  } catch (e) {
    return NextResponse.redirect(
      new URL("/tai-khoan/dang-nhap", req.nextUrl.origin)
    );
  }
  return NextResponse.next();
}

const intlMiddleware = createIntlMiddleware(routing);

export async function middleware(req: NextRequest) {
  const pathname = req.nextUrl.pathname;

  // --- Nếu là route admin ---
  if (pathname.startsWith("/wfourtech")) {
    const adminRes = await checkAdmin(req);

    if (adminRes.status >= 300 && adminRes.status < 400) {
      return adminRes;
    }
  }

  if (pathname.startsWith("/wfourtech")) {
    return NextResponse.next(); // Không xử lý i18n với wfourtech
  }

  return intlMiddleware(req);
}

export const config = {
  matcher: ["/((?!api|trpc|_next|_vercel|.*\\..*).*)"],
};
