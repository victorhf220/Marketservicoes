import { NextRequest, NextResponse } from "next/server";
import prisma from "@/lib/prisma";
import { requireAdmin } from "@/lib/auth";

export async function GET(request: NextRequest) {
  try {
    await requireAdmin();

    const { searchParams } = new URL(request.url);
    const type = searchParams.get("type") || "dashboard";

    if (type === "dashboard") {
      const [userCount, serviceCount, orderCount, revenue] = await Promise.all([
        prisma.user.count(),
        prisma.service.count(),
        prisma.order.count(),
        prisma.order.aggregate({ _sum: { totalAmount: true }, where: { paymentStatus: "paid" } }),
      ]);

      const recentOrders = await prisma.order.findMany({
        include: { user: { select: { name: true } }, service: { select: { title: true } } },
        orderBy: { createdAt: "desc" },
        take: 10,
      });

      const pendingServices = await prisma.service.count({ where: { status: "pending" } });

      return NextResponse.json({ stats: { userCount, serviceCount, orderCount, revenue: revenue._sum.totalAmount || 0, pendingServices }, recentOrders });
    }

    if (type === "users") {
      const users = await prisma.user.findMany({
        select: { id: true, name: true, email: true, role: true, isActive: true, createdAt: true },
        orderBy: { createdAt: "desc" },
      });
      return NextResponse.json({ users });
    }

    if (type === "services") {
      const services = await prisma.service.findMany({
        include: { vendor: { select: { name: true } }, category: true },
        orderBy: { createdAt: "desc" },
      });
      return NextResponse.json({ services });
    }

    if (type === "financial") {
      const totalRevenue = await prisma.order.aggregate({ _sum: { totalAmount: true }, where: { paymentStatus: "paid" } });
      const pendingWithdrawals = await prisma.withdrawal.count({ where: { status: "pending" } });
      const transactions = await prisma.payment.findMany({ include: { order: true }, orderBy: { createdAt: "desc" }, take: 50 });
      return NextResponse.json({ stats: { revenue: totalRevenue._sum.totalAmount || 0, pendingWithdrawals }, transactions });
    }

    return NextResponse.json({ error: "Tipo inválido" }, { status: 400 });
  } catch (error) {
    console.error("Admin stats error:", error);
    return NextResponse.json({ error: "Erro ao buscar dados" }, { status: 500 });
  }
}
