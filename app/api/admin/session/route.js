import { createHash, timingSafeEqual } from "node:crypto";
import { NextResponse } from "next/server";
import {
  adminSessionCookieName,
  adminSessionDurationSeconds,
  createAdminSessionValue,
  hasValidAdminSession,
} from "../../../lib/admin-session";

function isSameOrigin(request) {
  const origin = request.headers.get("origin");
  const requestHost = request.headers.get("host");
  const requestProtocol = request.headers.get("x-forwarded-proto")?.split(",")[0].trim()
    || new URL(request.url).protocol.slice(0, -1);

  if (!origin) return true;

  try {
    const originUrl = new URL(origin);
    return originUrl.host === requestHost && originUrl.protocol === `${requestProtocol}:`;
  } catch {
    return false;
  }
}

export async function GET(request) {
  const authenticated = hasValidAdminSession(
    request.cookies.get(adminSessionCookieName)?.value,
  );

  return NextResponse.json(
    { authenticated },
    { status: authenticated ? 200 : 401, headers: { "Cache-Control": "no-store" } },
  );
}

export async function POST(request) {
  const configuredPassword = process.env.ADMIN_PASSWORD;

  if (!configuredPassword) {
    return NextResponse.json({ error: "Admin authentication is not configured." }, { status: 503 });
  }

  if (!isSameOrigin(request)) {
    return NextResponse.json({ error: "Forbidden." }, { status: 403 });
  }

  let submittedPassword;
  try {
    submittedPassword = (await request.json()).password;
  } catch {
    return NextResponse.json({ error: "Invalid request." }, { status: 400 });
  }

  if (typeof submittedPassword !== "string") {
    return NextResponse.json({ error: "Invalid credentials." }, { status: 401 });
  }

  const expected = createHash("sha256").update(configuredPassword).digest();
  const received = createHash("sha256").update(submittedPassword).digest();

  if (!timingSafeEqual(received, expected)) {
    return NextResponse.json({ error: "Invalid credentials." }, { status: 401 });
  }

  const expiration = Date.now() + adminSessionDurationSeconds * 1000;
  const response = NextResponse.json({ authenticated: true }, { headers: { "Cache-Control": "no-store" } });
  response.cookies.set(adminSessionCookieName, createAdminSessionValue(expiration), {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "strict",
    path: "/",
    maxAge: adminSessionDurationSeconds,
  });

  return response;
}

export async function DELETE(request) {
  if (!isSameOrigin(request)) {
    return NextResponse.json({ error: "Forbidden." }, { status: 403 });
  }

  const response = NextResponse.json({ authenticated: false }, { headers: { "Cache-Control": "no-store" } });
  response.cookies.set(adminSessionCookieName, "", {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "strict",
    path: "/",
    maxAge: 0,
  });
  return response;
}