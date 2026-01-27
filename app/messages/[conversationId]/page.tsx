
import { redirect } from 'next/navigation';
import { getAuth } from '@/lib/auth';
import { ChatSidebar } from '@/components/features/Chat/ChatSidebar';
import { ChatView } from '@/components/features/Chat/ChatView';
import prisma from '@/lib/prisma';

interface ConversationPageProps {
    params: {
        conversationId: string;
    };
}

export default async function ConversationPage({ params }: ConversationPageProps) {
    const { session, user } = await getAuth();

    if (!session || !user) {
        redirect('/login');
    }

    const conversation = await prisma.conversation.findUnique({
        where: {
            id: params.conversationId,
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
        },
    });

    if (!conversation) {
        redirect('/messages');
    }

    const recipient = conversation.participants.find(p => p.id !== user.id);

    if (!recipient) {
        // Should not happen, but as a fallback
        redirect('/messages');
    }

    return (
        <div className="flex h-screen bg-gray-50">
            <ChatSidebar userId={user.id} />
            <div className="flex-1 flex flex-col">
                <ChatView
                    conversationId={params.conversationId}
                    currentUser={user}
                    recipient={recipient}
                />
            </div>
        </div>
    );
}
