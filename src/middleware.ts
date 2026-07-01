import { withAuth } from "next-auth/middleware";
import { NextResponse } from "next/server";

export default withAuth(
  function middleware(req) {
    const token = req.nextauth.token;
    const path = req.nextUrl.pathname;

    // /consultant 하위 경로는 admin 또는 consultant 권한 필수
    if (path.startsWith("/consultant")) {
      if (token?.role !== "admin" && token?.role !== "consultant") {
        // 권한이 없으면 일반 대시보드로 리다이렉트
        return NextResponse.redirect(new URL("/dashboard", req.url));
      }
    }
  },
  {
    callbacks: {
      authorized: ({ token }) => !!token, // 세션 토큰 존재 여부만 기본 체크
    },
    pages: {
      signIn: "/login",
    },
  }
);

export const config = {
  // 보호할 경로 목록
  matcher: [
    "/dashboard/:path*",
    "/roadmap/:path*",
    "/consultant/:path*",
  ],
};
