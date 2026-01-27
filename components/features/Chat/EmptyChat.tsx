
import { MessageCircle } from 'lucide-react';

export function EmptyChat() {
  return (
    <div className="text-center p-8">
        <div className="w-20 h-20 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
            <MessageCircle className="w-10 h-10 text-gray-400" />
        </div>
        <h2 className="text-xl font-semibold text-gray-700">Selecione uma conversa</h2>
        <p className="text-gray-500 mt-2">Comece a conversar com seus clientes e prestadores.</p>
    </div>
  );
}
