'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { useAuthStore } from '@/lib/stores/auth.store';
import DashboardSidebar from '@/components/dashboard/DashboardSidebar';
import DashboardHeader from '@/components/dashboard/DashboardHeader';
import OverviewTab from '@/components/dashboard/OverviewTab';
import OrdersTab from '@/components/dashboard/OrdersTab';
import ServicesTab from '@/components/dashboard/ServicesTab';
import SettingsTab from '@/components/dashboard/SettingsTab';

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

type TabType = 'overview' | 'orders' | 'services' | 'settings';

export default function DashboardPage() {
  const router = useRouter();
  const { user, isAuthenticated } = useAuthStore();
  const [activeTab, setActiveTab] = useState<TabType>('overview');
  const [orders, setOrders] = useState<Order[]>([]);
  const [services, setServices] = useState<Service[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!isAuthenticated) {
      router.push('/login');
    } else {
      fetchDashboardData();
    }
  }, [isAuthenticated, router]);

  const fetchDashboardData = async () => {
    setLoading(true);
    try {
      const [ordersRes, servicesRes] = await Promise.all([
        fetch('/api/orders'),
        fetch('/api/services/my'),
      ]);

      const ordersData = await ordersRes.json();
      const servicesData = await servicesRes.json();

      setOrders(ordersData);
      setServices(servicesData);
    } catch (err) {
      setError('Erro ao carregar dados do dashboard');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  if (loading || !user) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-indigo-600 mx-auto"></div>
          <p className="mt-4 text-gray-600">Carregando dashboard...</p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <div className="bg-red-100 text-red-600 p-4 rounded-lg mb-4">
            <p>{error}</p>
          </div>
          <button
            onClick={fetchDashboardData}
            className="bg-indigo-600 text-white px-6 py-2 rounded-lg hover:bg-indigo-700 transition-colors"
          >
            Tentar novamente
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <DashboardHeader user={user} />

      <div className="flex">
        <DashboardSidebar activeTab={activeTab} setActiveTab={setActiveTab} user={user} />

        <main className="flex-1 p-8 ml-64 mt-16">
          <div className="max-w-6xl mx-auto">
            <div className="mb-8">
              <h1 className="text-2xl font-bold text-gray-900">
                Bem-vindo de volta, {user.name?.split(' ')[0]}!
              </h1>
              <p className="text-gray-600 mt-1">
                Aqui está uma visão geral da sua conta
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
              <div className="bg-white rounded-xl shadow-sm p-6 border border-gray-100">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-gray-600">Total de Pedidos</p>
                    <p className="text-2xl font-bold text-gray-900">{orders.length}</p>
                  </div>
                  <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center">
                    <svg className="w-6 h-6 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" /></svg>
                  </div>
                </div>
              </div>

              <div className="bg-white rounded-xl shadow-sm p-6 border border-gray-100">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-gray-600">Pedidos em Andamento</p>
                    <p className="text-2xl font-bold text-gray-900">
                      {orders.filter(o => o.status === 'IN_PROGRESS').length}
                    </p>
                  </div>
                  <div className="w-12 h-12 bg-yellow-100 rounded-full flex items-center justify-center">
                    <svg className="w-6 h-6 text-yellow-600" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
                  </div>
                </div>
              </div>

              <div className="bg-white rounded-xl shadow-sm p-6 border border-gray-100">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-gray-600">Meus Serviços</p>
                    <p className="text-2xl font-bold text-gray-900">{services.length}</p>
                  </div>
                  <div className="w-12 h-12 bg-green-100 rounded-full flex items-center justify-center">
                    <svg className="w-6 h-6 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" /></svg>
                  </div>
                </div>
              </div>

              <div className="bg-white rounded-xl shadow-sm p-6 border border-gray-100">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-gray-600">Serviços Ativos</p>
                    <p className="text-2xl font-bold text-gray-900">
                      {services.filter(s => s.status === 'ACTIVE').length}
                    </p>
                  </div>
                  <div className="w-12 h-12 bg-indigo-100 rounded-full flex items-center justify-center">
                    <svg className="w-6 h-6 text-indigo-600" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" /></svg>
                  </div>
                </div>
              </div>
            </div>

            <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
              <div className="border-b border-gray-200">
                <nav className="flex -mb-px">
                  <button onClick={() => setActiveTab('overview')} className={`px-6 py-4 text-sm font-medium border-b-2 transition-colors ${activeTab === 'overview'? 'border-indigo-600 text-indigo-600' : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300' }`}>Visão Geral</button>
                  <button onClick={() => setActiveTab('orders')} className={`px-6 py-4 text-sm font-medium border-b-2 transition-colors ${activeTab === 'orders' ? 'border-indigo-600 text-indigo-600' : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300' }`}>Meus Pedidos</button>
                  {user.role === 'PROVIDER' && (<button onClick={() => setActiveTab('services')} className={`px-6 py-4 text-sm font-medium border-b-2 transition-colors ${activeTab === 'services'? 'border-indigo-600 text-indigo-600' : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300' }`}>Meus Serviços</button>)}
                  <button onClick={() => setActiveTab('settings')} className={`px-6 py-4 text-sm font-medium border-b-2 transition-colors ${activeTab === 'settings'? 'border-indigo-600 text-indigo-600' : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300' }`}>Configurações</button>
                </nav>
              </div>

              <div className="p-6">
                {activeTab === 'overview' && (<OverviewTab user={user} orders={orders} services={services} />)}
                {activeTab === 'orders' && (<OrdersTab orders={orders} />)}
                {activeTab === 'services' && user.role === 'PROVIDER' && (<ServicesTab services={services} onUpdate={fetchDashboardData} />)}
                {activeTab === 'settings' && (<SettingsTab user={user} onUpdate={fetchDashboardData} />)}
              </div>
            </div>
          </div>
        </main>
      </div>
    </div>
  );
}
