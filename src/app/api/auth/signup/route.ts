import crypto from "node:crypto";
import { NextResponse } from "next/server";
import {
  SESSION_COOKIE_NAME,
  SESSION_COOKIE_OPTIONS,
  createSessionToken,
  hashPassword,
  normalizeEmail,
  normalizePhone,
  readUsers,
  toPublicUser,
  writeUsers,
  type StoredUser,
} from "@/lib/auth";

export async function POST(req: Request) {
  try {
    const body = (await req.json()) as {
      name?: string;
      age?: number | string;
      email?: string;
      phone?: string;
      password?: string;
    };

    const name = String(body.name ?? "").trim();
    const ageNum = Number(body.age);
    const email = normalizeEmail(String(body.email ?? ""));
    const phone = normalizePhone(String(body.phone ?? ""));
    const password = String(body.password ?? "");

    if (name.length < 2) {
      return NextResponse.json(
        { error: "Please enter your full name (at least 2 characters)." },
        { status: 400 }
      );
    }
    if (!Number.isInteger(ageNum) || ageNum < 5 || ageNum > 120) {
      return NextResponse.json(
        { error: "Please enter a valid age between 5 and 120." },
        { status: 400 }
      );
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      return NextResponse.json(
        { error: "Please enter a valid email address." },
        { status: 400 }
      );
    }
    if (phone.length < 10 || phone.length > 15) {
      return NextResponse.json(
        { error: "Please enter a valid phone number (10 to 15 digits)." },
        { status: 400 }
      );
    }
    if (password.length < 6) {
      return NextResponse.json(
        { error: "Password must be at least 6 characters long." },
        { status: 400 }
      );
    }

    const users = readUsers();
    if (users.some((u) => u.email === email)) {
      return NextResponse.json(
        { error: "An account with this email already exists. Please log in instead." },
        { status: 409 }
      );
    }
    if (users.some((u) => u.phone === phone)) {
      return NextResponse.json(
        { error: "An account with this phone number already exists. Please log in instead." },
        { status: 409 }
      );
    }

    const { salt, hash } = hashPassword(password);
    const newUser: StoredUser = {
      id: crypto.randomUUID(),
      name,
      age: ageNum,
      email,
      phone,
      passwordSalt: salt,
      passwordHash: hash,
      createdAt: new Date().toISOString(),
    };

    users.push(newUser);
    writeUsers(users);

    const token = createSessionToken(newUser.id);
    const res = NextResponse.json({ user: toPublicUser(newUser) }, { status: 201 });
    res.cookies.set(SESSION_COOKIE_NAME, token, SESSION_COOKIE_OPTIONS);
    return res;
  } catch (err) {
    console.error("Signup error:", err);
    return NextResponse.json(
      { error: "Unable to create account right now. Please try again." },
      { status: 500 }
    );
  }
}
