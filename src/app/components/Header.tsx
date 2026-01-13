import { ShoppingCart, User, Search, Menu } from 'lucide-react';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Badge } from './ui/badge';

interface HeaderProps {
  cartItemsCount: number;
  onNavigate: (page: string) => void;
  currentPage: string;
}

export function Header({ cartItemsCount, onNavigate, currentPage }: HeaderProps) {
  return (
    <header className="bg-white border-b border-gray-200 sticky top-0 z-50">
      {/* Top bar */}
      <div className="bg-black text-white py-2">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between text-xs">
            <div className="flex items-center gap-6">
              <span>Alto Adige, Italia</span>
              <span>•</span>
              <span>Tel: +39 0471 123456</span>
              <span>•</span>
              <span>info@ags-systems.it</span>
            </div>
            <div className="flex items-center gap-4">
              <button className="hover:text-gray-300 transition-colors">
                IT
              </button>
              <span>|</span>
              <button className="hover:text-gray-300 transition-colors">
                DE
              </button>
              <span>|</span>
              <button className="hover:text-gray-300 transition-colors">
                EN
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Main header */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          {/* Logo */}
          <button
            onClick={() => onNavigate('home')}
            className="flex items-center gap-3 group"
          >
            <div className="w-12 h-12 bg-black rounded-sm flex items-center justify-center">
              <span className="text-white font-bold text-xl">AGS</span>
            </div>
            <div className="flex flex-col">
              <span className="font-bold text-xl text-gray-900 tracking-tight">
                AGS-Systems
              </span>
              <span className="text-xs text-gray-500 tracking-wide">
                TECHNICAL PROFILES
              </span>
            </div>
          </button>

          {/* Navigation */}
          <nav className="hidden lg:flex items-center gap-8">
            <button
              onClick={() => onNavigate('home')}
              className={`text-sm font-medium transition-colors ${
                currentPage === 'home'
                  ? 'text-black'
                  : 'text-gray-600 hover:text-black'
              }`}
            >
              Catalogo
            </button>
            <button
              onClick={() => onNavigate('configurator')}
              className={`text-sm font-medium transition-colors ${
                currentPage === 'configurator'
                  ? 'text-black'
                  : 'text-gray-600 hover:text-black'
              }`}
            >
              Configuratore
            </button>
            <button
              className="text-sm font-medium text-gray-600 hover:text-black transition-colors"
            >
              Progetti
            </button>
            <button
              className="text-sm font-medium text-gray-600 hover:text-black transition-colors"
            >
              Supporto
            </button>
            <div className="h-6 w-px bg-gray-300" />
            <button
              onClick={() => onNavigate('dashboard')}
              className={`text-sm font-medium transition-colors ${
                currentPage === 'dashboard'
                  ? 'text-black'
                  : 'text-gray-600 hover:text-black'
              }`}
            >
              Dashboard
            </button>
            <button
              onClick={() => onNavigate('inventory')}
              className={`text-sm font-medium transition-colors ${
                currentPage === 'inventory'
                  ? 'text-black'
                  : 'text-gray-600 hover:text-black'
              }`}
            >
              Magazzino
            </button>
            <button
              onClick={() => onNavigate('production')}
              className={`text-sm font-medium transition-colors ${
                currentPage === 'production'
                  ? 'text-black'
                  : 'text-gray-600 hover:text-black'
              }`}
            >
              Produzione
            </button>
            <button
              onClick={() => onNavigate('packing')}
              className={`text-sm font-medium transition-colors ${
                currentPage === 'packing'
                  ? 'text-black'
                  : 'text-gray-600 hover:text-black'
              }`}
            >
              Packing
            </button>
            <button
              onClick={() => onNavigate('orders')}
              className={`text-sm font-medium transition-colors ${
                currentPage === 'orders'
                  ? 'text-black'
                  : 'text-gray-600 hover:text-black'
              }`}
            >
              Ordini
            </button>
          </nav>

          {/* Actions */}
          <div className="flex items-center gap-3">
            {/* Search */}
            <Button variant="ghost" size="icon" className="hidden md:flex">
              <Search className="w-5 h-5" />
            </Button>

            {/* User */}
            <Button
              variant="ghost"
              size="icon"
              onClick={() => onNavigate('account')}
            >
              <User className="w-5 h-5" />
            </Button>

            {/* Cart */}
            <Button
              variant="ghost"
              size="icon"
              className="relative"
              onClick={() => onNavigate('cart')}
            >
              <ShoppingCart className="w-5 h-5" />
              {cartItemsCount > 0 && (
                <Badge
                  className="absolute -top-1 -right-1 h-5 w-5 flex items-center justify-center p-0 bg-black text-white"
                >
                  {cartItemsCount}
                </Badge>
              )}
            </Button>

            {/* Mobile menu */}
            <Button variant="ghost" size="icon" className="lg:hidden">
              <Menu className="w-5 h-5" />
            </Button>
          </div>
        </div>
      </div>
    </header>
  );
}