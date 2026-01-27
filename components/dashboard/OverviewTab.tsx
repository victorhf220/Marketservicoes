'use client';

import Link from 'next/link';

interface User {
  id: string;
  name: string;
  email: string;
  avatar: string | null;
  role: 'USER' | 'PROVIDER' | 'ADMIN';
  createdAt: string;
}

interface Order {
  id: string;
  serviceTitle: string;
  serviceSlug: string;
  providerName: string;
  status: 'PENDING' | 'IN_PROGRESS' | 'COMPLETED' | 'CANCELLED';
  price: number;
  createdAt: string;
}

interface Service {
  id: string;
  title: string;
  slug: string;
  category: string;
  price: number;
  status: 'ACTIVE' | 'PAUSED' | 'DRAFT';
  orders: number;
  rating: number;
  thumbnail: string;
}

interface OverviewTabProps {
  user: User | null;
  orders: Order[];
  services: Service[];
}

export default function OverviewTab({ user, orders, services }: OverviewTabProps) {
  const recentOrders = orders.slice(0, 5);
  const totalSpent = orders.reduce((sum, order) => sum + order.price, 0);
  const completedOrders = orders.filter(o => o.status === 'COMPLETED').length;

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'COMPLETED':
        return 'bg-green-100 text-green-700';
      case 'IN_PROGRESS':
        return 'bg-yellow-100 text-yellow-700';
      case 'PENDING':
        return 'bg-blue-100 text-blue-700';
      case 'CANCELLED':
        return 'bg-red-100 text-red-700';
      default:
        return 'bg-gray-100 text-gray-700';
    }
  };

  const getStatusLabel = (status: string) => {
    switch (status) {
      case 'COMPLETED':
        return 'Concluído';
      case 'IN_PROGRESS':
        return 'Em Andamento';
      case 'PENDING':
        return 'Pendente';
      case 'CANCELLED':
        return 'Cancelado';
      default:
        return status;
    }
  };

  return (
    <div className="space-y-6">
      {/* User Info Card */}
      <div className="bg-gradient-to-r from-indigo-500 to-purple-600 rounded-xl p-6 text-white">
        <div className="flex items-center space-x-4">
          <div className="w-16 h-16 bg-white/20 rounded-full flex items-center justify-center">
            {user?.avatar ? (
              <img src={user.avatar} alt={user.name} className="w-16 h-16 rounded-full" />
            ) : (
              <span className="text-2xl font-bold">{user?.name?.charAt(0).toUpperCase()}</span>
            )}
          </div>
          <div className="flex-1">
            <h3 className="text-xl font-bold">{user?.name}</h3>
            <p className="text-white/80">{user?.email}</p>
            <p className="text-white/60 text-sm mt-1">
              Membro desde {new Date(user?.createdAt || '').toLocaleDateString('pt-BR')}
            </p>
          </div>
          <div className="text-right">
            <p className="text-3xl font-bold">{completedOrders}</p>
            <p className="text-white/80 text-sm">Pedidos Concluídos</p>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Recent Orders */}
        <div className="bg-gray-50 rounded-xl p-6">
          <div className="flex items-center justify-between mb-4">
            <h4 className="text-lg font-semibold text-gray-900">Pedidos Recentes</h4>
            <Link
              href="/dashboard?tab=orders"
              className="text-sm text-indigo-600 hover:text-indigo-700"
            >
              Ver todos
            </Link>
          </div>

          {recentOrders.length > 0 ? (
            <div className="space-y-3">
              {recentOrders.map((order) => (
                <div
                  key={order.id}
                  className="bg-white rounded-lg p-4 shadow-sm border border-gray-100"
                >
                  <div className="flex items-start justify-between">
                    <div className="flex-1">
                      <p className="font-medium text-gray-900">{order.serviceTitle}</p>
                      <p className="text-sm text-gray-500">por {order.providerName}</p>
                    </div>
                    <span className={`px-2 py-1 text-xs rounded-full ${getStatusColor(order.status)}`}>
                      {getStatusLabel(order.status)}
                    </span>
                  </div>
                  <div className="mt-2 flex items-center justify-between">
                    <span className="text-sm text-gray-500">
                      {new Date(order.createdAt).toLocaleDateString('pt-BR')}
                    </span>
                    <span className="font-semibold text-gray-900">
                      R$ {order.price.toFixed(2)}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="text-center py-8">
              <svg
                className="w-12 h-12 text-gray-300 mx-auto mb-3"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2"
                />
              </svg>
              <p className="text-gray-500">Nenhum pedido ainda</p>
              <Link
                href="/services"
                className="text-indigo-600 text-sm hover:text-indigo-700 mt-2 inline-block"
              >
                Explorar serviços
              </Link>
            </div>
          )}
        </div>

        {/* Stats & Quick Actions */}
        <div className="space-y-6">
          {/* Stats */}
          <div className="bg-gray-50 rounded-xl p-6">
            <h4 className="text-lg font-semibold text-gray-900 mb-4">Resumo Financeiro</h4>
            <div className="grid grid-cols-2 gap-4">
              <div className="bg-white rounded-lg p-4 shadow-sm border border-gray-100">
                <p className="text-sm text-gray-500">Total Gasto</p>
                <p className="text-2xl font-bold text-gray-900">
                  R$ {totalSpent.toFixed(2)}
                </p>
              </div>
              <div className="bg-white rounded-lg p-4 shadow-sm border border-gray-100">
                <p className="text-sm text-gray-500">Total de Pedidos</p>
                <p className="text-2xl font-bold text-gray-900">{orders.length}</p>
              </div>
            </div>
          </div>

          {/* Quick Actions */}
          <div className="bg-gray-50 rounded-xl p-6">
            <h4 className="text-lg font-semibold text-gray-900 mb-4">Ações Rápidas</h4>
            <div className="grid grid-cols-2 gap-3">
              <Link
                href="/services"
                className="flex items-center space-x-2 p-3 bg-white rounded-lg shadow-sm border border-gray-100 hover:shadow-md transition-shadow"
              >
                <svg className="w-5 h-5 text-indigo-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                </svg>
                <span className="text-sm text-gray-700">Buscar Serviços</span>
              </Link>

              {user?.role === 'USER' && (
                <Link
                  href="/become-provider"
                  className="flex items-center space-x-2 p-3 bg-white rounded-lg shadow-sm border border-gray-100 hover:shadow-md transition-shadow"
                >
                  <svg className="w-5 h-5 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                  </svg>
                  <span className="text-sm text-gray-700">Tornar-se Prestador</span>
                </Link>
              )}

              {user?.role === 'PROVIDER' && (
                <Link
                  href="/services/new"
                  className="flex items-center space-x-2 p-3 bg-white rounded-lg shadow-sm border border-gray-100 hover:shadow-md transition-shadow"
                >
                  <svg className="w-5 h-5 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
                  </svg>
                  <span className="text-sm text-gray-700">Novo Serviço</span>
                </Link>
              )}

              <Link
                href="/dashboard?tab=settings"
                className="flex items-center space-x-2 p-3 bg-white rounded-lg shadow-sm border border-gray-100 hover:shadow-md transition-shadow"
              >
                <svg className="w-5 h-5 text-purple-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z" />
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                </svg>
                <span className="text-sm text-gray-700">Configurações</span>
              </Link>
            </div>
          </div>
        </div>
      </div>

      {/* Provider Services Preview */}
      {user?.role === 'PROVIDER' && services.length > 0 && (
        <div className="bg-gray-50 rounded-xl p-6">
          <div className="flex items-center justify-between mb-4">
            <h4 className="text-lg font-semibold text-gray-900">Meus Serviços</h4>
            <Link
              href="/dashboard?tab=services"
              className="text-sm text-indigo-600 hover:text-indigo-700"
            >
              Gerenciar
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {services.slice(0, 3).map((service) => (
              <div
                key={service.id}
                className="bg-white rounded-lg shadow-sm border border-gray-100 overflow-hidden"
              >
                <div className="h-32 bg-gray-200 relative">
                  {service.thumbnail && (
                    <img
                      src={service.thumbnail}
                      alt={service.title}
                      className="w-full h-full object-cover"
                    />
                  )}
                  <span className={`absolute top-2 right-2 px-2 py-1 text-xs rounded-full ${
                    service.status === 'ACTIVE'
                      ? 'bg-green-100 text-green-700'
                      : service.status === 'PAUSED'
                      ? 'bg-yellow-100 text-yellow-700'
                      : 'bg-gray-100 text-gray-700'
                  }`}>
                    {service.status === 'ACTIVE' ? 'Ativo' : service.status === 'PAUSED' ? 'Pausado' : 'Rascunho'}
                  </span>
                </div>
                <div className="p-4">
                  <p className="font-medium text-gray-900 truncate">{service.title}</p>
                  <p className="text-sm text-gray-500">{service.category}</p>
                  <div className="mt-2 flex items-center justify-between">
                    <span className="text-lg font-bold text-indigo-600">
                      R$ {service.price.toFixed(2)}
                    </span>
                    <span className="text-sm text-gray-500">
                      {service.orders} pedidos
                    </span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
