"use client";
import Image from "next/image";
import Link from "next/link";
import { Star, Heart, MapPin, Clock, ShoppingCart } from "lucide-react";
import { Card } from "@/components/ui/Card";
import { Badge, RatingBadge } from "@/components/ui/Badge";
import { useFavoritesStore } from "@/lib/store";
import { formatCurrency } from "@/lib/utils";

export default function ServiceCard({ service }: { service: any }) {
  const { isFavorite, toggleFavorite } = useFavoritesStore();
  const isLiked = isFavorite(service.id);
  const lowestPrice = service.packages?.length ? Math.min(...service.packages.map((p: any) => p.price)) : service.price;

  return (
    <Card hover padding="none" className="overflow-hidden group">
      <div className="relative h-48 overflow-hidden">
        <Image src={service.thumbnail || "https://images.unsplash.com/photo-1581578731548-c64695cc6952?w=800"} alt={service.title} fill className="object-cover group-hover:scale-105 transition-transform duration-300" />
        <div className="absolute top-3 left-3 flex gap-2">{service.isFeatured && <Badge variant="warning">Destaque</Badge>}</div>
        <div className="absolute top-3 right-3 flex gap-2">
          <button onClick={() => toggleFavorite(service.id)} className={`p-2 rounded-full transition-all ${isLiked ? "bg-red-500 text-white" : "bg-white/90 text-gray-600 hover:bg-white hover:text-red-500"}`}><Heart size={18} fill={isLiked ? "currentColor" : "none"} /></button>
        </div>
        <div className="absolute bottom-3 left-3"><Badge variant="primary">{service.category?.name}</Badge></div>
      </div>
      <div className="p-4">
        {service.vendor && <div className="flex items-center gap-2 mb-2">
          <Image src={service.vendor.avatar || "https://randomuser.me/api/portraits/women/33.jpg"} alt={service.vendor.name} width={24} height={24} className="rounded-full" />
          <span className="text-sm text-gray-500">{service.vendor.name}</span>
          {service.vendor.verified && <Badge variant="success" size="sm">Verificado</Badge>}
        </div>}
        <Link href={`/service/${service.slug}`}><h3 className="font-heading font-semibold text-gray-900 hover:text-primary-600 line-clamp-2">{service.title}</h3></Link>
        <p className="text-sm text-gray-500 mt-2 line-clamp-2">{service.description}</p>
        <div className="flex items-center gap-4 mt-3 text-sm text-gray-500">
          <span className="flex items-center gap-1"><Clock size={14} />{service.responseTime || `${service.deliveryTime} dias`}</span>
          <span className="flex items-center gap-1"><MapPin size={14} />{service.location || "São Paulo"}</span>
        </div>
        <div className="flex items-center gap-4 mt-3"><RatingBadge rating={service.rating || 4.5} reviewCount={service.reviewCount || 0} size="sm" /><span className="text-sm text-gray-400">{service.salesCount || 0} vendas</span></div>
        <div className="flex items-center justify-between mt-4 pt-4 border-t border-gray-100">
          <div><span className="text-sm text-gray-500">A partir de</span><p className="text-xl font-bold text-primary-600">{formatCurrency(lowestPrice)}</p></div>
          <Link href={`/service/${service.slug}`}><Button className="flex items-center gap-2"><ShoppingCart size={16} />Ver</Button></Link>
        </div>
      </div>
    </Card>
  );
}
