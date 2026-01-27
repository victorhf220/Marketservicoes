'use client';

import { useState, useRef, useEffect } from 'react';
import { Send } from 'lucide-react';
import useSWR from 'swr';
import useSWRInfinite from 'swr/infinite';
import { fetcher } from '@/lib/fetcher';
import { Button } from '@/components/ui/Button';
import { Input } from '@/components/ui/Input';

interface ChatViewProps {
    conversationId: string;
    currentUser: any;
    recipient: any;
}

const getKey = (pageIndex: number, previousPageData: any, conversationId: string) => {
    if (previousPageData && !previousPageData.items.length) return null;
    if (pageIndex === 0) return `/api/chat/conversations/${conversationId}/messages`;
    return `/api/chat/conversations/${conversationId}/messages?cursor=${previousPageData.nextCursor}`;
};

export function ChatView({ conversationId, currentUser, recipient }: ChatViewProps) {
    const [newMessage, setNewMessage] = useState('');
    const messagesEndRef = useRef<HTMLDivElement>(null);

    const { data, error, size, setSize, mutate } = useSWRInfinite(
        (index, prevData) => getKey(index, prevData, conversationId),
        fetcher
    );

    const messages = data ? [].concat(...data.map(page => page.items)) : [];
    const isLoadingInitialData = !data && !error;
    const isLoadingMore = isLoadingInitialData || (size > 0 && data && typeof data[size - 1] === "undefined");
    const isEmpty = data?.[0]?.items.length === 0;
    const isReachingEnd = isEmpty || (data && data[data.length - 1]?.items.length < 10);

    const scrollToBottom = () => {
        messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
    };

    useEffect(() => {
        scrollToBottom();
    }, [messages]);

    const handleSendMessage = async (e: React.FormEvent) => {
        e.preventDefault();
        if (!newMessage.trim()) return;

        const tempId = Date.now().toString();
        const tempMessage = {
            id: tempId,
            content: newMessage,
            createdAt: new Date().toISOString(),
            sender: currentUser,
        };

        mutate(
            (currentData: any) => {
                const newData = [...currentData];
                newData[0].items = [tempMessage, ...newData[0].items];
                return newData;
            },
            false
        );

        setNewMessage('');

        try {
            await fetch(`/api/chat/conversations/${conversationId}/messages`, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ content: newMessage }),
            });
            mutate(); // Re-fetch to get the actual message from server
        } catch (error) {
            console.error("Failed to send message:", error);
            // Handle failed message, maybe show an error icon
        }
    };

    return (
        <div className="flex-1 flex flex-col h-full">
            {/* Chat Header */}
            <div className="p-4 border-b border-gray-200 bg-white flex items-center space-x-3">
                <div className="w-10 h-10 rounded-full bg-gray-200">
                    {recipient.avatar && <img src={recipient.avatar} alt={recipient.name} className="rounded-full w-full h-full object-cover"/>}
                </div>
                <div>
                    <p className="font-semibold text-gray-800">{recipient.name}</p>
                    {/* <p className="text-xs text-green-500">Online</p> */}
                </div>
            </div>

            {/* Chat Body */}
            <div className="flex-1 p-4 overflow-y-auto bg-gray-100/50">
                {isLoadingInitialData ? (
                    <div className="text-center">Carregando mensagens...</div>
                ) : isEmpty ? (
                    <div className="text-center text-gray-500">Inicie a conversa!</div>
                ) : (
                    <div className="space-y-4">
                        {!isReachingEnd && (
                             <div className="text-center">
                                <Button onClick={() => setSize(size + 1)} disabled={isLoadingMore} variant="outline" size="sm">
                                    {isLoadingMore ? 'Carregando...' : 'Carregar mais antigas'}
                                </Button>
                            </div>
                        )}
                        {[...messages].reverse().map((msg) => (
                            <div key={msg.id} className={`flex ${msg.sender.id === currentUser.id ? 'justify-end' : 'justify-start'}`}>
                                <div className={`max-w-xs lg:max-w-md px-4 py-2 rounded-2xl ${msg.sender.id === currentUser.id ? 'bg-indigo-600 text-white' : 'bg-white shadow-sm'}`}>
                                    <p className="text-sm">{msg.content}</p>
                                </div>
                            </div>
                        ))}
                        <div ref={messagesEndRef} />
                    </div>
                )}
            </div>

            {/* Chat Footer */}
            <div className="p-4 bg-white border-t border-gray-200">
                <form onSubmit={handleSendMessage} className="flex items-center space-x-3">
                    <Input
                        type="text"
                        placeholder="Digite sua mensagem..."
                        value={newMessage}
                        onChange={(e) => setNewMessage(e.target.value)}
                        className="flex-1"
                        autoComplete="off"
                    />
                    <Button type="submit" size="icon">
                        <Send className="w-5 h-5" />
                    </Button>
                </form>
            </div>
        </div>
    );
}
