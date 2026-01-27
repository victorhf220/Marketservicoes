"use client";

import { AuthLayout } from '@/components/features/Auth/AuthLayout';
import { LoginForm } from '@/components/features/Auth/LoginForm';

export default function LoginPage() {
  return (
    <AuthLayout
      title="Bem-vindo de volta!"
      subtitle="Entre com sua conta para continuar"
      footerText="Não tem uma conta?"
      footerLinkText="Cadastre-se gratuitamente"
      footerLinkHref="/register"
    >
      <LoginForm />
    </AuthLayout>
  );
}
