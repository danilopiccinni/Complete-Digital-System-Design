import { useState } from 'react';
import { Package, Search, Filter, Download, AlertCircle, MapPin, History, Layers } from 'lucide-react';
import { allInventoryItems, InventoryItem, stockMovements, inventoryStats } from '../data/inventory-extended';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Badge } from './ui/badge';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './ui/tabs';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from './ui/table';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from './ui/dialog';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';

export function InventoryExtendedPage() {
  const [searchTerm, setSearchTerm] = useState('');
  const [filterType, setFilterType] = useState<string>('all');
  const [filterStatus, setFilterStatus] = useState<string>('all');
  const [selectedItem, setSelectedItem] = useState<InventoryItem | null>(null);
  const [activeTab, setActiveTab] = useState('overview');

  const filteredItems = allInventoryItems.filter((item) => {
    const matchesSearch =
      item.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      item.code.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesType = filterType === 'all' || item.type === filterType;
    const matchesStatus = filterStatus === 'all' || item.status === filterStatus;

    return matchesSearch && matchesType && matchesStatus;
  });

  const getStatusBadge = (item: InventoryItem) => {
    const statusConfig = {
      'available': { label: 'Disponibile', color: 'bg-green-100 text-green-800 border-green-200' },
      'reserved': { label: 'Riservato', color: 'bg-blue-100 text-blue-800 border-blue-200' },
      'processing': { label: 'In lavorazione', color: 'bg-yellow-100 text-yellow-800 border-yellow-200' },
      'packing': { label: 'In packing', color: 'bg-purple-100 text-purple-800 border-purple-200' },
      'out-of-stock': { label: 'Esaurito', color: 'bg-red-100 text-red-800 border-red-200' }
    };

    const config = statusConfig[item.status];
    return (
      <Badge variant="outline" className={config.color}>
        {config.label}
      </Badge>
    );
  };

  const getTypeBadge = (type: string) => {
    const typeConfig = {
      'bar': { label: 'Barra', icon: '📏' },
      'hardware': { label: 'Minuteria', icon: '🔩' },
      'kit': { label: 'Kit', icon: '📦' },
      'finished': { label: 'Finito', icon: '✅' }
    };

    const config = typeConfig[type as keyof typeof typeConfig];
    return (
      <span className="inline-flex items-center gap-1 text-sm">
        <span>{config.icon}</span>
        <span>{config.label}</span>
      </span>
    );
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-4xl font-bold text-gray-900 mb-2">
            Magazzino Avanzato
          </h1>
          <p className="text-gray-600">
            Gestione completa inventario con lotti, ubicazioni e movimenti
          </p>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
          <Card>
            <CardHeader className="pb-3">
              <CardTitle className="text-sm font-medium text-gray-600">
                Articoli totali
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold text-gray-900">
                {inventoryStats.totalItems}
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardHeader className="pb-3">
              <CardTitle className="text-sm font-medium text-gray-600">
                Valore magazzino
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold text-gray-900">
                €{inventoryStats.totalValue.toLocaleString('it-IT')}
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardHeader className="pb-3">
              <CardTitle className="text-sm font-medium text-gray-600 flex items-center gap-1">
                <AlertCircle className="w-4 h-4" />
                Scorte basse
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold text-orange-600">
                {inventoryStats.lowStockItems}
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardHeader className="pb-3">
              <CardTitle className="text-sm font-medium text-gray-600">
                Articoli riservati
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold text-blue-600">
                {inventoryStats.reservedItems}
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Filters */}
        <div className="bg-white border border-gray-200 rounded-lg p-6 mb-6">
          <div className="flex flex-col lg:flex-row gap-4">
            <div className="flex-1">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
                <Input
                  placeholder="Cerca per nome o codice..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="pl-10"
                />
              </div>
            </div>

            <Select value={filterType} onValueChange={setFilterType}>
              <SelectTrigger className="w-full lg:w-48">
                <SelectValue placeholder="Tipologia" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">Tutte le tipologie</SelectItem>
                <SelectItem value="bar">Barre</SelectItem>
                <SelectItem value="hardware">Minuteria</SelectItem>
                <SelectItem value="kit">Kit</SelectItem>
                <SelectItem value="finished">Prodotti finiti</SelectItem>
              </SelectContent>
            </Select>

            <Select value={filterStatus} onValueChange={setFilterStatus}>
              <SelectTrigger className="w-full lg:w-48">
                <SelectValue placeholder="Stato" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">Tutti gli stati</SelectItem>
                <SelectItem value="available">Disponibile</SelectItem>
                <SelectItem value="reserved">Riservato</SelectItem>
                <SelectItem value="processing">In lavorazione</SelectItem>
                <SelectItem value="packing">In packing</SelectItem>
                <SelectItem value="out-of-stock">Esaurito</SelectItem>
              </SelectContent>
            </Select>

            <Button variant="outline" className="w-full lg:w-auto">
              <Download className="w-4 h-4 mr-2" />
              Esporta
            </Button>
          </div>
        </div>

        {/* Inventory Table */}
        <div className="bg-white border border-gray-200 rounded-lg overflow-hidden">
          <Table>
            <TableHeader>
              <TableRow className="bg-gray-50">
                <TableHead>Codice</TableHead>
                <TableHead>Articolo</TableHead>
                <TableHead>Tipo</TableHead>
                <TableHead className="text-center">Giacenza</TableHead>
                <TableHead className="text-center">Riservato</TableHead>
                <TableHead className="text-center">Disponibile</TableHead>
                <TableHead>Ubicazione</TableHead>
                <TableHead className="text-center">Stato</TableHead>
                <TableHead className="text-right">Azioni</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filteredItems.length === 0 ? (
                <TableRow>
                  <TableCell colSpan={9} className="text-center py-12">
                    <Package className="w-12 h-12 text-gray-400 mx-auto mb-3" />
                    <p className="text-gray-600">Nessun articolo trovato</p>
                  </TableCell>
                </TableRow>
              ) : (
                filteredItems.map((item) => (
                  <TableRow key={item.id} className="hover:bg-gray-50">
                    <TableCell>
                      <span className="font-mono text-sm font-medium">
                        {item.code}
                      </span>
                    </TableCell>
                    <TableCell>
                      <div>
                        <div className="font-medium text-gray-900">{item.name}</div>
                        <div className="text-sm text-gray-600">{item.category}</div>
                      </div>
                    </TableCell>
                    <TableCell>{getTypeBadge(item.type)}</TableCell>
                    <TableCell className="text-center">
                      <span className={`font-semibold ${
                        item.quantity <= item.minStock && item.quantity > 0
                          ? 'text-orange-600'
                          : item.quantity === 0
                          ? 'text-red-600'
                          : 'text-gray-900'
                      }`}>
                        {item.quantity}
                      </span>
                    </TableCell>
                    <TableCell className="text-center">
                      {item.reservedQuantity > 0 ? (
                        <span className="font-semibold text-blue-600">
                          {item.reservedQuantity}
                        </span>
                      ) : (
                        <span className="text-gray-400">-</span>
                      )}
                    </TableCell>
                    <TableCell className="text-center">
                      <span className="font-semibold text-green-600">
                        {item.quantity - item.reservedQuantity}
                      </span>
                    </TableCell>
                    <TableCell>
                      <div className="flex items-center gap-1 text-sm">
                        <MapPin className="w-3 h-3 text-gray-400" />
                        <span className="font-mono">
                          {item.location.warehouse}-{item.location.aisle}-
                          {item.location.shelf}-{item.location.box}
                        </span>
                      </div>
                    </TableCell>
                    <TableCell className="text-center">
                      {getStatusBadge(item)}
                    </TableCell>
                    <TableCell className="text-right">
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={() => setSelectedItem(item)}
                      >
                        Dettagli
                      </Button>
                    </TableCell>
                  </TableRow>
                ))
              )}
            </TableBody>
          </Table>
        </div>

        <div className="mt-4 text-sm text-gray-600 text-center">
          Visualizzati {filteredItems.length} di {allInventoryItems.length} articoli
        </div>
      </div>

      {/* Item Detail Dialog */}
      <Dialog open={!!selectedItem} onOpenChange={() => setSelectedItem(null)}>
        <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto">
          {selectedItem && (
            <>
              <DialogHeader>
                <DialogTitle className="text-2xl">
                  {selectedItem.name}
                </DialogTitle>
                <div className="text-sm font-mono text-gray-500">
                  {selectedItem.code}
                </div>
              </DialogHeader>

              <Tabs value={activeTab} onValueChange={setActiveTab}>
                <TabsList>
                  <TabsTrigger value="overview">Panoramica</TabsTrigger>
                  <TabsTrigger value="lots">Lotti</TabsTrigger>
                  <TabsTrigger value="location">Ubicazione</TabsTrigger>
                  <TabsTrigger value="movements">Movimenti</TabsTrigger>
                </TabsList>

                <TabsContent value="overview" className="space-y-6 mt-6">
                  <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                    <div className="bg-gray-50 rounded-lg p-4">
                      <div className="text-sm text-gray-600 mb-1">Giacenza</div>
                      <div className="text-2xl font-bold">{selectedItem.quantity}</div>
                    </div>
                    <div className="bg-gray-50 rounded-lg p-4">
                      <div className="text-sm text-gray-600 mb-1">Riservato</div>
                      <div className="text-2xl font-bold text-blue-600">
                        {selectedItem.reservedQuantity}
                      </div>
                    </div>
                    <div className="bg-gray-50 rounded-lg p-4">
                      <div className="text-sm text-gray-600 mb-1">Disponibile</div>
                      <div className="text-2xl font-bold text-green-600">
                        {selectedItem.quantity - selectedItem.reservedQuantity}
                      </div>
                    </div>
                    <div className="bg-gray-50 rounded-lg p-4">
                      <div className="text-sm text-gray-600 mb-1">Scorta min.</div>
                      <div className="text-2xl font-bold">{selectedItem.minStock}</div>
                    </div>
                  </div>

                  {selectedItem.specifications && (
                    <div className="bg-gray-50 rounded-lg p-4">
                      <h3 className="font-semibold mb-3">Specifiche tecniche</h3>
                      <div className="grid grid-cols-2 gap-3 text-sm">
                        {Object.entries(selectedItem.specifications).map(([key, value]) => (
                          <div key={key}>
                            <span className="text-gray-600 capitalize">{key}:</span>{' '}
                            <span className="font-medium">{value}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}

                  <div className="bg-gray-50 rounded-lg p-4">
                    <h3 className="font-semibold mb-3">Informazioni fornitore</h3>
                    <div className="space-y-2 text-sm">
                      <div>
                        <span className="text-gray-600">Fornitore:</span>{' '}
                        <span className="font-medium">{selectedItem.supplier}</span>
                      </div>
                      <div>
                        <span className="text-gray-600">Prezzo unitario:</span>{' '}
                        <span className="font-medium">
                          €{selectedItem.unitPrice.toFixed(2)}
                        </span>
                      </div>
                      <div>
                        <span className="text-gray-600">Valore totale:</span>{' '}
                        <span className="font-medium">
                          €{(selectedItem.quantity * selectedItem.unitPrice).toFixed(2)}
                        </span>
                      </div>
                    </div>
                  </div>
                </TabsContent>

                <TabsContent value="lots" className="space-y-4 mt-6">
                  <h3 className="font-semibold flex items-center gap-2">
                    <Layers className="w-5 h-5" />
                    Lotti disponibili
                  </h3>
                  {selectedItem.lots.map((lot, index) => (
                    <div
                      key={index}
                      className="border border-gray-200 rounded-lg p-4 space-y-2"
                    >
                      <div className="flex items-center justify-between">
                        <span className="font-mono font-medium">{lot.lotNumber}</span>
                        <Badge>{lot.quantity} pz</Badge>
                      </div>
                      <div className="text-sm text-gray-600 space-y-1">
                        <div>Fornitore: {lot.supplier}</div>
                        <div>Data ingresso: {new Date(lot.entryDate).toLocaleDateString('it-IT')}</div>
                        {lot.expiryDate && (
                          <div>Scadenza: {new Date(lot.expiryDate).toLocaleDateString('it-IT')}</div>
                        )}
                      </div>
                    </div>
                  ))}
                </TabsContent>

                <TabsContent value="location" className="mt-6">
                  <div className="bg-gray-50 rounded-lg p-6">
                    <h3 className="font-semibold flex items-center gap-2 mb-4">
                      <MapPin className="w-5 h-5" />
                      Ubicazione fisica
                    </h3>
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                      <div>
                        <div className="text-sm text-gray-600 mb-1">Magazzino</div>
                        <div className="text-2xl font-bold">{selectedItem.location.warehouse}</div>
                      </div>
                      <div>
                        <div className="text-sm text-gray-600 mb-1">Corsia</div>
                        <div className="text-2xl font-bold">{selectedItem.location.aisle}</div>
                      </div>
                      <div>
                        <div className="text-sm text-gray-600 mb-1">Scaffale</div>
                        <div className="text-2xl font-bold">{selectedItem.location.shelf}</div>
                      </div>
                      <div>
                        <div className="text-sm text-gray-600 mb-1">Box</div>
                        <div className="text-2xl font-bold">{selectedItem.location.box}</div>
                      </div>
                    </div>
                    <div className="mt-6 pt-6 border-t border-gray-200">
                      <div className="text-sm font-mono text-center bg-white rounded p-3">
                        Codice ubicazione:{' '}
                        <span className="font-bold">
                          {selectedItem.location.warehouse}-{selectedItem.location.aisle}-
                          {selectedItem.location.shelf}-{selectedItem.location.box}
                        </span>
                      </div>
                    </div>
                  </div>
                </TabsContent>

                <TabsContent value="movements" className="mt-6">
                  <h3 className="font-semibold flex items-center gap-2 mb-4">
                    <History className="w-5 h-5" />
                    Ultimi movimenti
                  </h3>
                  <div className="space-y-3">
                    {stockMovements
                      .filter((m) => m.itemCode === selectedItem.code)
                      .slice(0, 10)
                      .map((movement) => (
                        <div
                          key={movement.id}
                          className="border border-gray-200 rounded-lg p-4"
                        >
                          <div className="flex items-center justify-between mb-2">
                            <Badge
                              variant={
                                movement.type === 'in' ? 'default' : 'secondary'
                              }
                              className={
                                movement.type === 'in'
                                  ? 'bg-green-100 text-green-800'
                                  : movement.type === 'out'
                                  ? 'bg-red-100 text-red-800'
                                  : 'bg-blue-100 text-blue-800'
                              }
                            >
                              {movement.type === 'in'
                                ? 'Carico'
                                : movement.type === 'out'
                                ? 'Scarico'
                                : movement.type === 'transfer'
                                ? 'Trasferimento'
                                : 'Rettifica'}
                            </Badge>
                            <span className="text-sm text-gray-600">
                              {new Date(movement.date).toLocaleDateString('it-IT')}
                            </span>
                          </div>
                          <div className="text-sm space-y-1">
                            <div>
                              <span className="text-gray-600">Quantità:</span>{' '}
                              <span className="font-medium">{movement.quantity}</span>
                            </div>
                            {movement.reference && (
                              <div>
                                <span className="text-gray-600">Riferimento:</span>{' '}
                                <span className="font-medium">{movement.reference}</span>
                              </div>
                            )}
                            <div>
                              <span className="text-gray-600">Operatore:</span>{' '}
                              <span className="font-medium">{movement.operator}</span>
                            </div>
                            {movement.notes && (
                              <div className="text-gray-600 italic">{movement.notes}</div>
                            )}
                          </div>
                        </div>
                      ))}
                  </div>
                </TabsContent>
              </Tabs>
            </>
          )}
        </DialogContent>
      </Dialog>
    </div>
  );
}
