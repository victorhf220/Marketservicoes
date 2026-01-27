'use client';

import { useState } from 'react';

interface Service {
  id: string;
  title: string;
  slug: string;
  description: string;
  price: number;
  category: string;
  provider: { name: string };
  status: 'ACTIVE' | 'PAUSED' | 'DRAFT' | 'REJECTED';
  rating: number;
  orders: number;
  createdAt: string;
  thumbnail: string;
}

interface ServicesTableProps {
  onUpdate: () => void;
}

const mockServices: Service[] = [
  {
    id: '1',
    title: 'Design de Logo Profissional',
    slug: 'design-logo-profissional',
    description: 'Criação de logo único e memorável para sua marca',
    price: 299.00,
    category: 'Design',
    provider: { name: 'Maria Santos' },
    status: 'ACTIVE',
    rating: 4.8,
    orders: 45,
    createdAt: '2024-01-15',
    thumbnail: 'https://images.unsplash.com/photo-1626785774573-4b799315345d?w=400',
  },
  {
    id: '2',
    title: 'Desenvolvimento de Site WordPress',
    slug: 'site-wordpress',
    description: 'Sites profissionais e responsivos em WordPress',
    price: 1500.00,
    category: 'Desenvolvimento',
    provider: { name: 'João Silva' },
    status: 'ACTIVE',
    rating: 4.9,
    orders: 23,
    createdAt: '2024-01-10',
    thumbnail: 'https://images.unsplash.com/photo-1467232004584-a241de8bcf5d?w=400',
  },
  {
    id: '3',
    title: 'Redação de Artigos SEO',
    slug: 'redacao-artigos-seo',
    description: 'Artigos otimizados para SEO que convertem',
    price: 150.00,
    category: 'Redação',
    provider: { name: 'Carlos Pereira' },
    status: 'PENDING',
    rating: 0,
    orders: 0,
    createdAt: '2024-01-22',
    thumbnail: 'https://images.unsplash.com/photo-1455390582262-044cdead277a?w=400',
  },
  {
    id: '4',
    title: 'Edição de Vídeo Professional',
    slug: 'edicao-video',
    description: 'Edição de vídeo com efeitos especiais e animações',
    price: 500.00,
    category: 'Vídeo',
    provider: { name: 'Ana Costa' },
    status: 'PAUSED',
    rating: 4.7,
    orders: 18,
    createdAt: '2024-01-08',
    thumbnail: 'https://images.unsplash.com/photo-1536240478700-b869070f9279?w=400',
  },
  {
    id: '5',
    title: 'Marketing Digital Completo',
    slug: 'marketing-digital',
    description: 'Estratégia completa de marketing para seu negócio',
    price: 2000.00,
    category: 'Marketing',
    provider: { name: 'Pedro Oliveira' },
    status: 'REJECTED',
    rating: 0,
    orders: 0,
    createdAt: '2024-01-20',
    thumbnail: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=400',
  },
];

export default function ServicesTable({ onUpdate }: ServicesTableProps) {
  const [services] = useState<Service[]>(mockServices);
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');
  const [selectedService, setSelectedService] = useState<Service | null>(null);

  const filteredServices = services.filter(service => {
    const matchesSearch = service.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                          service.provider.name.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesStatus = statusFilter === 'all' || service.status === statusFilter;
    return matchesSearch && matchesStatus;
  });

  const handleAction = async (serviceId: string, action: string) => {
    try {
      await new Promise(resolve => setTimeout(resolve, 500));
      alert(`${action} realizado para o serviço ${serviceId}`);
      onUpdate();
    } catch (error) {
      console.error('Erro ao executar ação:', error);
    }
  };

  const getStatusBadge = (status: string) => {
    switch (status) {
      case 'ACTIVE':
        return 'bg-green-100 text-green-700';
      case 'PAUSED':
        return 'bg-yellow-100 text-yellow-700';
      case 'PENDING':
        return 'bg-blue-100 text-blue-700';
      case 'REJECTED':
        return 'bg-red-100 text-red-700';
      default:
        return 'bg-gray-100 text-gray-700';
    }
  };

  const getStatusLabel = (status: string) => {
    switch (status) {
      case 'ACTIVE':
        return 'Ativo';
      case 'PAUSED':
        return 'Pausado';
      case 'PENDING':
        return 'Pendente';
      case 'REJECTED':
        return 'Rejeitado';
      default:
        return status;
    }
  };

  return (
    <div className="bg-white rounded-xl shadow-sm border border-gray-200">
      {/* Filters */}
      <div className="p-6 border-b border-gray-200">
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
          <div className="flex-1 max-w-md">
            <div className="relative">
              <input
                type="text"
                placeholder="Buscar serviços..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full px-4 py-2 pl-10 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500"
              />
              <svg className="absolute left-3 top-2.5 w-5 h-5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
              </svg>
            </div>
          </div>
          <select
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
            className="px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500"
          >
            <option value="all">Todos os status</option>
            <option value="ACTIVE">Ativos</option>
            <option value="PENDING">Pendentes</option>
            <option value="PAUSED">Pausados</option>
            <option value="REJECTED">Rejeitados</option>
          </select>
        </div>
      </div>

      {/* Table */}
      <div className="overflow-x-auto">
        <table className="w-full">
          <thead className="bg-gray-50">
            <tr>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Serviço</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Categoria</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Prestador</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Status</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Preço</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Avaliação</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Pedidos</th>
              <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">Ações</th>
            </tr>
          </thead>
          <tbody className="bg-white divide-y divide-gray-200">
            {filteredServices.map((service) => (
              <tr key={service.id} className="hover:bg-gray-50">
                <td className="px-6 py-4">
                  <div className="flex items-center">
                    <div className="w-12 h-12 bg-gray-100 rounded-lg overflow-hidden flex-shrink-0">
                      {service.thumbnail ? (
                        <img src={service.thumbnail} alt={service.title} className="w-full h-full object-cover" />
                      ) : (
                        <div className="w-full h-full flex items-center justify-center">
                          <svg className="w-6 h-6 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
                          </svg>
                        </div>
                      )}
                    </div>
                    <div className="ml-4">
                      <p className="text-sm font-medium text-gray-900 max-w-xs truncate">{service.title}</p>
                      <p className="text-xs text-gray-500 max-w-xs truncate">{service.description}</p>
                    </div>
                  </div>
                </td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                  {service.category}
                </td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                  {service.provider.name}
                </td>
                <td className="px-6 py-4 whitespace-nowrap">
                  <span className={`px-2 py-1 text-xs font-medium rounded-full ${getStatusBadge(service.status)}`}>
                    {getStatusLabel(service.status)}
                  </span>
                </td>
                <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">
                  R$ {service.price.toFixed(2)}
                </td>
                <td className="px-6 py-4 whitespace-nowrap">
                  {service.rating > 0 ? (
                    <div className="flex items-center">
                      <svg className="w-4 h-4 text-yellow-400" fill="currentColor" viewBox="0 0 20 20">
                        <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                      </svg>
                      <span className="ml-1 text-sm text-gray-900">{service.rating.toFixed(1)}</span>
                    </div>
                  ) : (
                    <span className="text-sm text-gray-400">Sem avaliações</span>
                  )}
                </td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                  {service.orders}
                </td>
                <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium">
                  <div className="flex items-center justify-end space-x-2">
                    <button
                      onClick={() => setSelectedService(service)}
                      className="p-1 text-gray-400 hover:text-indigo-600"
                      title="Visualizar"
                    >
                      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
                      </svg>
                    </button>
                    {service.status === 'PENDING' && (
                      <>
                        <button
                          onClick={() => handleAction(service.id, 'Aprovação')}
                          className="p-1 text-gray-400 hover:text-green-600"
                          title="Aprovar"
                        >
                          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                          </svg>
                        </button>
                        <button
                          onClick={() => handleAction(service.id, 'Rejeição')}
                          className="p-1 text-gray-400 hover:text-red-600"
                          title="Rejeitar"
                        >
                          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                          </svg>
                        </button>
                      </>
                    )}
                    <button
                      onClick={() => handleAction(service.id, 'Exclusão')}
                      className="p-1 text-gray-400 hover:text-red-600"
                      title="Excluir"
                    >
                      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                      </svg>
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Empty State */}
      {filteredServices.length === 0 && (
        <div className="text-center py-12">
          <svg className="w-12 h-12 text-gray-300 mx-auto mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
          </svg>
          <p className="text-gray-500">Nenhum serviço encontrado</p>
        </div>
      )}

      {/* Service Detail Modal */}
      {selectedService && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto">
            <div className="p-6 border-b border-gray-200 flex items-center justify-between">
              <h2 className="text-xl font-semibold text-gray-900">Detalhes do Serviço</h2>
              <button onClick={() => setSelectedService(null)} className="p-2 hover:bg-gray-100 rounded-lg">
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
            </div>
            <div className="p-6 space-y-6">
              {selectedService.thumbnail && (
                <div className="h-48 bg-gray-100 rounded-lg overflow-hidden">
                  <img src={selectedService.thumbnail} alt={selectedService.title} className="w-full h-full object-cover" />
                </div>
              )}
              <div>
                <h3 className="text-lg font-semibold text-gray-900">{selectedService.title}</h3>
                <p className="text-gray-600 mt-1">{selectedService.description}</p>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div className="bg-gray-50 p-4 rounded-lg">
                  <p className="text-sm text-gray-500">Preço</p>
                  <p className="text-xl font-bold text-indigo-600">R$ {selectedService.price.toFixed(2)}</p>
                </div>
                <div className="bg-gray-50 p-4 rounded-lg">
                  <p className="text-sm text-gray-500">Status</p>
                  <span className={`px-2 py-1 text-sm font-medium rounded-full ${getStatusBadge(selectedService.status)}`}>
                    {getStatusLabel(selectedService.status)}
                  </span>
                </div>
                <div className="bg-gray-50 p-4 rounded-lg">
                  <p className="text-sm text-gray-500">Prestador</p>
                  <p className="font-medium">{selectedService.provider.name}</p>
                </div>
                <div className="bg-gray-50 p-4 rounded-lg">
                  <p className="text-sm text-gray-500">Categoria</p>
                  <p className="font-medium">{selectedService.category}</p>
                </div>
                <div className="bg-gray-50 p-4 rounded-lg">
                  <p className="text-sm text-gray-500">Avaliação</p>
                  <div className="flex items-center">
                    <svg className="w-4 h-4 text-yellow-400" fill="currentColor" viewBox="0 0 20 20">
                      <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                    </svg>
                    <span className="ml-1">{selectedService.rating > 0 ? selectedService.rating.toFixed(1) : 'N/A'}</span>
                  </div>
                </div>
                <div className="bg-gray-50 p-4 rounded-lg">
                  <p className="text-sm text-gray-500">Total de Pedidos</p>
                  <p className="font-medium">{selectedService.orders}</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
