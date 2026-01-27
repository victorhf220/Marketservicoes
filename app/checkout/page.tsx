'use client';

import { useState, useEffect } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import Link from 'next/link';

interface Service {
  id: string;
  title: string;
  slug: string;
  description: string;
  price: number;
  thumbnail: string;
  provider: {
    name: string;
    avatar: string | null;
    rating: number;
    completedOrders: number;
  };
  packages: {
    name: string;
    description: string;
    price: number;
    deliveryTime: number;
  }[];
}

interface CartItem {
  service: Service;
  packageIndex: number;
  quantity: number;
  notes: string;
}

export default function CheckoutPage() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const serviceId = searchParams.get('service');
  const packageIndex = searchParams.get('package');

  const [cart, setCart] = useState<CartItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [processing, setProcessing] = useState(false);
  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState({
    // Billing info
    fullName: '',
    email: '',
    phone: '',
    // Address
    street: '',
    number: '',
    complement: '',
    city: '',
    state: '',
    zipCode: '',
    // Payment
    cardNumber: '',
    cardName: '',
    expiryDate: '',
    cvv: '',
    // Notes
    notes: '',
  });

  useEffect(() => {
    fetchService();
  }, [serviceId]);

  const fetchService = async () => {
    if (!serviceId) {
      setLoading(false);
      return;
    }

    try {
      const response = await fetch(`/api/services/${serviceId}`);
      const service = await response.json();

      if (response.ok) {
        const pkg = service.packages?.[parseInt(packageIndex || '0')] || {
          name: 'Básico',
          description: 'Pacote padrão',
          price: service.price,
          deliveryTime: 7,
        };

        setCart([{
          service,
          packageIndex: parseInt(packageIndex || '0'),
          quantity: 1,
          notes: '',
        }]);
      }
    } catch (error) {
      console.error('Erro ao buscar serviço:', error);
    } finally {
      setLoading(false);
    }
  };

  const updateCartItem = (index: number, field: string, value: any) => {
    setCart(prev => prev.map((item, i) => {
      if (i === index) {
        return { ...item, [field]: value };
      }
      return item;
    }));
  };

  const calculateTotal = () => {
    return cart.reduce((sum, item) => {
      const pkg = item.service.packages?.[item.packageIndex];
      return sum + (pkg?.price || item.service.price) * item.quantity;
    }, 0);
  };

  const handleSubmitOrder = async () => {
    setProcessing(true);

    try {
      const response = await fetch('/api/orders', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          serviceId: cart[0]?.service.id,
          packageIndex: cart[0]?.packageIndex,
          quantity: cart[0]?.quantity,
          notes: cart[0]?.notes,
          billingInfo: formData,
        }),
      });

      const data = await response.json();

      if (response.ok) {
        router.push(`/checkout/success?orderId=${data.order.id}`);
      } else {
        alert(data.message || 'Erro ao criar pedido');
      }
    } catch (error) {
      alert('Erro ao processar pedido. Tente novamente.');
    } finally {
      setProcessing(false);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-indigo-600 mx-auto"></div>
          <p className="mt-4 text-gray-600">Carregando checkout...</p>
        </div>
      </div>
    );
  }

  if (cart.length === 0) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <svg className="w-16 h-16 text-gray-300 mx-auto mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z" />
          </svg>
          <h2 className="text-xl font-semibold text-gray-900 mb-2">Seu carrinho está vazio</h2>
          <p className="text-gray-500 mb-6">Adicione serviços para continuar</p>
          <Link href="/services" className="px-6 py-3 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700">
            Explorar Serviços
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex items-center justify-between">
            <Link href="/" className="flex items-center space-x-2">
              <div className="w-10 h-10 bg-indigo-600 rounded-lg flex items-center justify-center">
                <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                </svg>
              </div>
              <span className="text-xl font-bold text-gray-900">ServiceHub</span>
            </Link>
            <div className="text-sm text-gray-500">
              Checkout Seguro <svg className="w-4 h-4 inline text-green-500" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M5 9V7a5 5 0 0110 0v2a2 2 0 012 2v5a2 2 0 01-2 2H5a2 2 0 01-2-2v-5a2 2 0 012-2zm8-2v2H7V7a3 3 0 016 0z" clipRule="evenodd" />
              </svg>
            </div>
          </div>
        </div>
      </header>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Progress Steps */}
        <div className="mb-8">
          <div className="flex items-center justify-center">
            {[
              { num: 1, label: 'Carrinho' },
              { num: 2, label: 'Pagamento' },
              { num: 3, label: 'Confirmação' },
            ].map((s, i) => (
              <div key={s.num} className="flex items-center">
                <div className={`flex items-center ${step >= s.num ? 'text-indigo-600' : 'text-gray-400'}`}>
                  <div className={`w-8 h-8 rounded-full flex items-center justify-center ${
                    step >= s.num ? 'bg-indigo-600 text-white' : 'bg-gray-200'
                  }`}>
                    {step > s.num ? (
                      <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
                        <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                      </svg>
                    ) : (
                      s.num
                    )}
                  </div>
                  <span className="ml-2 text-sm font-medium hidden sm:inline">{s.label}</span>
                </div>
                {i < 2 && (
                  <div className={`w-12 sm:w-24 h-0.5 mx-4 ${step > s.num ? 'bg-indigo-600' : 'bg-gray-200'}`} />
                )}
              </div>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-6">
            {/* Cart Items */}
            {step === 1 && (
              <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
                <h2 className="text-lg font-semibold text-gray-900 mb-4">Seu Pedido</h2>

                {cart.map((item, index) => (
                  <div key={index} className="border-b border-gray-100 pb-6 mb-6 last:border-0 last:pb-0 last:mb-0">
                    <div className="flex space-x-4">
                      <div className="w-24 h-24 bg-gray-100 rounded-lg overflow-hidden flex-shrink-0">
                        {item.service.thumbnail ? (
                          <img src={item.service.thumbnail} alt={item.service.title} className="w-full h-full object-cover" />
                        ) : (
                          <div className="w-full h-full flex items-center justify-center">
                            <svg className="w-8 h-8 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
                            </svg>
                          </div>
                        )}
                      </div>
                      <div className="flex-1">
                        <h3 className="font-medium text-gray-900">{item.service.title}</h3>
                        <p className="text-sm text-gray-500 mt-1">por {item.service.provider.name}</p>
                        <p className="text-sm text-indigo-600 font-medium mt-2">
                          {item.service.packages?.[item.packageIndex]?.name || 'Pacote Padrão'}
                        </p>
                        <div className="flex items-center space-x-4 mt-4">
                          <div>
                            <label className="text-xs text-gray-500 block">Quantidade</label>
                            <select
                              value={item.quantity}
                              onChange={(e) => updateCartItem(index, 'quantity', parseInt(e.target.value))}
                              className="mt-1 block w-20 px-3 py-2 border border-gray-300 rounded-lg text-sm"
                            >
                              {[1, 2, 3, 4, 5].map(n => (
                                <option key={n} value={n}>{n}</option>
                              ))}
                            </select>
                          </div>
                        </div>
                      </div>
                      <div className="text-right">
                        <p className="text-lg font-bold text-gray-900">
                          R$ {((item.service.packages?.[item.packageIndex]?.price || item.service.price) * item.quantity).toFixed(2)}
                        </p>
                      </div>
                    </div>

                    {/* Notes */}
                    <div className="mt-4">
                      <label className="text-sm text-gray-700 block mb-2">Instruções especiais (opcional)</label>
                      <textarea
                        value={item.notes}
                        onChange={(e) => updateCartItem(index, 'notes', e.target.value)}
                        rows={2}
                        className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500"
                        placeholder="Descreva detalhes específicos do que você precisa..."
                      />
                    </div>
                  </div>
                ))}
              </div>
            )}

            {/* Payment Form */}
            {step === 2 && (
              <>
                {/* Billing Info */}
                <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
                  <h2 className="text-lg font-semibold text-gray-900 mb-4">Informações de Cobrança</h2>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="md:col-span-2">
                      <label className="block text-sm font-medium text-gray-700 mb-1">Nome completo</label>
                      <input
                        type="text"
                        value={formData.fullName}
                        onChange={(e) => setFormData({ ...formData, fullName: e.target.value })}
                        className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500"
                        placeholder="Seu nome"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">E-mail</label>
                      <input
                        type="email"
                        value={formData.email}
                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                        className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500"
                        placeholder="seu@email.com"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">Telefone</label>
                      <input
                        type="tel"
                        value={formData.phone}
                        onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                        className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500"
                        placeholder="(00) 00000-0000"
                      />
                    </div>
                  </div>
                </div>

                {/* Payment Method */}
                <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
                  <h2 className="text-lg font-semibold text-gray-900 mb-4">Forma de Pagamento</h2>
                  
                  <div className="mb-6">
                    <div className="flex space-x-4 mb-4">
                      <label className="flex-1 cursor-pointer">
                        <input type="radio" name="paymentMethod" value="card" defaultChecked className="sr-only peer" />
                        <div className="p-4 border-2 border-indigo-600 rounded-lg peer-checked:border-indigo-600 bg-indigo-50">
                          <div className="flex items-center space-x-3">
                            <svg className="w-6 h-6 text-indigo-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 10h18M7 15h1m4 0h1m-7 4h12a3 3 0 003-3V8a3 3 0 00-3-3H6a3 3 0 00-3 3v8a3 3 0 003 3z" />
                            </svg>
                            <span className="font-medium text-gray-900">Cartão de Crédito</span>
                          </div>
                        </div>
                      </label>
                      <label className="flex-1 cursor-pointer">
                        <input type="radio" name="paymentMethod" value="pix" className="sr-only peer" />
                        <div className="p-4 border-2 border-gray-200 rounded-lg peer-checked:border-indigo-600">
                          <div className="flex items-center space-x-3">
                            <div className="w-8 h-8 bg-green-500 rounded flex items-center justify-center">
                              <span className="text-white font-bold text-sm">PIX</span>
                            </div>
                            <span className="font-medium text-gray-900">PIX</span>
                          </div>
                        </div>
                      </label>
                      <label className="flex-1 cursor-pointer">
                        <input type="radio" name="paymentMethod" value="boleto" className="sr-only peer" />
                        <div className="p-4 border-2 border-gray-200 rounded-lg peer-checked:border-indigo-600">
                          <div className="flex items-center space-x-3">
                            <svg className="w-6 h-6 text-indigo-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                            </svg>
                            <span className="font-medium text-gray-900">Boleto</span>
                          </div>
                        </div>
                      </label>
                    </div>
                  </div>

                  {/* Card Form */}
                  <div className="space-y-4">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">Número do Cartão</label>
                      <input
                        type="text"
                        value={formData.cardNumber}
                        onChange={(e) => setFormData({ ...formData, cardNumber: e.target.value })}
                        className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500"
                        placeholder="0000 0000 0000 0000"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">Nome no Cartão</label>
                      <input
                        type="text"
                        value={formData.cardName}
                        onChange={(e) => setFormData({ ...formData, cardName: e.target.value })}
                        className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500"
                        placeholder="Nome como está no cartão"
                      />
                    </div>
                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">Validade</label>
                        <input
                          type="text"
                          value={formData.expiryDate}
                          onChange={(e) => setFormData({ ...formData, expiryDate: e.target.value })}
                          className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500"
                          placeholder="MM/AA"
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">CVV</label>
                        <input
                          type="text"
                          value={formData.cvv}
                          onChange={(e) => setFormData({ ...formData, cvv: e.target.value })}
                          className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500"
                          placeholder="123"
                        />
                      </div>
                    </div>
                  </div>
                </div>
              </>
            )}

            {/* Navigation */}
            <div className="flex justify-between">
              {step > 1 && (
                <button
                  onClick={() => setStep(step - 1)}
                  className="px-6 py-3 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50"
                >
                  Voltar
                </button>
              )}
              <div className="flex-1" />
              {step < 2 ? (
                <button
                  onClick={() => setStep(step + 1)}
                  className="px-6 py-3 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700"
                >
                  Continuar para Pagamento
                </button>
              ) : (
                <button
                  onClick={handleSubmitOrder}
                  disabled={processing}
                  className="px-8 py-3 bg-green-600 text-white rounded-lg hover:bg-green-700 disabled:opacity-50"
                >
                  {processing ? 'Processando...' : 'Confirmar Pagamento'}
                </button>
              )}
            </div>
          </div>

          {/* Sidebar - Order Summary */}
          <div className="lg:col-span-1">
            <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6 sticky top-8">
              <h2 className="text-lg font-semibold text-gray-900 mb-4">Resumo do Pedido</h2>

              {/* Items */}
              <div className="space-y-4 mb-6">
                {cart.map((item, index) => (
                  <div key={index} className="flex justify-between text-sm">
                    <span className="text-gray-600">
                      {item.service.title.length > 30
                        ? item.service.title.substring(0, 30) + '...'
                        : item.service.title}
                    </span>
                    <span className="font-medium">
                      R$ {((item.service.packages?.[item.packageIndex]?.price || item.service.price) * item.quantity).toFixed(2)}
                    </span>
                  </div>
                ))}
              </div>

              <hr className="my-4" />

              {/* Totals */}
              <div className="space-y-2 mb-6">
                <div className="flex justify-between text-sm">
                  <span className="text-gray-600">Subtotal</span>
                  <span className="font-medium">R$ {calculateTotal().toFixed(2)}</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-gray-600">Taxa de serviço</span>
                  <span className="font-medium">R$ 0,00</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-gray-600">Desconto</span>
                  <span className="font-medium text-green-600">- R$ 0,00</span>
                </div>
                <hr className="my-2" />
                <div className="flex justify-between text-lg font-bold">
                  <span>Total</span>
                  <span className="text-indigo-600">R$ {calculateTotal().toFixed(2)}</span>
                </div>
              </div>

              {/* Security Badge */}
              <div className="bg-gray-50 rounded-lg p-4 text-center">
                <svg className="w-8 h-8 text-green-500 mx-auto mb-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                </svg>
                <p className="text-xs text-gray-600">
                  Pagamento 100% seguro<br />
                  Seus dados estão protegidos
                </p>
              </div>

              {/* Promo Code */}
              <div className="mt-4">
                <label className="block text-sm font-medium text-gray-700 mb-2">Cupom de desconto</label>
                <div className="flex space-x-2">
                  <input
                    type="text"
                    placeholder="Código"
                    className="flex-1 px-3 py-2 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500"
                  />
                  <button className="px-4 py-2 bg-gray-100 text-gray-700 rounded-lg text-sm hover:bg-gray-200">
                    Aplicar
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
