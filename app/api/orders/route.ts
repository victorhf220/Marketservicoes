import { NextRequest, NextResponse } from "next/server";
import prisma from "@/lib/prisma";
import { getServerSession } from "@/lib/auth";
import { generateOrderNumber } from "@/lib/utils";

export async function GET(request: NextRequest) {
  try {
    const session = await getServerSession();
    if (!session) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const { searchParams } = new URL(request.url);
    const status = searchParams.get("status");

    const where: any = { userId: session.userId };
    if (status) where.status = status;

    const orders = await prisma.order.findMany({
      where,
      include: {
        service: { select: { title: true, thumbnail: true } },
        vendor: { select: { name: true } },
        items: { include: { package: true } },
      },
      orderBy: { createdAt: "desc" },
    });

    return NextResponse.json({ orders });
  } catch (error) {
    console.error("Orders error:", error);
    return NextResponse.json({ error: "Erro ao buscar pedidos" }, { status: 500 });
  }
}

export async function POST(request: NextRequest) {
  try {
    const session = await getServerSession();
    if (!session) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const { serviceId, packageId, notes } = await request.json();

    const pkg = await prisma.servicePackage.findUnique({
      where: { id: packageId },
      include: { service: true },
    });

    if (!pkg) {
      return NextResponse.json({ error: "Pacote não encontrado" }, { status: 404 });
    }

    const order = await prisma.order.create({
      data: {
        orderNumber: generateOrderNumber(),
        userId: session.userId,
        serviceId: pkg.service.id,
        totalAmount: pkg.price,
        notes,
        items: {
          create: {
            packageId: pkg.id,
            packageName: pkg.name,
            price: pkg.price,
          },
        },
      },
      include: { items: true },
    });

    return NextResponse.json({ order });
  } catch (error) {
    console.error("Create order error:", error);
    return NextResponse.json({ error: "Erro ao criar pedido" }, { status: 500 });
  }
}
