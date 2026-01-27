"use client";

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { useAuthStore } from '@/lib/stores/auth.store';
import { ChatSidebar } from '@/components/features/Chat/ChatSidebar';
import { EmptyChat } from '@/components/features/Chat/EmptyChat';

export default function MessagesPage() {
  const router = useRouter();
  const { isAuthenticated, user } = useAuthStore();
  const [isClient, setIsClient] = useState(false);

  useEffect(() => {
    setIsClient(true);
  }, []);

  useEffect(() => {
    if (isClient && !isAuthenticated) {
      router.push('/login');
    }
  }, [isClient, isAuthenticated, router]);

  if (!isClient || !isAuthenticated || !user) {
    return <div>Loading...</div>;
  }

  return (
    <div className="flex h-screen bg-gray-50">
      <ChatSidebar userId={user.id} />
      <div className="flex-1 flex items-center justify-center">
        <EmptyChat />
      </div>
    </div>
  );
}
