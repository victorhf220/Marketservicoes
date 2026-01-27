
import { NextResponse } from 'next/server';
import { getAuth } from '@/lib/auth';
import prisma from '@/lib/prisma';

// GET /api/chat/conversations - Fetch all conversations for the logged-in user
export async function GET(request: Request) {
  try {
    const { session, user } = await getAuth();

    if (!session || !user) {
      return NextResponse.json({ message: 'Unauthorized' }, { status: 401 });
    }

    const conversations = await prisma.conversation.findMany({
      where: {
        participants: {
          some: {
            id: user.id,
          },
        },
      },
      include: {
        participants: {
          select: {
            id: true,
            name: true,
            avatar: true,
          },
        },
        messages: {
          orderBy: {
            createdAt: 'desc',
          },
          take: 1,
        },
      },
      orderBy: {
        updatedAt: 'desc',
      },
    });

    return NextResponse.json(conversations);
  } catch (error) {
    console.error('[CONVERSATIONS_GET]', error);
    return new NextResponse('Internal Error', { status: 500 });
  }
}

// POST /api/chat/conversations - Create a new conversation
export async function POST(request: Request) {
    try {
        const { session, user } = await getAuth();
        const body = await request.json();
        const { recipientId, initialMessage } = body;

        if (!session || !user) {
            return NextResponse.json({ message: 'Unauthorized' }, { status: 401 });
        }

        if (!recipientId || !initialMessage) {
            return new NextResponse('Missing recipientId or initialMessage', { status: 400 });
        }

        if (recipientId === user.id) {
            return new NextResponse('Cannot create a conversation with yourself', { status: 400 });
        }

        // Check if a conversation already exists
        const existingConversation = await prisma.conversation.findFirst({
            where: {
                AND: [
                    { participants: { some: { id: user.id } } },
                    { participants: { some: { id: recipientId } } },
                ]
            }
        });

        if (existingConversation) {
             await prisma.chatMessage.create({
                data: {
                    content: initialMessage,
                    conversationId: existingConversation.id,
                    senderId: user.id,
                }
             });
            return NextResponse.json(existingConversation);
        }

        const newConversation = await prisma.conversation.create({
            data: {
                participants: {
                    connect: [
                        { id: user.id },
                        { id: recipientId },
                    ],
                },
                messages: {
                    create: {
                        content: initialMessage,
                        senderId: user.id,
                    },
                },
            },
            include: {
                participants: {
                    select: {
                        id: true,
                        name: true,
                        avatar: true,
                    },
                },
            },
        });

        return NextResponse.json(newConversation, { status: 201 });

    } catch (error) {
        console.error('[CONVERSATIONS_POST]', error);
        return new NextResponse('Internal Error', { status: 500 });
    }
}
