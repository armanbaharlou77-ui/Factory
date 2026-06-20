import { NextResponse } from "next/server";

const SESSION_COOKIE_NAME = "factory_admin_session";

export function middleware(request) {
  const { pathname } = request.nextUrl;
  const sessionPhone = request.cookies.get(SESSION_COOKIE_NAME)?.value;

  if (pathname.startsWith("/admin")) {
    if (!sessionPhone) {
      const loginUrl = new URL("/login", request.url);
      loginUrl.searchParams.set("next", pathname);
      return NextResponse.redirect(loginUrl);
    }
    return NextResponse.next();
  }

  if (pathname === "/login" && sessionPhone) {
    return NextResponse.redirect(new URL("/admin", request.url));
  }

  return NextResponse.next();
}

export const config = {
  matcher: ["/admin/:path*", "/login"],
};
