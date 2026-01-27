import { NextResponse } from 'next/server';
import prisma from '@/lib/prisma';

export async function GET() {
  try {
    const categories = await prisma.category.findMany({
      where: { isActive: true },
      orderBy: { name: 'asc' },
      include: {
        _count: {
          select: { services: true },
        },
      },
    });

    return NextResponse.json(categories);
  } catch (error) {
    console.error('Error fetching categories:', error);
    // Return default categories on error
    return NextResponse.json([
      { id: '1', name: 'Design e Criativo', slug: 'design-criativo', description: 'Serviços de design gráfico', icon: 'palette', color: '#8B5CF6', isActive: true, servicesCount: 45 },
      { id: '2', name: 'Desenvolvimento Web', slug: 'desenvolvimento-web', description: 'Sites e sistemas web', icon: 'code', color: '#3B82F6', isActive: true, servicesCount: 62 },
      { id: '3', name: 'Marketing Digital', slug: 'marketing-digital', description: 'SEO e redes sociais', icon: 'chart', color: '#10B981', isActive: true, servicesCount: 38 },
      { id: '4', name: 'Redação e Tradução', slug: 'redacao-traducao', description: 'Conteúdo e tradução', icon: 'pen', color: '#F59E0B', isActive: true, servicesCount: 29 },
      { id: '5', name: 'Vídeo e Animação', slug: 'video-animacao', description: 'Edição e animação', icon: 'video', color: '#EF4444', isActive: true, servicesCount: 21 },
      { id: '6', name: 'Áudio e Música', slug: 'audio-musica', description: 'Produção musical', icon: 'music', color: '#EC4899', isActive: true, servicesCount: 15 },
    ]);
  }
}
