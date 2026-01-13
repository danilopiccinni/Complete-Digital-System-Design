import { useState, useMemo } from 'react';
import { ArrowRight, Package, Ruler, Wrench, Download } from 'lucide-react';
import { products, Product } from '../data/products';
import { ProductCard } from './ProductCard';
import { FilterSidebar } from './FilterSidebar';
import { Button } from './ui/button';
import { Badge } from './ui/badge';

interface EcommercePageProps {
  onViewProduct: (product: Product) => void;
  onAddToCart: (product: Product) => void;
}

export function EcommercePage({ onViewProduct, onAddToCart }: EcommercePageProps) {
  const [filters, setFilters] = useState({
    categories: [] as string[],
    subcategories: [] as string[],
    lengths: [] as number[],
    applications: [] as string[],
    inStock: false
  });

  const [sortBy, setSortBy] = useState<'name' | 'price-asc' | 'price-desc'>('name');

  const filteredProducts = useMemo(() => {
    let filtered = [...products];

    // Applica filtri categoria
    if (filters.categories.length > 0) {
      filtered = filtered.filter(p => filters.categories.includes(p.category));
    }

    // Applica filtri sottocategoria
    if (filters.subcategories.length > 0) {
      filtered = filtered.filter(p => filters.subcategories.includes(p.subcategory));
    }

    // Applica filtri lunghezza
    if (filters.lengths.length > 0) {
      filtered = filtered.filter(p => 
        p.lengths.some(l => filters.lengths.includes(l)) || p.customLength
      );
    }

    // Applica filtri applicazione
    if (filters.applications.length > 0) {
      filtered = filtered.filter(p =>
        p.specifications.application.some(a => filters.applications.includes(a))
      );
    }

    // Applica filtro stock
    if (filters.inStock) {
      filtered = filtered.filter(p => p.stock > 0);
    }

    // Ordina
    if (sortBy === 'name') {
      filtered.sort((a, b) => a.name.localeCompare(b.name));
    } else if (sortBy === 'price-asc') {
      filtered.sort((a, b) => a.price - b.price);
    } else if (sortBy === 'price-desc') {
      filtered.sort((a, b) => b.price - a.price);
    }

    return filtered;
  }, [filters, sortBy]);

  const handleResetFilters = () => {
    setFilters({
      categories: [],
      subcategories: [],
      lengths: [],
      applications: [],
      inStock: false
    });
  };

  return (
    <div>
      {/* Hero Section */}
      <section className="relative bg-gradient-to-br from-gray-50 to-gray-100 border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
          <div className="max-w-3xl">
            <Badge className="mb-4 bg-black text-white">
              Profili Tecnici Premium
            </Badge>
            <h1 className="text-5xl font-bold text-gray-900 mb-6 leading-tight">
              Sistemi in alluminio<br />
              per architettura<br />
              contemporanea
            </h1>
            <p className="text-xl text-gray-600 mb-8 leading-relaxed">
              Profili tecnici di precisione per porte a filo muro, battiscopa e fughe ombra.
              Progettati e prodotti in Alto Adige per l'edilizia di alto livello.
            </p>
            <div className="flex items-center gap-4">
              <Button size="lg" className="bg-black hover:bg-gray-800">
                Esplora catalogo
                <ArrowRight className="w-5 h-5 ml-2" />
              </Button>
              <Button size="lg" variant="outline">
                <Download className="w-5 h-5 mr-2" />
                Catalogo PDF
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="border-b border-gray-200 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="flex items-start gap-4">
              <div className="w-12 h-12 bg-black rounded-lg flex items-center justify-center flex-shrink-0">
                <Package className="w-6 h-6 text-white" />
              </div>
              <div>
                <h3 className="font-semibold text-gray-900 mb-2">
                  Qualità certificata
                </h3>
                <p className="text-sm text-gray-600">
                  Alluminio estruso di alta qualità. Produzione Made in Italy con standard elevati.
                </p>
              </div>
            </div>
            <div className="flex items-start gap-4">
              <div className="w-12 h-12 bg-black rounded-lg flex items-center justify-center flex-shrink-0">
                <Ruler className="w-6 h-6 text-white" />
              </div>
              <div>
                <h3 className="font-semibold text-gray-900 mb-2">
                  Produzione su misura
                </h3>
                <p className="text-sm text-gray-600">
                  Taglio personalizzato, fresature per cerniere e serrature. Angoli a 45°.
                </p>
              </div>
            </div>
            <div className="flex items-start gap-4">
              <div className="w-12 h-12 bg-black rounded-lg flex items-center justify-center flex-shrink-0">
                <Wrench className="w-6 h-6 text-white" />
              </div>
              <div>
                <h3 className="font-semibold text-gray-900 mb-2">
                  Supporto tecnico
                </h3>
                <p className="text-sm text-gray-600">
                  Assistenza completa, disegni tecnici DWG, consulenza per progettisti.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Catalog */}
      <section className="bg-gray-50 py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Header catalogo */}
          <div className="flex items-center justify-between mb-8">
            <div>
              <h2 className="text-3xl font-bold text-gray-900 mb-2">
                Catalogo Prodotti
              </h2>
              <p className="text-gray-600">
                {filteredProducts.length} {filteredProducts.length === 1 ? 'prodotto' : 'prodotti'} disponibili
              </p>
            </div>
            <div className="flex items-center gap-3">
              <label htmlFor="sort" className="text-sm text-gray-600">
                Ordina per:
              </label>
              <select
                id="sort"
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value as any)}
                className="border border-gray-300 rounded-md px-3 py-2 text-sm bg-white"
              >
                <option value="name">Nome</option>
                <option value="price-asc">Prezzo crescente</option>
                <option value="price-desc">Prezzo decrescente</option>
              </select>
            </div>
          </div>

          {/* Griglia con sidebar */}
          <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
            {/* Sidebar filtri */}
            <div className="lg:col-span-1">
              <div className="sticky top-24">
                <FilterSidebar
                  filters={filters}
                  onFilterChange={setFilters}
                  onReset={handleResetFilters}
                />
              </div>
            </div>

            {/* Griglia prodotti */}
            <div className="lg:col-span-3">
              {filteredProducts.length > 0 ? (
                <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
                  {filteredProducts.map(product => (
                    <ProductCard
                      key={product.id}
                      product={product}
                      onViewDetails={onViewProduct}
                      onAddToCart={onAddToCart}
                    />
                  ))}
                </div>
              ) : (
                <div className="text-center py-16">
                  <div className="w-16 h-16 bg-gray-200 rounded-full flex items-center justify-center mx-auto mb-4">
                    <Package className="w-8 h-8 text-gray-400" />
                  </div>
                  <h3 className="text-lg font-semibold text-gray-900 mb-2">
                    Nessun prodotto trovato
                  </h3>
                  <p className="text-gray-600 mb-6">
                    Prova a modificare i filtri di ricerca
                  </p>
                  <Button variant="outline" onClick={handleResetFilters}>
                    Reset filtri
                  </Button>
                </div>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="bg-black text-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl font-bold mb-4">
            Hai bisogno di una soluzione personalizzata?
          </h2>
          <p className="text-gray-300 mb-8 max-w-2xl mx-auto">
            Il nostro team tecnico è a disposizione per consulenze, preventivi su misura
            e supporto nella scelta dei prodotti migliori per il tuo progetto.
          </p>
          <div className="flex items-center justify-center gap-4">
            <Button size="lg" variant="outline" className="bg-transparent border-white text-white hover:bg-white hover:text-black">
              Richiedi preventivo
            </Button>
            <Button size="lg" className="bg-white text-black hover:bg-gray-100">
              Contattaci
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
}
