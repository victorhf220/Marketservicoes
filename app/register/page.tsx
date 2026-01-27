"use client";

import { AuthLayout } from '@/components/features/Auth/AuthLayout';
import { RegisterForm } from '@/components/features/Auth/RegisterForm';

export default function RegisterPage() {
  return (
    <AuthLayout
      title="Crie sua conta"
      subtitle="Preencha os dados abaixo para começar"
      footerText="Já tem uma conta?"
      footerLinkText="Entre aqui"
      footerLinkHref="/login"
    >
      <RegisterForm />
    </AuthLayout>
  );
}
