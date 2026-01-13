import { useState } from 'react';
import { Package, Search, Filter, Download, AlertCircle, CheckCircle, Edit } from 'lucide-react';
import { products, Product, categories } from '../data/products';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Badge } from './ui/badge';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from './ui/table';

export function InventoryPage() {
  const [searchTerm, setSearchTerm] = useState('');
  const [filterCategory, setFilterCategory] = useState<string>('all');
  const [filterStock, setFilterStock] = useState<string>('all');

  const filteredProducts = products.filter((product) => {
    const matchesSearch =
      product.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      product.code.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory =
      filterCategory === 'all' || product.category === filterCategory;
    const matchesStock =
      filterStock === 'all' ||
      (filterStock === 'low' && product.stock > 0 && product.stock < 20) ||
      (filterStock === 'out' && product.stock === 0) ||
      (filterStock === 'ok' && product.stock >= 20);

    return matchesSearch && matchesCategory && matchesStock;
  });

  const getStockBadge = (product: Product) => {
    if (product.stock === 0) {
      return (
        <Badge variant="destructive" className="flex items-center gap-1">
          <AlertCircle className="w-3 h-3" />
          Esaurito
        </Badge>
      );
    } else if (product.stock < 20) {
      return (
        <Badge variant="outline" className="bg-orange-50 text-orange-700 border-orange-200 flex items-center gap-1">
          <AlertCircle className="w-3 h-3" />
          Scorte basse
        </Badge>
      );
    } else {
      return (
        <Badge variant="outline" className="bg-green-50 text-green-700 border-green-200 flex items-center gap-1">
          <CheckCircle className="w-3 h-3" />
          Disponibile
        </Badge>
      );
    }
  };

  const getTotalValue = () => {
    return products.reduce((sum, p) => sum + p.price * p.stock, 0);
  };

  const stats = {
    totalProducts: products.length,
    totalValue: getTotalValue(),
    lowStock: products.filter((p) => p.stock > 0 && p.stock < 20).length,
    outOfStock: products.filter((p) => p.stock === 0).length,
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-4xl font-bold text-gray-900 mb-2">
            Gestione Magazzino
          </h1>
          <p className="text-gray-600">
            Monitora e gestisci l'inventario prodotti
          </p>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
          <div className="bg-white border border-gray-200 rounded-lg p-6">
            <div className="flex items-center justify-between mb-2">
              <span className="text-sm text-gray-600">Prodotti totali</span>
              <Package className="w-5 h-5 text-gray-400" />
            </div>
            <div className="text-3xl font-bold text-gray-900">
              {stats.totalProducts}
            </div>
          </div>
          <div className="bg-white border border-gray-200 rounded-lg p-6">
            <div className="flex items-center justify-between mb-2">
              <span className="text-sm text-gray-600">Valore magazzino</span>
              <Package className="w-5 h-5 text-gray-400" />
            </div>
            <div className="text-3xl font-bold text-gray-900">
              €{stats.totalValue.toLocaleString('it-IT')}
            </div>
          </div>
          <div className="bg-white border border-gray-200 rounded-lg p-6">
            <div className="flex items-center justify-between mb-2">
              <span className="text-sm text-gray-600">Scorte basse</span>
              <AlertCircle className="w-5 h-5 text-orange-500" />
            </div>
            <div className="text-3xl font-bold text-orange-600">
              {stats.lowStock}
            </div>
          </div>
          <div className="bg-white border border-gray-200 rounded-lg p-6">
            <div className="flex items-center justify-between mb-2">
              <span className="text-sm text-gray-600">Esauriti</span>
              <AlertCircle className="w-5 h-5 text-red-500" />
            </div>
            <div className="text-3xl font-bold text-red-600">
              {stats.outOfStock}
            </div>
          </div>
        </div>

        {/* Filters and Actions */}
        <div className="bg-white border border-gray-200 rounded-lg p-6 mb-6">
          <div className="flex flex-col lg:flex-row gap-4">
            {/* Search */}
            <div className="flex-1">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
                <Input
                  placeholder="Cerca per nome o codice prodotto..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="pl-10"
                />
              </div>
            </div>

            {/* Category filter */}
            <Select value={filterCategory} onValueChange={setFilterCategory}>
              <SelectTrigger className="w-full lg:w-48">
                <SelectValue placeholder="Categoria" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">Tutte le categorie</SelectItem>
                {categories.map((cat) => (
                  <SelectItem key={cat.id} value={cat.id}>
                    {cat.name}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>

            {/* Stock filter */}
            <Select value={filterStock} onValueChange={setFilterStock}>
              <SelectTrigger className="w-full lg:w-48">
                <SelectValue placeholder="Disponibilità" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">Tutti i prodotti</SelectItem>
                <SelectItem value="ok">Disponibili</SelectItem>
                <SelectItem value="low">Scorte basse</SelectItem>
                <SelectItem value="out">Esauriti</SelectItem>
              </SelectContent>
            </Select>

            {/* Export */}
            <Button variant="outline" className="w-full lg:w-auto">
              <Download className="w-4 h-4 mr-2" />
              Esporta CSV
            </Button>
          </div>
        </div>

        {/* Products Table */}
        <div className="bg-white border border-gray-200 rounded-lg overflow-hidden">
          <Table>
            <TableHeader>
              <TableRow className="bg-gray-50">
                <TableHead className="w-20">Immagine</TableHead>
                <TableHead>Codice</TableHead>
                <TableHead>Prodotto</TableHead>
                <TableHead>Categoria</TableHead>
                <TableHead className="text-right">Prezzo</TableHead>
                <TableHead className="text-center">Giacenza</TableHead>
                <TableHead className="text-center">Stato</TableHead>
                <TableHead className="text-right">Valore</TableHead>
                <TableHead className="text-right">Azioni</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filteredProducts.length === 0 ? (
                <TableRow>
                  <TableCell colSpan={9} className="text-center py-12">
                    <div className="flex flex-col items-center">
                      <Package className="w-12 h-12 text-gray-400 mb-3" />
                      <p className="text-gray-600">Nessun prodotto trovato</p>
                    </div>
                  </TableCell>
                </TableRow>
              ) : (
                filteredProducts.map((product) => (
                  <TableRow key={product.id} className="hover:bg-gray-50">
                    <TableCell>
                      <div className="w-16 h-16 bg-gray-50 rounded overflow-hidden">
                        <img
                          src={product.image}
                          alt={product.name}
                          className="w-full h-full object-cover"
                        />
                      </div>
                    </TableCell>
                    <TableCell>
                      <span className="font-mono text-sm">{product.code}</span>
                    </TableCell>
                    <TableCell>
                      <div>
                        <div className="font-medium text-gray-900">
                          {product.name}
                        </div>
                        <div className="text-sm text-gray-600">
                          {product.subcategory}
                        </div>
                      </div>
                    </TableCell>
                    <TableCell>
                      <Badge variant="secondary">
                        {categories.find((c) => c.id === product.category)?.name}
                      </Badge>
                    </TableCell>
                    <TableCell className="text-right font-medium">
                      €{product.price.toFixed(2)}
                    </TableCell>
                    <TableCell className="text-center">
                      <span
                        className={`font-semibold ${
                          product.stock === 0
                            ? 'text-red-600'
                            : product.stock < 20
                            ? 'text-orange-600'
                            : 'text-gray-900'
                        }`}
                      >
                        {product.stock}
                      </span>
                    </TableCell>
                    <TableCell className="text-center">
                      {getStockBadge(product)}
                    </TableCell>
                    <TableCell className="text-right font-medium">
                      €{(product.price * product.stock).toLocaleString('it-IT', {
                        minimumFractionDigits: 2,
                      })}
                    </TableCell>
                    <TableCell className="text-right">
                      <Button variant="ghost" size="sm">
                        <Edit className="w-4 h-4" />
                      </Button>
                    </TableCell>
                  </TableRow>
                ))
              )}
            </TableBody>
          </Table>
        </div>

        {/* Results count */}
        <div className="mt-4 text-sm text-gray-600 text-center">
          Visualizzati {filteredProducts.length} di {products.length} prodotti
        </div>
      </div>
    </div>
  );
}
