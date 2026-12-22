import { NextResponse } from "next/server";
import {
  SESSION_COOKIE_NAME,
  SESSION_COOKIE_OPTIONS,
  createSessionToken,
  normalizeEmail,
  normalizePhone,
  readUsers,
  toPublicUser,
  verifyPassword,
} from "@/lib/auth";

export async function POST(req: Request) {
  try {
    const body = (await req.json()) as {
      identifier?: string;
      password?: string;
    };

    const identifier = String(body.identifier ?? "").trim();
    const password = String(body.password ?? "");

    if (!identifier || !password) {
      return NextResponse.json(
        { error: "Please enter your email or phone number and password." },
        { status: 400 }
      );
    }

    const users = readUsers();
    const looksLikeEmail = identifier.includes("@");
    const user = looksLikeEmail
      ? users.find((u) => u.email === normalizeEmail(identifier))
      : users.find((u) => u.phone === normalizePhone(identifier));

    // Strictly block unregistered users from logging in!
    if (!user) {
      return NextResponse.json(
        {
          code: "USER_NOT_FOUND",
          error:
            "Account not found! New users cannot log in directly — please Sign Up first.",
          errorTe:
            "ఖాతా కనుగొనబడలేదు! కొత్త యూజర్లు నేరుగా లాగిన్ అవ్వలేరు — దయచేసి ముందుగా సైన్ అప్ (Sign Up) చేయండి.",
        },
        { status: 404 }
      );
    }

    const ok = verifyPassword(password, user.passwordSalt, user.passwordHash);
    if (!ok) {
      return NextResponse.json(
        {
          code: "INVALID_PASSWORD",
          error: "Incorrect password. Please try again.",
          errorTe: "పాస్‌వర్డ్ తప్పుగా ఉంది. దయచేసి మళ్లీ ప్రయత్నించండి.",
        },
        { status: 401 }
      );
    }

    const token = createSessionToken(user.id);
    const res = NextResponse.json({ user: toPublicUser(user) });
    res.cookies.set(SESSION_COOKIE_NAME, token, SESSION_COOKIE_OPTIONS);
    return res;
  } catch (err) {
    console.error("Login error:", err);
    return NextResponse.json(
      { error: "Unable to log in right now. Please try again." },
      { status: 500 }
    );
  }
}
