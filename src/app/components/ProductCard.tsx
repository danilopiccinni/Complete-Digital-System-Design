import { ShoppingCart, FileText } from 'lucide-react';
import { Product } from '../data/products';
import { Button } from './ui/button';
import { Badge } from './ui/badge';

interface ProductCardProps {
  product: Product;
  onViewDetails: (product: Product) => void;
  onAddToCart: (product: Product) => void;
}

export function ProductCard({ product, onViewDetails, onAddToCart }: ProductCardProps) {
  const isInStock = product.stock > 0;
  const isLowStock = product.stock > 0 && product.stock < 20;

  return (
    <div className="group bg-white border border-gray-200 rounded-lg overflow-hidden hover:shadow-lg transition-all duration-300">
      {/* Immagine prodotto */}
      <div className="relative aspect-[4/3] bg-gray-50 overflow-hidden">
        <img
          src={product.image}
          alt={product.name}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
        />
        {/* Badge stock */}
        <div className="absolute top-3 right-3 flex flex-col gap-2">
          {!isInStock && (
            <Badge variant="destructive" className="shadow-md">
              Esaurito
            </Badge>
          )}
          {isLowStock && isInStock && (
            <Badge variant="outline" className="bg-orange-50 text-orange-700 border-orange-200">
              Pochi pezzi
            </Badge>
          )}
        </div>
        {/* Categoria badge */}
        <div className="absolute top-3 left-3">
          <Badge variant="secondary" className="bg-black/70 text-white border-0">
            {product.subcategory}
          </Badge>
        </div>
      </div>

      {/* Contenuto */}
      <div className="p-5">
        {/* Codice prodotto */}
        <div className="text-xs font-mono text-gray-500 mb-1">
          {product.code}
        </div>

        {/* Nome prodotto */}
        <h3 className="font-semibold text-gray-900 mb-2 line-clamp-2 min-h-[3rem]">
          {product.name}
        </h3>

        {/* Descrizione breve */}
        <p className="text-sm text-gray-600 mb-4 line-clamp-2">
          {product.description}
        </p>

        {/* Specifiche tecniche */}
        <div className="space-y-1.5 mb-4 text-xs text-gray-600">
          <div className="flex items-center gap-2">
            <span className="text-gray-400">Materiale:</span>
            <span className="font-medium">{product.specifications.material}</span>
          </div>
          {product.specifications.doorThickness && (
            <div className="flex items-center gap-2">
              <span className="text-gray-400">Spessore anta:</span>
              <span className="font-medium">{product.specifications.doorThickness}</span>
            </div>
          )}
          {product.specifications.visibleHeight && (
            <div className="flex items-center gap-2">
              <span className="text-gray-400">Altezza visibile:</span>
              <span className="font-medium">{product.specifications.visibleHeight}</span>
            </div>
          )}
          <div className="flex items-center gap-2">
            <span className="text-gray-400">Lunghezze:</span>
            <span className="font-medium">
              {product.lengths.length > 0 ? `${product.lengths.join(', ')} mm` : 'Standard'}
              {product.customLength && ' + su misura'}
            </span>
          </div>
        </div>

        {/* Prezzo */}
        <div className="mb-4 pt-4 border-t border-gray-100">
          <div className="flex items-baseline gap-2">
            <span className="text-2xl font-bold text-gray-900">
              €{product.price.toFixed(2)}
            </span>
            {product.pricePerMeter && (
              <span className="text-sm text-gray-500">
                (€{product.pricePerMeter.toFixed(2)}/m)
              </span>
            )}
          </div>
          <div className="text-xs text-gray-500 mt-1">
            IVA esclusa
          </div>
        </div>

        {/* Azioni */}
        <div className="grid grid-cols-2 gap-2">
          <Button
            variant="outline"
            className="w-full"
            onClick={() => onViewDetails(product)}
          >
            <FileText className="w-4 h-4 mr-2" />
            Dettagli
          </Button>
          <Button
            className="w-full bg-black hover:bg-gray-800"
            onClick={() => onAddToCart(product)}
            disabled={!isInStock}
          >
            <ShoppingCart className="w-4 h-4 mr-2" />
            Carrello
          </Button>
        </div>
      </div>
    </div>
  );
}
