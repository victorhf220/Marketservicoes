import { NextRequest, NextResponse } from "next/server";
import bcrypt from "bcryptjs";
import prisma from "@/lib/prisma";

export async function POST(request: NextRequest) {
  try {
    const { name, email, password, role, phone, location } = await request.json();

    const existing = await prisma.user.findUnique({ where: { email } });
    if (existing) {
      return NextResponse.json({ error: "Email já cadastrado" }, { status: 400 });
    }

    const hashedPassword = await bcrypt.hash(password, 12);

    const avatar = `https://randomuser.me/api/portraits/${role === "provider" ? "men" : "women"}/${Math.floor(Math.random() * 99)}.jpg`;

    const user = await prisma.user.create({
      data: {
        name,
        email,
        password: hashedPassword,
        role: role || "client",
        phone,
        location: location || "São Paulo, SP",
        avatar,
      },
    });

    // Create wallet for providers
    if (role === "provider") {
      await prisma.wallet.create({ data: { userId: user.id } });
    }

    return NextResponse.json({
      user: { id: user.id, name: user.name, email: user.email, role: user.role },
    });
  } catch (error) {
    console.error("Register error:", error);
    return NextResponse.json({ error: "Erro ao criar conta" }, { status: 500 });
  }
}
