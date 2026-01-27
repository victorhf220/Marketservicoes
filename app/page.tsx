"use client";
import { useEffect, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { Search, Shield, Star, Users, Clock, ArrowRight, Zap, Award } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import ServiceCard from "@/components/features/ServiceCard";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";

export default function HomePage() {
  const [featuredServices, setFeaturedServices] = useState<any[]>([]);
  const [categories, setCategories] = useState<any[]>([]);

  useEffect(() => {
    async function fetchData() {
      const [servicesRes, categoriesRes] = await Promise.all([
        fetch("/api/services?featured=true"),
        fetch("/api/admin/categories"),
      ]);
      const services = await servicesRes.json();
      const cats = await categoriesRes.json();
      setFeaturedServices(services.services || []);
      setCategories(cats.categories || []);
    }
    fetchData();
  }, []);

  const stats = [
    { icon: Users, value: "50K+", label: "Usuários cadastrados" },
    { icon: Star, value: "25K+", label: "Serviços realizados" },
    { icon: Award, value: "2K+", label: "Prestadores verificados" },
    { icon: Clock, value: "4.9", label: "Avaliação média" },
  ];

  const testimonials = [
    { name: "Marina Santos", role: "Cliente", avatar: "https://randomuser.me/api/portraits/women/32.jpg", rating: 5, comment: "Encontrei um eletricista excelente pelo ServiceMarket. Trabalho rápido e limpo!" },
    { name: "Roberto Almeida", role: "Prestador", avatar: "https://randomuser.me/api/portraits/men/45.jpg", rating: 5, comment: "Como prestador, a plataforma me ajudou a tripled minha clientela." },
    { name: "Carla Mendes", role: "Cliente", avatar: "https://randomuser.me/api/portraits/women/68.jpg", rating: 5, comment: "Precisei de uma mudança urgente e encontrei profissionais no mesmo dia!" },
  ];

  return (
    <div className="min-h-screen">
      <Navbar />
      <section className="relative bg-gradient-to-br from-primary-600 via-primary-700 to-primary-800 text-white overflow-hidden">
        <div className="absolute inset-0 opacity-30 bg-[url('data:image/svg+xml,%3Csvg width=%2260%22 height=%2260%22 viewBox=%220 0 60 60%22 xmlns=%22http://www.w3.org/2000/svg%22%3E%3Cg fill=%22none%22 fill-rule=%22evenodd%22%3E%3Cg fill=%22%23ffffff%22 fill-opacity=%220.05%22%3E%3Cpath d=%22M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z%22/%3E%3C/g%3E%3C/g%3E%3C/svg%3E')]"></div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 lg:py-32 relative">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="space-y-8">
              <Badge variant="secondary">🎉 Plataforma completa de serviços</Badge>
              <h1 className="font-heading text-4xl lg:text-6xl font-bold leading-tight">Encontre os melhores <br /><span className="text-accent-400">prestadores de serviços</span></h1>
              <p className="text-lg text-primary-100 max-w-xl">Conecte-se com profissionais qualificados para suas necessidades. Qualidade garantida, segurança total e suporte 24/7.</p>
              <div className="bg-white rounded-2xl p-2 shadow-xl max-w-xl">
                <div className="flex gap-2">
                  <input type="text" placeholder="O que você precisa hoje?" className="flex-1 pl-4 pr-4 py-4 text-gray-900 placeholder-gray-400 focus:outline-none" />
                  <Link href="/search"><Button size="lg">Buscar</Button></Link>
                </div>
              </div>
              <div className="flex flex-wrap gap-2 text-sm text-primary-200">
                <span>Popular:</span>
                <Link href="/search?category=limpeza" className="hover:text-white">Limpeza</Link>
                <span>•</span>
                <Link href="/search?category=eletrica" className="hover:text-white">Elétrica</Link>
                <span>•</span>
                <Link href="/search?category=encanamento" className="hover:text-white">Encanamento</Link>
              </div>
            </div>
            <div className="hidden lg:block relative">
              <div className="relative w-full h-[500px]">
                <Image src="https://images.unsplash.com/photo-1581578731548-c64695cc6952?w=800" alt="Serviços" fill className="object-cover rounded-3xl shadow-2xl" />
                <div className="absolute -left-8 top-1/2 -translate-y-1/2 bg-white rounded-xl p-4 shadow-xl animate-fade-in"><div className="flex items-center gap-3"><div className="w-10 h-10 bg-secondary-100 rounded-full flex items-center justify-center"><Shield size={20} className="text-secondary-600" /></div><div><p className="text-sm font-medium text-gray-900">100% Seguro</p><p className="text-xs text-gray-500">Pagamento protegido</p></div></div></div>
                <div className="absolute -right-4 bottom-12 bg-white rounded-xl p-4 shadow-xl">
                  <div className="flex items-center gap-3"><div className="flex -space-x-2"><Image src="https://randomuser.me/api/portraits/women/1.jpg" alt="" width={32} height={32} className="rounded-full border-2 border-white" /><Image src="https://randomuser.me/api/portraits/men/2.jpg" alt="" width={32} height={32} className="rounded-full border-2 border-white" /><Image src="https://randomuser.me/api/portraits/women/3.jpg" alt="" width={32} height={32} className="rounded-full border-2 border-white" /></div><div><div className="flex items-center gap-1"><Star size={14} className="text-accent-500 fill-current" /><span className="text-sm font-medium text-gray-900">4.9</span></div><p className="text-xs text-gray-500">+10k avaliações</p></div></div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-white py-12 border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">{stats.map((stat) => (<div key={stat.label} className="text-center"><div className="inline-flex items-center justify-center w-14 h-14 bg-primary-50 rounded-2xl mb-4"><stat.icon size={28} className="text-primary-600" /></div><p className="text-3xl font-bold text-gray-900">{stat.value}</p><p className="text-gray-500 mt-1">{stat.label}</p></div>))}</div>
        </div>
      </section>

      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12"><h2 className="font-heading text-3xl font-bold text-gray-900 mb-4">Categorias Populares</h2><p className="text-gray-600">Encontre rapidamente o que precisa navegando pelas categorias mais procuradas</p></div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">{categories.slice(0, 8).map((cat: any) => (<Link key={cat.id} href={`/search?category=${cat.id}`}><Card hover className="flex flex-col items-center text-center p-6 h-full"><div className="w-16 h-16 bg-primary-50 rounded-2xl flex items-center justify-center mb-4 text-3xl">{getCategoryEmoji(cat.icon)}</div><h3 className="font-heading font-semibold text-gray-900">{cat.name}</h3></Card></Link>))}</div>
        </div>
      </section>

      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between mb-12"><div><h2 className="font-heading text-3xl font-bold text-gray-900 mb-2">Serviços em Destaque</h2><p className="text-gray-600">Os melhores serviços selecionados para você</p></div><Link href="/search?featured=true" className="hidden md:flex items-center gap-2 text-primary-600 hover:text-primary-700 font-medium">Ver todos <ArrowRight size={18} /></Link></div>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">{featuredServices.slice(0, 6).map((service: any) => (<ServiceCard key={service.id} service={service} />))}</div>
          <div className="text-center mt-8 md:hidden"><Link href="/search?featured=true"><Button variant="outline">Ver todos os serviços</Button></Link></div>
        </div>
      </section>

      <section className="py-16 bg-primary-600">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="font-heading text-3xl font-bold text-white mb-4">Está pronto para encontrar seu profissional?</h2><p className="text-primary-100 mb-8">Junte-se a milhares de clientes satisfeitos.</p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center"><Link href="/register"><Button variant="secondary" size="lg">Cadastrar-se gratuitamente</Button></Link><Link href="/search"><Button variant="outline" size="lg" className="border-white text-white hover:bg-white hover:text-primary-600">Buscar serviços</Button></Link></div>
        </div>
      </section>

      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12"><h2 className="font-heading text-3xl font-bold text-gray-900 mb-4">O que dizem nossos usuários</h2></div>
          <div className="grid md:grid-cols-3 gap-8">{testimonials.map((t) => (<Card key={t.name} padding="lg"><div className="flex items-center gap-1 mb-4">{[...Array(t.rating)].map((_, i) => (<Star key={i} size={16} className="text-accent-500 fill-current" />))}</div><p className="text-gray-600 mb-6">"{t.comment}"</p><div className="flex items-center gap-3"><Image src={t.avatar} alt={t.name} width={48} height={48} className="rounded-full" /><div><p className="font-medium text-gray-900">{t.name}</p><p className="text-sm text-gray-500">{t.role}</p></div></div></Card>))}</div>
        </div>
      </section>

      <section className="py-12 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-3 gap-6">
            <Card className="flex items-center gap-4" padding="md"><div className="w-12 h-12 bg-secondary-100 rounded-xl flex items-center justify-center flex-shrink-0"><Shield size={24} className="text-secondary-600" /></div><div><h4 className="font-medium text-gray-900">100% Seguro</h4><p className="text-sm text-gray-500">Pagamento protegido</p></div></Card>
            <Card className="flex items-center gap-4" padding="md"><div className="w-12 h-12 bg-primary-100 rounded-xl flex items-center justify-center flex-shrink-0"><Zap size={24} className="text-primary-600" /></div><div><h4 className="font-medium text-gray-900">Atendimento Rápido</h4><p className="text-sm text-gray-500">Resposta em minutos</p></div></Card>
            <Card className="flex items-center gap-4" padding="md"><div className="w-12 h-12 bg-accent-100 rounded-xl flex items-center justify-center flex-shrink-0"><Award size={24} className="text-accent-600" /></div><div><h4 className="font-medium text-gray-900">Profissionais Verificados</h4><p className="text-sm text-gray-500">Qualidade garantida</p></div></Card>
          </div>
        </div>
      </section>
      <Footer />
    </div>
  );
}

function getCategoryEmoji(icon: string) {
  const emojis: Record<string, string> = { home: "🏠", zap: "⚡", droplets: "💧", wrench: "🔧", brush: "🖌️", truck: "🚚", leaf: "🌿", heart: "💚" };
  return emojis[icon] || "🔧";
}
