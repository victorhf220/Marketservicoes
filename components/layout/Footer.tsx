import Link from "next/link";
import { Facebook, Twitter, Instagram, Linkedin, Mail, Phone, MapPin } from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-gray-900 text-gray-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          <div>
            <div className="flex items-center gap-2 mb-6">
              <div className="w-10 h-10 bg-primary-600 rounded-xl flex items-center justify-center"><span className="text-white font-bold text-xl">S</span></div>
              <span className="font-heading font-bold text-xl text-white">ServiceMarket</span>
            </div>
            <p className="text-gray-400 mb-6">Sua plataforma confiável para encontrar os melhores prestadores de serviços.</p>
            <div className="flex gap-4">
              <a href="#" className="p-2 bg-gray-800 rounded-lg hover:bg-primary-600 transition-colors"><Facebook size={20} /></a>
              <a href="#" className="p-2 bg-gray-800 rounded-lg hover:bg-primary-600 transition-colors"><Twitter size={20} /></a>
              <a href="#" className="p-2 bg-gray-800 rounded-lg hover:bg-primary-600 transition-colors"><Instagram size={20} /></a>
              <a href="#" className="p-2 bg-gray-800 rounded-lg hover:bg-primary-600 transition-colors"><Linkedin size={20} /></a>
            </div>
          </div>
          <div><h4 className="font-heading font-semibold text-white text-lg mb-6">Links Rápidos</h4>
            <ul className="space-y-3">
              <li><Link href="/search" className="hover:text-primary-400 transition-colors">Buscar Serviços</Link></li>
              <li><Link href="/dashboard" className="hover:text-primary-400 transition-colors">Minha Conta</Link></li>
              <li><Link href="/register" className="hover:text-primary-400 transition-colors">Torne-se um Vendedor</Link></li>
              <li><Link href="#" className="hover:text-primary-400 transition-colors">Como Funciona</Link></li>
            </ul>
          </div>
          <div><h4 className="font-heading font-semibold text-white text-lg mb-6">Categorias</h4>
            <ul className="space-y-3">
              <li><Link href="/search?category=limpeza" className="hover:text-primary-400 transition-colors">Limpeza</Link></li>
              <li><Link href="/search?category=eletrica" className="hover:text-primary-400 transition-colors">Elétrica</Link></li>
              <li><Link href="/search?category=encanamento" className="hover:text-primary-400 transition-colors">Encanamento</Link></li>
              <li><Link href="/search?category=pintura" className="hover:text-primary-400 transition-colors">Pintura</Link></li>
            </ul>
          </div>
          <div><h4 className="font-heading font-semibold text-white text-lg mb-6">Contato</h4>
            <ul className="space-y-4">
              <li className="flex items-start gap-3"><MapPin size={20} className="mt-1" /><span>Rua Exemplo, 123<br />São Paulo, SP</span></li>
              <li className="flex items-center gap-3"><Phone size={20} /><span>(11) 99999-9999</span></li>
              <li className="flex items-center gap-3"><Mail size={20} /><span>contato@servicemarket.com</span></li>
            </ul>
          </div>
        </div>
      </div>
      <div className="border-t border-gray-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4 text-sm text-gray-400">
            <p>© 2024 ServiceMarket Pro. Todos os direitos reservados.</p>
            <div className="flex gap-6">
              <Link href="#" className="hover:text-primary-400">Política de Privacidade</Link>
              <Link href="#" className="hover:text-primary-400">Termos de Uso</Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
