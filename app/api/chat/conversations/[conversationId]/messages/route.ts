
import { NextResponse } from 'next/server';
import { getAuth } from '@/lib/auth';
import prisma from '@/lib/prisma';

const MESSAGES_BATCH = 10;

// GET /api/chat/conversations/:conversationId/messages - Fetch messages for a conversation
export async function GET(
  req: Request,
  { params }: { params: { conversationId: string } }
) {
    try {
        const { session, user } = await getAuth();
        const { searchParams } = new URL(req.url);

        const cursor = searchParams.get("cursor");

        if (!session || !user) {
            return new NextResponse("Unauthorized", { status: 401 });
        }

        if (!params.conversationId) {
            return new NextResponse("Conversation ID missing", { status: 400 });
        }

        let messages: any[] = [];

        if (cursor) {
            messages = await prisma.chatMessage.findMany({
                take: MESSAGES_BATCH,
                skip: 1,
                cursor: {
                    id: cursor,
                },
                where: {
                    conversationId: params.conversationId,
                },
                include: {
                    sender: {
                        select: {
                            id: true,
                            name: true,
                            avatar: true,
                        }
                    }
                },
                orderBy: {
                    createdAt: "desc",
                },
            });
        } else {
            messages = await prisma.chatMessage.findMany({
                take: MESSAGES_BATCH,
                where: {
                    conversationId: params.conversationId,
                },
                include: {
                    sender: {
                        select: {
                            id: true,
                            name: true,
                            avatar: true,
                        }
                    }
                },
                orderBy: {
                    createdAt: "desc",
                },
            });
        }

        let nextCursor = null;

        if (messages.length === MESSAGES_BATCH) {
            nextCursor = messages[MESSAGES_BATCH - 1].id;
        }

        return NextResponse.json({
            items: messages,
            nextCursor,
        });

    } catch (error) {
        console.log("[MESSAGES_GET]", error);
        return new NextResponse("Internal Error", { status: 500 });
    }
}


// POST /api/chat/conversations/:conversationId/messages - Send a new message
export async function POST(
  request: Request,
  { params }: { params: { conversationId: string } }
) {
  try {
    const { session, user } = await getAuth();
    const { content } = await request.json();

    if (!session || !user) {
      return NextResponse.json({ message: 'Unauthorized' }, { status: 401 });
    }

    if (!params.conversationId) {
      return new NextResponse('Conversation ID missing', { status: 400 });
    }

    if (!content) {
      return new NextResponse('Content is required', { status: 400 });
    }

    const conversation = await prisma.conversation.findFirst({
        where: {
            id: params.conversationId,
            participants: {
                some: {
                    id: user.id
                }
            }
        }
    });

    if(!conversation) {
        return new NextResponse("Conversation not found or you are not a part of it", { status: 404 });
    }

    const newMessage = await prisma.chatMessage.create({
      data: {
        content,
        conversationId: params.conversationId,
        senderId: user.id,
      },
      include: {
        sender: {
            select: {
                id: true,
                name: true,
                avatar: true,
            }
        }
      },
    });

    // Update the `updatedAt` field of the conversation to trigger sorting
    await prisma.conversation.update({
        where: {
            id: params.conversationId,
        },
        data: {
            updatedAt: new Date(),
        }
    });


    return NextResponse.json(newMessage, { status: 201 });

  } catch (error) {
    console.error('[MESSAGES_POST]', error);
    return new NextResponse('Internal Error', { status: 500 });
  }
}
