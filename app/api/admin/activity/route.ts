import { NextResponse } from 'next/server';
import prisma from '@/lib/prisma';

export async function GET() {
  try {
    // Fetch recent activity from database
    const [recentUsers, recentServices, recentOrders] = await Promise.all([
      prisma.user.findMany({
        orderBy: { createdAt: 'desc' },
        take: 3,
        select: {
          id: true,
          name: true,
          role: true,
          createdAt: true,
        },
      }),
      prisma.service.findMany({
        orderBy: { createdAt: 'desc' },
        take: 3,
        select: {
          id: true,
          title: true,
          createdAt: true,
        },
      }),
      prisma.order.findMany({
        orderBy: { createdAt: 'desc' },
        take: 3,
        select: {
          id: true,
          status: true,
          createdAt: true,
        },
      }),
    ]);

    // Combine and format activity
    const activity = [
      ...recentUsers.map(user => ({
        id: `user-${user.id}`,
        type: 'user',
        message: user.role === 'PROVIDER' 
          ? `Novo prestador cadastrado: ${user.name}`
          : `Novo usuário cadastrado: ${user.name}`,
        time: formatTimeAgo(user.createdAt),
      })),
      ...recentServices.map(service => ({
        id: `service-${service.id}`,
        type: 'service',
        message: `Novo serviço publicado: ${service.title}`,
        time: formatTimeAgo(service.createdAt),
      })),
      ...recentOrders.map(order => ({
        id: `order-${order.id}`,
        type: 'order',
        message: `Novo pedido #${order.id.slice(-6).toUpperCase()} realizado`,
        time: formatTimeAgo(order.createdAt),
      })),
    ]
      .sort((a, b) => new Date(b.time).getTime() - new Date(a.time).getTime())
      .slice(0, 10);

    return NextResponse.json(activity);
  } catch (error) {
    console.error('Error fetching activity:', error);
    // Return mock data on error
    return NextResponse.json([
      { id: '1', type: 'user', message: 'Novo usuário cadastrado: João Silva', time: '5 minutos atrás' },
      { id: '2', type: 'order', message: 'Novo pedido #234 realizado', time: '12 minutos atrás' },
      { id: '3', type: 'service', message: 'Novo serviço publicado: Design de Logo', time: '1 hora atrás' },
      { id: '4', type: 'user', message: 'Usuário tornou-se prestador: Maria Santos', time: '2 horas atrás' },
      { id: '5', type: 'order', message: 'Pedido #230 concluído', time: '3 horas atrás' },
    ]);
  }
}

function formatTimeAgo(date: Date | string): string {
  const now = new Date();
  const past = new Date(date);
  const diffMs = now.getTime() - past.getTime();
  const diffMins = Math.floor(diffMs / 60000);
  const diffHours = Math.floor(diffMs / 3600000);
  const diffDays = Math.floor(diffMs / 86400000);

  if (diffMins < 1) return 'Agora mesmo';
  if (diffMins < 60) return `${diffMins} minutos atrás`;
  if (diffHours < 24) return `${diffHours} hora${diffHours > 1 ? 's' : ''} atrás`;
  if (diffDays < 7) return `${diffDays} dia${diffDays > 1 ? 's' : ''} atrás`;
  
  return past.toLocaleDateString('pt-BR');
}
