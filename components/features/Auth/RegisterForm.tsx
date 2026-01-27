'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { Button } from '@/components/ui/Button';
import { Input } from '@/components/ui/Input';
import { useAuthStore } from '@/lib/stores/auth.store';

export function RegisterForm() {
  const router = useRouter();
  const { login } = useAuthStore();
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: '',
    confirmPassword: '',
    role: 'USER',
  });
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError(null);

    if (formData.password !== formData.confirmPassword) {
      setError('As senhas não coincidem');
      setLoading(false);
      return;
    }

    if (formData.password.length < 8) {
      setError('A senha deve ter pelo menos 8 caracteres');
      setLoading(false);
      return;
    }

    try {
      const response = await fetch('/api/auth/register', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: formData.name,
          email: formData.email,
          password: formData.password,
          role: formData.role,
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        setError(data.message || 'Erro ao criar conta');
        return;
      }

      login(data.user);
      router.push('/dashboard');
    } catch (err) {
      setError('Erro de conexão. Tente novamente.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div>
      {error && (
        <div className="mb-6 p-4 bg-red-50 border border-red-200 rounded-lg text-red-700">
          {error}
        </div>
      )}

      <form onSubmit={handleSubmit} className="space-y-5">
        <Input
          label="Nome completo"
          type="text"
          placeholder="Seu nome completo"
          value={formData.name}
          onChange={(e) => setFormData({ ...formData, name: e.target.value })}
          required
        />

        <Input
          label="E-mail"
          type="email"
          placeholder="seu@email.com"
          value={formData.email}
          onChange={(e) => setFormData({ ...formData, email: e.target.value })}
          required
        />
        
        <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
            Tipo de conta
            </label>
            <div className="grid grid-cols-2 gap-4">
            <button
                type="button"
                onClick={() => setFormData({ ...formData, role: 'USER' })}
                className={`p-4 border-2 rounded-lg text-center transition-colors ${
                formData.role === 'USER'
                    ? 'border-indigo-600 bg-indigo-50'
                    : 'border-gray-200 hover:border-gray-300'
                }`}
            >
                <div className={`w-10 h-10 mx-auto mb-2 rounded-full flex items-center justify-center ${
                formData.role === 'USER' ? 'bg-indigo-600 text-white' : 'bg-gray-100 text-gray-600'
                }`}>
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                </svg>
                </div>
                <p className={`text-sm font-medium ${
                formData.role === 'USER' ? 'text-indigo-600' : 'text-gray-700'
                }`}>
                Cliente
                </p>
                <p className="text-xs text-gray-500 mt-1">Buscar serviços</p>
            </button>
            <button
                type="button"
                onClick={() => setFormData({ ...formData, role: 'PROVIDER' })}
                className={`p-4 border-2 rounded-lg text-center transition-colors ${
                formData.role === 'PROVIDER'
                    ? 'border-indigo-600 bg-indigo-50'
                    : 'border-gray-200 hover:border-gray-300'
                }`}
            >
                <div className={`w-10 h-10 mx-auto mb-2 rounded-full flex items-center justify-center ${
                formData.role === 'PROVIDER' ? 'bg-indigo-600 text-white' : 'bg-gray-100 text-gray-600'
                }`}>
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                </svg>
                </div>
                <p className={`text-sm font-medium ${
                formData.role === 'PROVIDER' ? 'text-indigo-600' : 'text-gray-700'
                }`}>
                Prestador
                </p>
                <p className="text-xs text-gray-500 mt-1">Oferecer serviços</p>
            </button>
            </div>
        </div>

        <Input
          label="Senha"
          type="password"
          placeholder="Mínimo de 8 caracteres"
          value={formData.password}
          onChange={(e) => setFormData({ ...formData, password: e.target.value })}
          required
          minLength={8}
        />

        <Input
          label="Confirmar senha"
          type="password"
          placeholder="••••••••"
          value={formData.confirmPassword}
          onChange={(e) => setFormData({ ...formData, confirmPassword: e.target.value })}
          required
        />

        <div className="flex items-start">
            <input
            type="checkbox"
            id="terms"
            required
            className="w-4 h-4 mt-1 text-indigo-600 border-gray-300 rounded focus:ring-indigo-500"
            />
            <label htmlFor="terms" className="ml-2 text-sm text-gray-600">
            Eu concordo com os{' '}
            <Link href="/terms" className="text-indigo-600 hover:underline">
                Termos de Uso
            </Link>{' '}
            e{' '}
            <Link href="/privacy" className="text-indigo-600 hover:underline">
                Política de Privacidade
            </Link>
            </label>
        </div>

        <Button type="submit" loading={loading} fullWidth>
          Criar conta
        </Button>
      </form>
    </div>
  );
}
