import { useState } from 'react';
import { ArrowLeft, ShoppingCart, Download, FileText, Ruler, Package, Check, Info } from 'lucide-react';
import { Product } from '../data/products';
import { Button } from './ui/button';
import { Badge } from './ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './ui/tabs';
import { Separator } from './ui/separator';
import { Label } from './ui/label';
import { Input } from './ui/input';
import { Checkbox } from './ui/checkbox';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select';

interface ProductDetailPageProps {
  product: Product;
  onBack: () => void;
  onAddToCart: (product: Product, config: ProductConfiguration) => void;
}

export interface ProductConfiguration {
  length: number;
  quantity: number;
  customWidth?: number;
  customHeight?: number;
  doorThickness?: number;
  angle45: boolean;
  hingeMilling: boolean;
  lockMilling: boolean;
  selectedAccessories: string[];
}

export function ProductDetailPage({ product, onBack, onAddToCart }: ProductDetailPageProps) {
  const [configuration, setConfiguration] = useState<ProductConfiguration>({
    length: product.lengths[0] || 2200,
    quantity: 1,
    angle45: false,
    hingeMilling: false,
    lockMilling: false,
    selectedAccessories: []
  });

  const [activeTab, setActiveTab] = useState('overview');

  const calculatePrice = () => {
    let basePrice = product.price * configuration.quantity;
    
    // Aggiungi costi personalizzazioni
    if (configuration.angle45) basePrice += 15 * configuration.quantity;
    if (configuration.hingeMilling) basePrice += 25 * configuration.quantity;
    if (configuration.lockMilling) basePrice += 20 * configuration.quantity;
    
    return basePrice;
  };

  const handleAddToCart = () => {
    onAddToCart(product, configuration);
  };

  const isInStock = product.stock > 0;
  const isLowStock = product.stock > 0 && product.stock < 20;

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Breadcrumb */}
        <button
          onClick={onBack}
          className="flex items-center gap-2 text-gray-600 hover:text-black mb-8 transition-colors"
        >
          <ArrowLeft className="w-4 h-4" />
          Torna al catalogo
        </button>

        {/* Main content */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 mb-12">
          {/* Immagine */}
          <div className="space-y-4">
            <div className="aspect-square bg-white border border-gray-200 rounded-lg overflow-hidden">
              <img
                src={product.image}
                alt={product.name}
                className="w-full h-full object-cover"
              />
            </div>
            <div className="grid grid-cols-4 gap-3">
              {[1, 2, 3, 4].map((i) => (
                <button
                  key={i}
                  className="aspect-square bg-white border border-gray-200 rounded-lg overflow-hidden opacity-50 hover:opacity-100 transition-opacity"
                >
                  <img
                    src={product.image}
                    alt={`${product.name} - vista ${i}`}
                    className="w-full h-full object-cover"
                  />
                </button>
              ))}
            </div>
          </div>

          {/* Info e configuratore */}
          <div>
            {/* Header */}
            <div className="mb-6">
              <Badge className="mb-3">{product.subcategory}</Badge>
              <h1 className="text-4xl font-bold text-gray-900 mb-3">
                {product.name}
              </h1>
              <div className="text-sm font-mono text-gray-500 mb-4">
                Codice: {product.code}
              </div>
              <p className="text-gray-600 leading-relaxed">
                {product.description}
              </p>
            </div>

            {/* Stock status */}
            <div className="flex items-center gap-3 mb-6">
              {isInStock ? (
                <>
                  <div className="flex items-center gap-2 text-green-600">
                    <Check className="w-5 h-5" />
                    <span className="font-medium">Disponibile</span>
                  </div>
                  <span className="text-gray-400">•</span>
                  <span className="text-sm text-gray-600">
                    {product.stock} pz in magazzino
                  </span>
                  {isLowStock && (
                    <>
                      <span className="text-gray-400">•</span>
                      <Badge variant="outline" className="bg-orange-50 text-orange-700 border-orange-200">
                        Pochi pezzi
                      </Badge>
                    </>
                  )}
                </>
              ) : (
                <Badge variant="destructive">Esaurito</Badge>
              )}
            </div>

            <Separator className="my-6" />

            {/* Configuratore */}
            <div className="space-y-6">
              <h3 className="font-semibold text-lg">Configura il prodotto</h3>

              {/* Lunghezza */}
              <div className="space-y-2">
                <Label>Lunghezza</Label>
                {product.lengths.length > 0 ? (
                  <Select
                    value={configuration.length.toString()}
                    onValueChange={(value) =>
                      setConfiguration({ ...configuration, length: parseInt(value) })
                    }
                  >
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      {product.lengths.map((length) => (
                        <SelectItem key={length} value={length.toString()}>
                          {length} mm
                        </SelectItem>
                      ))}
                      {product.customLength && (
                        <SelectItem value="custom">Su misura</SelectItem>
                      )}
                    </SelectContent>
                  </Select>
                ) : (
                  <Input
                    type="number"
                    placeholder="Lunghezza in mm"
                    value={configuration.customWidth || ''}
                    onChange={(e) =>
                      setConfiguration({
                        ...configuration,
                        customWidth: parseInt(e.target.value)
                      })
                    }
                  />
                )}
              </div>

              {/* Quantità */}
              <div className="space-y-2">
                <Label>Quantità</Label>
                <Input
                  type="number"
                  min="1"
                  value={configuration.quantity}
                  onChange={(e) =>
                    setConfiguration({
                      ...configuration,
                      quantity: parseInt(e.target.value) || 1
                    })
                  }
                />
              </div>

              {/* Personalizzazioni per telai */}
              {product.category === 'telai' && (
                <div className="space-y-3">
                  <Label>Lavorazioni (opzionali)</Label>
                  <div className="space-y-3 bg-gray-50 p-4 rounded-lg">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <Checkbox
                          id="angle45"
                          checked={configuration.angle45}
                          onCheckedChange={(checked) =>
                            setConfiguration({
                              ...configuration,
                              angle45: checked as boolean
                            })
                          }
                        />
                        <Label htmlFor="angle45" className="cursor-pointer">
                          Taglio angoli a 45°
                        </Label>
                      </div>
                      <span className="text-sm text-gray-600">+€15.00</span>
                    </div>
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <Checkbox
                          id="hingeMilling"
                          checked={configuration.hingeMilling}
                          onCheckedChange={(checked) =>
                            setConfiguration({
                              ...configuration,
                              hingeMilling: checked as boolean
                            })
                          }
                        />
                        <Label htmlFor="hingeMilling" className="cursor-pointer">
                          Fresature per cerniere
                        </Label>
                      </div>
                      <span className="text-sm text-gray-600">+€25.00</span>
                    </div>
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <Checkbox
                          id="lockMilling"
                          checked={configuration.lockMilling}
                          onCheckedChange={(checked) =>
                            setConfiguration({
                              ...configuration,
                              lockMilling: checked as boolean
                            })
                          }
                        />
                        <Label htmlFor="lockMilling" className="cursor-pointer">
                          Fresature per serratura
                        </Label>
                      </div>
                      <span className="text-sm text-gray-600">+€20.00</span>
                    </div>
                  </div>
                </div>
              )}
            </div>

            <Separator className="my-6" />

            {/* Prezzo e azioni */}
            <div className="space-y-4">
              <div className="bg-gray-50 p-6 rounded-lg">
                <div className="flex items-baseline justify-between mb-2">
                  <span className="text-gray-600">Prezzo base:</span>
                  <span className="text-lg font-semibold">
                    €{(product.price * configuration.quantity).toFixed(2)}
                  </span>
                </div>
                {(configuration.angle45 || configuration.hingeMilling || configuration.lockMilling) && (
                  <div className="flex items-baseline justify-between mb-2 text-sm">
                    <span className="text-gray-600">Lavorazioni:</span>
                    <span>
                      €{(
                        (configuration.angle45 ? 15 : 0) +
                        (configuration.hingeMilling ? 25 : 0) +
                        (configuration.lockMilling ? 20 : 0)
                      ).toFixed(2)}
                    </span>
                  </div>
                )}
                <Separator className="my-3" />
                <div className="flex items-baseline justify-between">
                  <span className="text-lg font-semibold">Totale:</span>
                  <span className="text-3xl font-bold">
                    €{calculatePrice().toFixed(2)}
                  </span>
                </div>
                <p className="text-xs text-gray-500 mt-2">IVA esclusa</p>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <Button variant="outline" className="w-full">
                  <FileText className="w-4 h-4 mr-2" />
                  Preventivo
                </Button>
                <Button
                  className="w-full bg-black hover:bg-gray-800"
                  onClick={handleAddToCart}
                  disabled={!isInStock}
                >
                  <ShoppingCart className="w-4 h-4 mr-2" />
                  Aggiungi
                </Button>
              </div>

              <Button variant="ghost" className="w-full">
                <Download className="w-4 h-4 mr-2" />
                Scarica scheda tecnica PDF
              </Button>
            </div>
          </div>
        </div>

        {/* Tabs con dettagli */}
        <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
          <TabsList className="w-full justify-start border-b rounded-none h-auto p-0 bg-transparent">
            <TabsTrigger
              value="overview"
              className="rounded-none data-[state=active]:border-b-2 data-[state=active]:border-black"
            >
              Panoramica
            </TabsTrigger>
            <TabsTrigger
              value="specs"
              className="rounded-none data-[state=active]:border-b-2 data-[state=active]:border-black"
            >
              Specifiche tecniche
            </TabsTrigger>
            <TabsTrigger
              value="installation"
              className="rounded-none data-[state=active]:border-b-2 data-[state=active]:border-black"
            >
              Installazione
            </TabsTrigger>
            <TabsTrigger
              value="accessories"
              className="rounded-none data-[state=active]:border-b-2 data-[state=active]:border-black"
            >
              Accessori compatibili
            </TabsTrigger>
          </TabsList>

          <div className="mt-8">
            <TabsContent value="overview" className="space-y-6">
              <div className="bg-white border border-gray-200 rounded-lg p-8">
                <h3 className="font-semibold text-lg mb-4">Descrizione prodotto</h3>
                <p className="text-gray-700 leading-relaxed mb-6">
                  {product.description}
                </p>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  <div className="flex items-start gap-3">
                    <div className="w-10 h-10 bg-gray-100 rounded-lg flex items-center justify-center flex-shrink-0">
                      <Package className="w-5 h-5 text-gray-600" />
                    </div>
                    <div>
                      <div className="font-medium text-sm mb-1">Materiale</div>
                      <div className="text-sm text-gray-600">
                        {product.specifications.material}
                      </div>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <div className="w-10 h-10 bg-gray-100 rounded-lg flex items-center justify-center flex-shrink-0">
                      <Ruler className="w-5 h-5 text-gray-600" />
                    </div>
                    <div>
                      <div className="font-medium text-sm mb-1">Finitura</div>
                      <div className="text-sm text-gray-600">
                        {product.specifications.finish}
                      </div>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <div className="w-10 h-10 bg-gray-100 rounded-lg flex items-center justify-center flex-shrink-0">
                      <Info className="w-5 h-5 text-gray-600" />
                    </div>
                    <div>
                      <div className="font-medium text-sm mb-1">Applicazioni</div>
                      <div className="text-sm text-gray-600">
                        {product.specifications.application.join(', ')}
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </TabsContent>

            <TabsContent value="specs" className="space-y-6">
              <div className="bg-white border border-gray-200 rounded-lg p-8">
                <h3 className="font-semibold text-lg mb-6">Specifiche tecniche</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-4">
                    <div className="flex justify-between py-3 border-b border-gray-100">
                      <span className="text-gray-600">Materiale</span>
                      <span className="font-medium">{product.specifications.material}</span>
                    </div>
                    <div className="flex justify-between py-3 border-b border-gray-100">
                      <span className="text-gray-600">Finitura</span>
                      <span className="font-medium">{product.specifications.finish}</span>
                    </div>
                    {product.specifications.doorThickness && (
                      <div className="flex justify-between py-3 border-b border-gray-100">
                        <span className="text-gray-600">Spessore anta</span>
                        <span className="font-medium">{product.specifications.doorThickness}</span>
                      </div>
                    )}
                    {product.specifications.visibleHeight && (
                      <div className="flex justify-between py-3 border-b border-gray-100">
                        <span className="text-gray-600">Altezza visibile</span>
                        <span className="font-medium">{product.specifications.visibleHeight}</span>
                      </div>
                    )}
                  </div>
                  <div className="space-y-4">
                    <div className="flex justify-between py-3 border-b border-gray-100">
                      <span className="text-gray-600">Lunghezze standard</span>
                      <span className="font-medium">
                        {product.lengths.join(', ')} mm
                      </span>
                    </div>
                    <div className="flex justify-between py-3 border-b border-gray-100">
                      <span className="text-gray-600">Su misura</span>
                      <span className="font-medium">
                        {product.customLength ? 'Disponibile' : 'Non disponibile'}
                      </span>
                    </div>
                    <div className="flex justify-between py-3 border-b border-gray-100">
                      <span className="text-gray-600">Montaggio</span>
                      <span className="font-medium">
                        {product.specifications.mounting.join(', ')}
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            </TabsContent>

            <TabsContent value="installation">
              <div className="bg-white border border-gray-200 rounded-lg p-8">
                <h3 className="font-semibold text-lg mb-4">Guida all'installazione</h3>
                <p className="text-gray-600 mb-6">
                  Istruzioni dettagliate per il montaggio del prodotto disponibili nel PDF tecnico.
                </p>
                <Button>
                  <Download className="w-4 h-4 mr-2" />
                  Scarica istruzioni PDF
                </Button>
              </div>
            </TabsContent>

            <TabsContent value="accessories">
              <div className="bg-white border border-gray-200 rounded-lg p-8">
                <h3 className="font-semibold text-lg mb-6">Accessori compatibili</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                  {product.accessories.map((accCode) => (
                    <div
                      key={accCode}
                      className="border border-gray-200 rounded-lg p-4 hover:shadow-md transition-shadow"
                    >
                      <div className="text-xs font-mono text-gray-500 mb-2">
                        {accCode}
                      </div>
                      <div className="font-medium mb-2">Accessorio compatibile</div>
                      <Button size="sm" variant="outline" className="w-full">
                        Visualizza
                      </Button>
                    </div>
                  ))}
                </div>
              </div>
            </TabsContent>
          </div>
        </Tabs>
      </div>
    </div>
  );
}
