"use client";
import { useEffect, useState } from "react";
import { useParams, useRouter } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import { Star, Clock, MapPin, Shield, ChevronLeft, ChevronRight, ShoppingCart, Heart, Share2, MessageCircle, CheckCircle, AlertCircle } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/Card";
import { Badge, RatingBadge, StatusBadge } from "@/components/ui/Badge";
import { useCartStore, useFavoritesStore, useAuthStore } from "@/lib/store";
import Navbar from "@/components/layout/Navbar";
import { formatCurrency } from "@/lib/utils";
import toast from "react-hot-toast";

export default function ServiceDetailPage() {
  const params = useParams();
  const router = useRouter();
  const slug = params.slug as string;
  const [service, setService] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [selectedPackage, setSelectedPackage] = useState<string | null>(null);
  const [currentImage, setCurrentImage] = useState(0);
  const { addItem } = useCartStore();
  const { isFavorite, toggleFavorite } = useFavoritesStore();
  const { isAuthenticated } = useAuthStore();

  useEffect(() => {
    async function fetchService() {
      try {
        const res = await fetch(`/api/services?slug=${slug}`);
        const data = await res.json();
        if (data.service) {
          setService(data.service);
          setSelectedPackage(data.service.packages?.[0]?.id || null);
        }
      } catch (error) {
        console.error(error);
      } finally {
        setLoading(false);
      }
    }
    if (slug) fetchService();
  }, [slug]);

  const handleAddToCart = () => {
    if (!isAuthenticated) {
      router.push("/login");
      return;
    }
    const pkg = service.packages.find((p: any) => p.id === selectedPackage);
    if (pkg && service.vendor) {
      addItem({ serviceId: service.id, packageId: pkg.id, packageName: pkg.name, price: pkg.price, vendorId: service.vendor.id, vendorName: service.vendor.name });
      toast.success("Adicionado ao carrinho!");
    }
  };

  if (loading) return <div className="min-h-screen flex items-center justify-center"><div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary-600"></div></div>;
  if (!service) return <div className="min-h-screen flex items-center justify-center"><Card padding="lg" className="text-center"><AlertCircle size={48} className="mx-auto text-gray-300 mb-4" /><h1 className="font-heading text-xl font-bold">Serviço não encontrado</h1><Link href="/search"><Button className="mt-4">Voltar</Button></Link></Card></div>;

  const images = service.images ? JSON.parse(service.images) : [service.thumbnail];

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />
      <div className="bg-white border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <nav className="text-sm text-gray-500"><Link href="/" className="hover:text-primary-600">Início</Link><span className="mx-2">/</span><Link href="/search" className="hover:text-primary-600">Serviços</Link><span className="mx-2">/</span><span className="text-gray-900">{service.title}</span></nav>
        </div>
      </div>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2 space-y-6">
            <Card padding="none" className="overflow-hidden">
              <div className="relative h-[400px] lg:h-[500px]">
                <Image src={images[currentImage] || service.thumbnail} alt={service.title} fill className="object-cover" />
                {images.length > 1 && (<><button onClick={() => setCurrentImage((prev) => (prev > 0 ? prev - 1 : images.length - 1))} className="absolute left-4 top-1/2 -translate-y-1/2 p-2 bg-white/90 rounded-full shadow-lg"><ChevronLeft size={24} /></button><button onClick={() => setCurrentImage((prev) => (prev < images.length - 1 ? prev + 1 : 0))} className="absolute right-4 top-1/2 -translate-y-1/2 p-2 bg-white/90 rounded-full shadow-lg"><ChevronRight size={24} /></button></>)}
                <div className="absolute top-4 right-4 flex gap-2">
                  <button onClick={() => toggleFavorite(service.id)} className={`p-3 rounded-full shadow-lg ${isFavorite(service.id) ? "bg-red-500 text-white" : "bg-white text-gray-600"}`}><Heart size={20} fill={isFavorite(service.id) ? "currentColor" : "none"} /></button>
                  <button className="p-3 bg-white rounded-full shadow-lg text-gray-600"><Share2 size={20} /></button>
                </div>
              </div>
            </Card>
            <Card>
              <div className="border-b border-gray-200">
                <nav className="flex gap-8">
                  {["Descrição", "Avaliações", "Perguntas"].map((tab, i) => (
                    <button key={tab} className={`py-4 text-sm font-medium border-b-2 ${i === 0 ? "border-primary-600 text-primary-600" : "border-transparent text-gray-500 hover:text-gray-700"}`}>{tab}</button>
                  ))}
                </nav>
              </div>
              <div className="py-6">
                <p className="text-gray-600 mb-4">{service.longDescription || service.description}</p>
              </div>
            </Card>
          </div>
          <div className="lg:col-span-1">
            <div className="sticky top-24 space-y-6">
              <Card><h1 className="font-heading text-2xl font-bold text-gray-900 mb-2">{service.title}</h1>
                <div className="flex items-center gap-4 mb-4"><RatingBadge rating={service.rating || 4.5} reviewCount={service.reviewCount || 0} /><span className="text-sm text-gray-500 flex items-center"><Clock size={14} className="mr-1" />{service.deliveryTime || 2} dias</span></div>
                <p className="text-gray-600">{service.description}</p>
              </Card>
              <Card><CardHeader><CardTitle>Escolha um Pacote</CardTitle></CardHeader>
                <CardContent className="space-y-3">
                  {service.packages?.map((pkg: any) => (
                    <label key={pkg.id} className={`block p-4 border-2 rounded-xl cursor-pointer transition-all ${selectedPackage === pkg.id ? "border-primary-600 bg-primary-50" : "border-gray-200 hover:border-gray-300"}`}>
                      <input type="radio" name="package" value={pkg.id} checked={selectedPackage === pkg.id} onChange={() => setSelectedPackage(pkg.id)} className="sr-only" />
                      <div className="flex justify-between items-start">
                        <div><h4 className="font-medium text-gray-900">{pkg.name}</h4><p className="text-sm text-gray-500 mt-1">{pkg.description}</p>
                          <ul className="mt-3 space-y-1">{JSON.parse(pkg.features || "[]").slice(0, 3).map((f: string, i: number) => (<li key={i} className="flex items-center gap-2 text-sm text-gray-600"><CheckCircle size={14} className="text-secondary-500" />{f}</li>))}</ul>
                        </div>
                        <div className="text-right"><p className="text-xl font-bold text-primary-600">{formatCurrency(pkg.price)}</p><p className="text-xs text-gray-500 mt-1">{pkg.deliveryDays} dias</p></div>
                      </div>
                    </label>
                  ))}
                </CardContent>
              </Card>
              {selectedPackage && (() => {
                const pkg = service.packages.find((p: any) => p.id === selectedPackage);
                return <Card className="bg-primary-600 text-white">
                  <div className="flex justify-between items-center mb-4"><span className="text-primary-100">Total</span><span className="text-3xl font-bold">{formatCurrency(pkg.price)}</span></div>
                  <Button className="w-full mb-3 bg-white text-primary-600 hover:bg-primary-50" onClick={handleAddToCart}><ShoppingCart size={20} />Adicionar ao Carrinho</Button>
                  <Button variant="outline" className="w-full border-white/30 text-white hover:bg-white/10" onClick={() => router.push("/dashboard")}><MessageCircle size={20} />Falar com Vendedor</Button>
                </Card>;
              })()}
              <Card padding="md">
                <div className="space-y-3 text-sm">
                  <div className="flex items-center gap-3"><Shield size={20} className="text-secondary-500" /><span className="text-gray-600">Pagamento seguro via escrow</span></div>
                  <div className="flex items-center gap-3"><CheckCircle size={20} className="text-secondary-500" /><span className="text-gray-600">Profissional verificado</span></div>
                </div>
              </Card>
              {service.vendor && <Card padding="md">
                <div className="flex items-start gap-4">
                  <Image src={service.vendor.avatar || "https://randomuser.me/api/portraits/women/33.jpg"} alt={service.vendor.name} width={64} height={64} className="rounded-full" />
                  <div><h4 className="font-medium text-gray-900">{service.vendor.name}</h4>{service.vendor.verified && <Badge variant="success" size="sm">Verificado</Badge>}
                    <p className="text-sm text-gray-500 mt-1">{service.vendor.bio}</p>
                  </div>
                </div>
              </Card>}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
