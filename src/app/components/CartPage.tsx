import { useState } from 'react';
import { Trash2, Plus, Minus, ArrowRight, ShoppingBag } from 'lucide-react';
import { Product } from '../data/products';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Separator } from './ui/separator';

interface CartItem {
  product: Product;
  quantity: number;
}

interface CartPageProps {
  items: CartItem[];
  onUpdateQuantity: (productId: string, quantity: number) => void;
  onRemoveItem: (productId: string) => void;
  onCheckout: () => void;
  onContinueShopping: () => void;
}

export function CartPage({
  items,
  onUpdateQuantity,
  onRemoveItem,
  onCheckout,
  onContinueShopping
}: CartPageProps) {
  const [promoCode, setPromoCode] = useState('');

  const subtotal = items.reduce(
    (sum, item) => sum + item.product.price * item.quantity,
    0
  );
  const tax = subtotal * 0.22; // IVA 22%
  const shipping = subtotal > 500 ? 0 : 45; // Spedizione gratuita sopra €500
  const total = subtotal + tax + shipping;

  const handleQuantityChange = (productId: string, delta: number) => {
    const item = items.find((i) => i.product.id === productId);
    if (item) {
      const newQuantity = Math.max(1, item.quantity + delta);
      onUpdateQuantity(productId, newQuantity);
    }
  };

  if (items.length === 0) {
    return (
      <div className="min-h-[60vh] flex items-center justify-center">
        <div className="text-center">
          <div className="w-24 h-24 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-6">
            <ShoppingBag className="w-12 h-12 text-gray-400" />
          </div>
          <h2 className="text-2xl font-bold text-gray-900 mb-3">
            Il carrello è vuoto
          </h2>
          <p className="text-gray-600 mb-8">
            Aggiungi prodotti dal catalogo per iniziare
          </p>
          <Button size="lg" className="bg-black hover:bg-gray-800" onClick={onContinueShopping}>
            Vai al catalogo
            <ArrowRight className="w-5 h-5 ml-2" />
          </Button>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <h1 className="text-4xl font-bold text-gray-900 mb-8">Carrello</h1>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Lista prodotti */}
        <div className="lg:col-span-2 space-y-4">
          {items.map((item) => (
            <div
              key={item.product.id}
              className="bg-white border border-gray-200 rounded-lg p-6 hover:shadow-md transition-shadow"
            >
              <div className="flex gap-6">
                {/* Immagine */}
                <div className="w-32 h-32 bg-gray-50 rounded-lg overflow-hidden flex-shrink-0">
                  <img
                    src={item.product.image}
                    alt={item.product.name}
                    className="w-full h-full object-cover"
                  />
                </div>

                {/* Info prodotto */}
                <div className="flex-1">
                  <div className="flex items-start justify-between mb-3">
                    <div>
                      <h3 className="font-semibold text-lg text-gray-900 mb-1">
                        {item.product.name}
                      </h3>
                      <p className="text-sm font-mono text-gray-500">
                        {item.product.code}
                      </p>
                    </div>
                    <Button
                      variant="ghost"
                      size="icon"
                      onClick={() => onRemoveItem(item.product.id)}
                      className="text-red-600 hover:text-red-700 hover:bg-red-50"
                    >
                      <Trash2 className="w-5 h-5" />
                    </Button>
                  </div>

                  <p className="text-sm text-gray-600 mb-4 line-clamp-2">
                    {item.product.description}
                  </p>

                  <div className="flex items-center justify-between">
                    {/* Controlli quantità */}
                    <div className="flex items-center gap-3">
                      <Button
                        variant="outline"
                        size="icon"
                        className="h-8 w-8"
                        onClick={() => handleQuantityChange(item.product.id, -1)}
                        disabled={item.quantity <= 1}
                      >
                        <Minus className="w-4 h-4" />
                      </Button>
                      <span className="font-medium text-lg w-12 text-center">
                        {item.quantity}
                      </span>
                      <Button
                        variant="outline"
                        size="icon"
                        className="h-8 w-8"
                        onClick={() => handleQuantityChange(item.product.id, 1)}
                      >
                        <Plus className="w-4 h-4" />
                      </Button>
                    </div>

                    {/* Prezzo */}
                    <div className="text-right">
                      <div className="text-sm text-gray-600 mb-1">
                        €{item.product.price.toFixed(2)} cad.
                      </div>
                      <div className="text-xl font-bold text-gray-900">
                        €{(item.product.price * item.quantity).toFixed(2)}
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          ))}

          <Button
            variant="outline"
            className="w-full"
            onClick={onContinueShopping}
          >
            Continua lo shopping
          </Button>
        </div>

        {/* Riepilogo ordine */}
        <div className="lg:col-span-1">
          <div className="bg-white border border-gray-200 rounded-lg p-6 sticky top-24">
            <h3 className="font-semibold text-lg mb-6">Riepilogo ordine</h3>

            <div className="space-y-4 mb-6">
              <div className="flex items-center justify-between text-gray-700">
                <span>Subtotale ({items.length} {items.length === 1 ? 'prodotto' : 'prodotti'})</span>
                <span className="font-medium">€{subtotal.toFixed(2)}</span>
              </div>
              <div className="flex items-center justify-between text-gray-700">
                <span>IVA (22%)</span>
                <span className="font-medium">€{tax.toFixed(2)}</span>
              </div>
              <div className="flex items-center justify-between text-gray-700">
                <span>Spedizione</span>
                <span className="font-medium">
                  {shipping === 0 ? (
                    <span className="text-green-600">Gratuita</span>
                  ) : (
                    `€${shipping.toFixed(2)}`
                  )}
                </span>
              </div>

              {shipping > 0 && subtotal < 500 && (
                <div className="bg-blue-50 border border-blue-200 rounded-lg p-3 text-sm text-blue-800">
                  Aggiungi €{(500 - subtotal).toFixed(2)} per la spedizione gratuita
                </div>
              )}
            </div>

            <Separator className="my-6" />

            <div className="flex items-center justify-between mb-6">
              <span className="text-lg font-semibold">Totale</span>
              <span className="text-2xl font-bold">€{total.toFixed(2)}</span>
            </div>

            {/* Codice promozionale */}
            <div className="mb-6">
              <label className="text-sm font-medium text-gray-700 mb-2 block">
                Codice promozionale
              </label>
              <div className="flex gap-2">
                <Input
                  placeholder="Inserisci codice"
                  value={promoCode}
                  onChange={(e) => setPromoCode(e.target.value)}
                />
                <Button variant="outline">Applica</Button>
              </div>
            </div>

            <Button
              size="lg"
              className="w-full bg-black hover:bg-gray-800"
              onClick={onCheckout}
            >
              Procedi al checkout
              <ArrowRight className="w-5 h-5 ml-2" />
            </Button>

            <p className="text-xs text-gray-500 text-center mt-4">
              Pagamento sicuro • Spedizione tracciata
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
