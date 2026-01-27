import { NextResponse } from 'next/server';
import prisma from '@/lib/prisma';

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { fullName, email, phone, profession, experience, skills, portfolio, serviceTitle, serviceCategory, serviceDescription, servicePrice, deliveryTime } = body;

    // Validate required fields
    if (!fullName || !email || !serviceTitle || !serviceCategory || !serviceDescription || !servicePrice) {
      return NextResponse.json(
        { message: 'Por favor, preencha todos os campos obrigatórios' },
        { status: 400 }
      );
    }

    // Check if email already exists
    const existingUser = await prisma.user.findUnique({
      where: { email },
    });

    let userId;

    if (existingUser) {
      // Update existing user to provider
      await prisma.user.update({
        where: { id: existingUser.id },
        data: {
          role: 'PROVIDER',
          phone,
        },
      });
      userId = existingUser.id;
    } else {
      // Create new user as provider
      const newUser = await prisma.user.create({
        data: {
          name: fullName,
          email,
          phone,
          password: '', // Will be set via email verification
          role: 'PROVIDER',
        },
      });
      userId = newUser.id;
    }

    // Create the service as pending approval
    const category = await prisma.category.findFirst({
      where: { slug: serviceCategory },
    });

    const slug = serviceTitle
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/(^-|-$)/g, '') + '-' + Date.now().toString(36);

    const service = await prisma.service.create({
      data: {
        title: serviceTitle,
        slug,
        description: serviceDescription,
        price: parseFloat(servicePrice),
        deliveryTime: parseInt(deliveryTime) || 7,
        revisionLimit: 3,
        userId,
        categoryId: category?.id || '1',
        status: 'PENDING', // Requires admin approval
      },
    });

    // Create provider application record
    await prisma.providerApplication.create({
      data: {
        userId,
        profession,
        experience,
        skills: skills || [],
        portfolio: portfolio || '',
        serviceId: service.id,
        status: 'PENDING',
      },
    });

    return NextResponse.json({
      message: 'Aplicação enviada com sucesso! Aguarde aprovação.',
      serviceId: service.id,
    });
  } catch (error) {
    console.error('Provider application error:', error);
    return NextResponse.json(
      { message: 'Erro ao processar aplicação. Tente novamente.' },
      { status: 500 }
    );
  }
}
