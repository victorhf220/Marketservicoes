import { NextRequest, NextResponse } from "next/server";
import prisma from "@/lib/prisma";

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const slug = searchParams.get("slug");

    if (!slug) {
      return NextResponse.json({ error: "Slug obrigatório" }, { status: 400 });
    }

    const service = await prisma.service.findUnique({
      where: { slug },
      include: {
        vendor: {
          select: { id: true, name: true, avatar: true, bio: true, verified: true, rating: true, reviewCount: true, completedOrders: true, location: true, joinedAt: true },
        },
        category: true,
        packages: true,
        reviews: {
          include: { user: { select: { name: true, avatar: true } } },
          orderBy: { createdAt: "desc" },
          take: 10,
        },
      },
    });

    if (!service) {
      return NextResponse.json({ error: "Serviço não encontrado" }, { status: 404 });
    }

    return NextResponse.json({ service });
  } catch (error) {
    console.error("Service error:", error);
    return NextResponse.json({ error: "Erro ao buscar serviço" }, { status: 500 });
  }
}
