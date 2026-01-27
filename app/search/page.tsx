"use client";
import { useEffect, useState } from "react";
import { useSearchParams } from "next/navigation";
import { Search, SlidersHorizontal, Grid, List } from "lucide-react";
import { Button } from "@/components/ui/Button";
import ServiceCard from "@/components/features/ServiceCard";
import { Card } from "@/components/ui/Card";
import Navbar from "@/components/layout/Navbar";

export default function SearchPage() {
  const searchParams = useSearchParams();
  const [services, setServices] = useState<any[]>([]);
  const [total, setTotal] = useState(0);
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState(searchParams.get("q") || "");
  const [selectedCategory, setSelectedCategory] = useState(searchParams.get("category") || "");
  const [sortBy, setSortBy] = useState("relevance");

  useEffect(() => {
    async function fetchServices() {
      setLoading(true);
      const params = new URLSearchParams();
      if (searchQuery) params.set("search", searchQuery);
      if (selectedCategory) params.set("category", selectedCategory);
      if (sortBy === "popular") params.set("featured", "true");

      const res = await fetch(`/api/services?${params}`);
      const data = await res.json();
      setServices(data.services || []);
      setTotal(data.total || 0);
      setLoading(false);
    }
    fetchServices();
  }, [searchQuery, selectedCategory, sortBy]);

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />
      <div className="bg-white border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="flex flex-col md:flex-row gap-4">
            <div className="flex-1 relative">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" size={20} />
              <input type="text" placeholder="Buscar serviços..." value={searchQuery} onChange={(e) => setSearchQuery(e.target.value)} className="w-full pl-12 pr-4 py-3 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-primary-500" />
            </div>
            <select value={selectedCategory} onChange={(e) => setSelectedCategory(e.target.value)} className="px-4 py-3 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-primary-500 bg-white min-w-[200px]">
              <option value="">Todas as categorias</option>
              <option value="limpeza">Limpeza Residencial</option>
              <option value="eletrica">Elétrica</option>
              <option value="encanamento">Encanamento</option>
              <option value="reparos">Reparos Gerais</option>
              <option value="pintura">Pintura</option>
              <option value="mudanca">Mudanças</option>
              <option value="jardinagem">Jardinagem</option>
              <option value="pets">Pet Care</option>
            </select>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="flex items-center justify-between mb-6">
          <div><h1 className="font-heading text-2xl font-bold text-gray-900">{selectedCategory ? selectedCategory.charAt(0).toUpperCase() + selectedCategory.slice(1).replace("-", " ") : "Todos os Serviços"}</h1><p className="text-gray-500">{total} resultados encontrados</p></div>
          <div className="flex items-center gap-4">
            <select value={sortBy} onChange={(e) => setSortBy(e.target.value)} className="px-4 py-2 border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-primary-500">
              <option value="relevance">Relevância</option>
              <option value="popular">Mais Populares</option>
              <option value="price_low">Menor Preço</option>
              <option value="price_high">Maior Preço</option>
            </select>
            <div className="hidden md:flex items-center border border-gray-200 rounded-lg">
              <button className="p-2 bg-primary-50 text-primary-600"><Grid size={18} /></button>
              <button className="p-2 text-gray-400"><List size={18} /></button>
            </div>
          </div>
        </div>

        {loading ? (
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">{[...Array(6)].map((_, i) => <Card key={i} padding="none"><div className="h-48 skeleton" /><div className="p-4 space-y-3"><div className="h-4 skeleton rounded w-3/4" /><div className="h-3 skeleton rounded w-1/2" /><div className="h-10 skeleton rounded mt-4" /></div></Card>)}</div>
        ) : services.length > 0 ? (
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">{services.map((service) => (<ServiceCard key={service.id} service={service} />))}</div>
        ) : (
          <Card padding="lg" className="text-center py-12"><Search size={48} className="mx-auto text-gray-300 mb-4" /><h3 className="font-heading text-xl font-bold text-gray-900 mb-2">Nenhum serviço encontrado</h3><p className="text-gray-500">Tente ajustar sua busca ou filtros</p></Card>
        )}
      </div>
    </div>
  );
}
