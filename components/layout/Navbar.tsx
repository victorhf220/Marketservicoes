"use client";
import { useState } from "react";
import Link from "next/link";
import { Search, Menu, X, Globe, Heart, ShoppingCart } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { useAuthStore, useCartStore, useFavoritesStore } from "@/lib/store";

export default function Navbar() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const { user, isAuthenticated, logout } = useAuthStore();
  const cartItems = useCartStore((state) => state.items);
  const { favorites } = useFavoritesStore();

  return (
    <nav className="bg-white shadow-sm sticky top-0 z-50">
      <div className="bg-primary-600 text-white py-2">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex justify-between items-center text-sm">
          <span>Suporte: (11) 99999-9999</span>
          <div className="flex items-center gap-4">
            <button className="flex items-center gap-1 hover:text-primary-100"><Globe size={14} />Português</button>
          </div>
        </div>
      </div>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <Link href="/" className="flex items-center gap-2">
            <div className="w-10 h-10 bg-primary-600 rounded-xl flex items-center justify-center"><span className="text-white font-bold text-xl">S</span></div>
            <span className="font-heading font-bold text-xl text-primary-600">ServiceMarket</span>
          </Link>
          <div className="hidden lg:flex flex-1 max-w-xl mx-8">
            <div className="relative w-full">
              <input type="text" placeholder="Buscar serviços..." className="w-full pl-4 pr-12 py-2.5 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-primary-500" />
              <button className="absolute right-2 top-1/2 -translate-y-1/2 p-2 bg-primary-600 text-white rounded-lg hover:bg-primary-700"><Search size={18} /></button>
            </div>
          </div>
          <div className="flex items-center gap-4">
            <Link href="/search" className="hidden md:block text-gray-700 hover:text-primary-600">Explorar</Link>
            <Link href="/dashboard" className="hidden md:block text-gray-700 hover:text-primary-600">Dashboard</Link>
            <button className="relative p-2 text-gray-600 hover:text-primary-600"><Heart size={22} />{favorites.length > 0 && <span className="absolute -top-1 -right-1 w-5 h-5 bg-accent-500 text-white text-xs rounded-full flex items-center justify-center">{favorites.length}</span>}</button>
            <button className="relative p-2 text-gray-600 hover:text-primary-600"><ShoppingCart size={22} />{cartItems.length > 0 && <span className="absolute -top-1 -right-1 w-5 h-5 bg-primary-600 text-white text-xs rounded-full flex items-center justify-center">{cartItems.length}</span>}</button>
            {isAuthenticated ? (
              <div className="flex items-center gap-3">
                <span className="text-sm font-medium text-gray-700">{user?.name}</span>
                <Button variant="outline" size="sm" onClick={logout}>Sair</Button>
              </div>
            ) : (
              <div className="hidden md:flex items-center gap-2">
                <Link href="/login"><Button variant="ghost" size="sm">Login</Button></Link>
                <Link href="/register"><Button size="sm">Cadastrar</Button></Link>
              </div>
            )}
            <button className="md:hidden p-2" onClick={() => setIsMenuOpen(!isMenuOpen)}>{isMenuOpen ? <X size={24} /> : <Menu size={24} />}</button>
          </div>
        </div>
      </div>
      {isMenuOpen && (
        <div className="md:hidden bg-white border-t p-4 space-y-4">
          <Link href="/search" className="block py-2 text-gray-700">Explorar</Link>
          <Link href="/dashboard" className="block py-2 text-gray-700">Dashboard</Link>
          {!isAuthenticated && <div className="pt-4 space-y-2">
            <Link href="/login" className="block w-full py-3 text-center border border-gray-200 rounded-xl">Login</Link>
            <Link href="/register" className="block w-full py-3 text-center bg-primary-600 text-white rounded-xl">Cadastrar</Link>
          </div>}
        </div>
      )}
    </nav>
  );
}
