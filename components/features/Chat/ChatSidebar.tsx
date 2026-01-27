'use client';

import { useEffect, useState } from 'react';
import { useRouter, useParams } from 'next/navigation';
import Link from 'next/link';
import useSWR from 'swr';
import { fetcher } from '@/lib/fetcher';

interface Conversation {
    id: string;
    participants: {
        id: string;
        name: string;
        avatar: string | null;
    }[];
    messages: {
        content: string;
        createdAt: string;
    }[];
}

export function ChatSidebar({ userId }: { userId: string }) {
    const router = useRouter();
    const params = useParams();
    const { data: conversations, error } = useSWR<Conversation[]>('/api/chat/conversations', fetcher, { refreshInterval: 5000 });

    const getRecipient = (conversation: Conversation) => {
        return conversation.participants.find(p => p.id !== userId);
    };

    if (error) return <div>Falha ao carregar conversas.</div>;
    if (!conversations) return <div>Carregando...</div>;

    return (
        <div className="w-80 border-r border-gray-200 bg-white h-full flex flex-col">
            <div className="p-4 border-b border-gray-200">
                <h2 className="text-xl font-bold">Mensagens</h2>
            </div>
            <div className="flex-1 overflow-y-auto">
                {conversations.length === 0 ? (
                    <div className="p-4 text-center text-gray-500">
                        Nenhuma conversa encontrada.
                    </div>
                ) : (
                    <ul>
                        {conversations.map((conv) => {
                            const recipient = getRecipient(conv);
                            if (!recipient) return null;

                            return (
                                <li key={conv.id}>
                                    <Link href={`/messages/${conv.id}`}>
                                        <div className={`p-4 border-b border-gray-200 cursor-pointer ${params.conversationId === conv.id ? 'bg-indigo-50' : 'hover:bg-gray-50'}`}>
                                            <div className="flex items-center space-x-3">
                                                <div className="w-12 h-12 rounded-full bg-gray-200 flex-shrink-0">
                                                    {recipient.avatar && <img src={recipient.avatar} alt={recipient.name} className="rounded-full w-full h-full object-cover"/>}
                                                </div>
                                                <div className="flex-1 min-w-0">
                                                    <p className="text-sm font-medium text-gray-900 truncate">{recipient.name}</p>
                                                    <p className="text-sm text-gray-500 truncate">
                                                        {conv.messages[0]?.content || 'Inicie a conversa'}
                                                    </p>
                                                </div>
                                            </div>
                                        </div>
                                    </Link>
                                </li>
                            );
                        })}
                    </ul>
                )}
            </div>
        </div>
    );
}
