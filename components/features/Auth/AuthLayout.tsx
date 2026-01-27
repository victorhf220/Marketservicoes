
import Link from 'next/link';
import { ReactNode } from 'react';

interface AuthLayoutProps {
  children: ReactNode;
  title: string;
  subtitle: string;
  footerText: string;
  footerLinkText: string;
  footerLinkHref: string;
}

export function AuthLayout({
  children,
  title,
  subtitle,
  footerText,
  footerLinkText,
  footerLinkHref,
}: AuthLayoutProps) {
  return (
    <div className="min-h-screen bg-gray-50 flex">
      <div className="flex-1 flex items-center justify-center p-8">
        <div className="w-full max-w-md">
          <Link href="/" className="flex items-center space-x-2 mb-8">
            <div className="w-10 h-10 bg-indigo-600 rounded-lg flex items-center justify-center">
              <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
              </svg>
            </div>
            <span className="text-xl font-bold text-gray-900">ServiceHub</span>
          </Link>

          <div className="mb-8">
            <h1 className="text-3xl font-bold text-gray-900 mb-2">{title}</h1>
            <p className="text-gray-600">{subtitle}</p>
          </div>

          {children}

          <p className="mt-8 text-center text-gray-600">
            {footerText}{' '}
            <Link href={footerLinkHref} className="text-indigo-600 font-medium hover:text-indigo-700">
              {footerLinkText}
            </Link>
          </p>
        </div>
      </div>

      <div className="hidden lg:flex lg:flex-1 bg-indigo-600 items-center justify-center p-12">
        <div className="max-w-lg text-center text-white">
          <div className="w-20 h-20 bg-white/20 rounded-2xl flex items-center justify-center mx-auto mb-8">
            <svg className="w-10 h-10" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
            </svg>
          </div>
          <h2 className="text-3xl font-bold mb-4">Encontre os melhores profissionais</h2>
          <p className="text-indigo-200 text-lg">
            Acesse milhares de serviços de qualidade e contrate os melhores prestadores para suas necessidades.
          </p>
          <div className="mt-8 flex justify-center space-x-8">
            <div>
              <p className="text-4xl font-bold">10K+</p>
              <p className="text-indigo-200 text-sm">Prestadores</p>
            </div>
            <div>
              <p className="text-4xl font-bold">50K+</p>
              <p className="text-indigo-200 text-sm">Serviços</p>
            </div>
            <div>
              <p className="text-4xl font-bold">100K+</p>
              <p className="text-indigo-200 text-sm">Clientes</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
