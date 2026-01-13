import { useState } from 'react';
import { Search, Filter, Download, Eye, Package, Truck, CheckCircle, Clock } from 'lucide-react';
import { orders, Order } from '../data/orders';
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
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from './ui/dialog';

export function OrdersPage() {
  const [searchTerm, setSearchTerm] = useState('');
  const [filterStatus, setFilterStatus] = useState<string>('all');
  const [selectedOrder, setSelectedOrder] = useState<Order | null>(null);

  const filteredOrders = orders.filter((order) => {
    const matchesSearch =
      order.orderNumber.toLowerCase().includes(searchTerm.toLowerCase()) ||
      order.customer.company.toLowerCase().includes(searchTerm.toLowerCase()) ||
      order.customer.name.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesStatus =
      filterStatus === 'all' || order.status === filterStatus;

    return matchesSearch && matchesStatus;
  });

  const getStatusInfo = (status: Order['status']) => {
    switch (status) {
      case 'pending':
        return {
          icon: Clock,
          label: 'In attesa',
          color: 'bg-orange-100 text-orange-800 border-orange-200',
        };
      case 'processing':
        return {
          icon: Package,
          label: 'In lavorazione',
          color: 'bg-blue-100 text-blue-800 border-blue-200',
        };
      case 'completed':
        return {
          icon: CheckCircle,
          label: 'Completato',
          color: 'bg-green-100 text-green-800 border-green-200',
        };
      case 'shipped':
        return {
          icon: Truck,
          label: 'Spedito',
          color: 'bg-indigo-100 text-indigo-800 border-indigo-200',
        };
    }
  };

  const stats = {
    total: orders.length,
    pending: orders.filter((o) => o.status === 'pending').length,
    processing: orders.filter((o) => o.status === 'processing').length,
    completed: orders.filter((o) => o.status === 'completed').length,
    shipped: orders.filter((o) => o.status === 'shipped').length,
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-4xl font-bold text-gray-900 mb-2">
            Gestione Ordini
          </h1>
          <p className="text-gray-600">
            Monitora e gestisci gli ordini dei clienti
          </p>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-2 md:grid-cols-5 gap-4 mb-8">
          <div className="bg-white border border-gray-200 rounded-lg p-4">
            <div className="text-sm text-gray-600 mb-1">Totali</div>
            <div className="text-2xl font-bold text-gray-900">
              {stats.total}
            </div>
          </div>
          <div className="bg-white border border-orange-200 rounded-lg p-4">
            <div className="text-sm text-orange-600 mb-1 flex items-center gap-1">
              <Clock className="w-3 h-3" />
              In attesa
            </div>
            <div className="text-2xl font-bold text-orange-600">
              {stats.pending}
            </div>
          </div>
          <div className="bg-white border border-blue-200 rounded-lg p-4">
            <div className="text-sm text-blue-600 mb-1 flex items-center gap-1">
              <Package className="w-3 h-3" />
              In lavorazione
            </div>
            <div className="text-2xl font-bold text-blue-600">
              {stats.processing}
            </div>
          </div>
          <div className="bg-white border border-green-200 rounded-lg p-4">
            <div className="text-sm text-green-600 mb-1 flex items-center gap-1">
              <CheckCircle className="w-3 h-3" />
              Completati
            </div>
            <div className="text-2xl font-bold text-green-600">
              {stats.completed}
            </div>
          </div>
          <div className="bg-white border border-indigo-200 rounded-lg p-4">
            <div className="text-sm text-indigo-600 mb-1 flex items-center gap-1">
              <Truck className="w-3 h-3" />
              Spediti
            </div>
            <div className="text-2xl font-bold text-indigo-600">
              {stats.shipped}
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
                  placeholder="Cerca per numero ordine, cliente o azienda..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="pl-10"
                />
              </div>
            </div>

            {/* Status filter */}
            <Select value={filterStatus} onValueChange={setFilterStatus}>
              <SelectTrigger className="w-full lg:w-48">
                <SelectValue placeholder="Stato" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">Tutti gli stati</SelectItem>
                <SelectItem value="pending">In attesa</SelectItem>
                <SelectItem value="processing">In lavorazione</SelectItem>
                <SelectItem value="completed">Completati</SelectItem>
                <SelectItem value="shipped">Spediti</SelectItem>
              </SelectContent>
            </Select>

            {/* Export */}
            <Button variant="outline" className="w-full lg:w-auto">
              <Download className="w-4 h-4 mr-2" />
              Esporta CSV
            </Button>
          </div>
        </div>

        {/* Orders Table */}
        <div className="bg-white border border-gray-200 rounded-lg overflow-hidden">
          <Table>
            <TableHeader>
              <TableRow className="bg-gray-50">
                <TableHead>Numero Ordine</TableHead>
                <TableHead>Cliente</TableHead>
                <TableHead>Data</TableHead>
                <TableHead className="text-center">Articoli</TableHead>
                <TableHead className="text-center">Stato</TableHead>
                <TableHead className="text-right">Totale</TableHead>
                <TableHead className="text-right">Azioni</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filteredOrders.length === 0 ? (
                <TableRow>
                  <TableCell colSpan={7} className="text-center py-12">
                    <div className="flex flex-col items-center">
                      <Package className="w-12 h-12 text-gray-400 mb-3" />
                      <p className="text-gray-600">Nessun ordine trovato</p>
                    </div>
                  </TableCell>
                </TableRow>
              ) : (
                filteredOrders.map((order) => {
                  const statusInfo = getStatusInfo(order.status);
                  const StatusIcon = statusInfo.icon;

                  return (
                    <TableRow key={order.id} className="hover:bg-gray-50">
                      <TableCell>
                        <div>
                          <div className="font-mono font-medium text-gray-900">
                            {order.orderNumber}
                          </div>
                          {order.notes && (
                            <div className="text-xs text-gray-500 mt-1">
                              Note presenti
                            </div>
                          )}
                        </div>
                      </TableCell>
                      <TableCell>
                        <div>
                          <div className="font-medium text-gray-900">
                            {order.customer.name}
                          </div>
                          <div className="text-sm text-gray-600">
                            {order.customer.company}
                          </div>
                        </div>
                      </TableCell>
                      <TableCell>
                        <div className="text-sm text-gray-900">
                          {new Date(order.date).toLocaleDateString('it-IT', {
                            day: '2-digit',
                            month: '2-digit',
                            year: 'numeric',
                          })}
                        </div>
                      </TableCell>
                      <TableCell className="text-center">
                        <span className="inline-flex items-center justify-center w-8 h-8 rounded-full bg-gray-100 text-gray-900 font-medium text-sm">
                          {order.items.length}
                        </span>
                      </TableCell>
                      <TableCell className="text-center">
                        <Badge
                          variant="outline"
                          className={`${statusInfo.color} flex items-center gap-1 w-fit mx-auto`}
                        >
                          <StatusIcon className="w-3 h-3" />
                          {statusInfo.label}
                        </Badge>
                      </TableCell>
                      <TableCell className="text-right">
                        <div className="font-semibold text-gray-900">
                          €{order.total.toLocaleString('it-IT', {
                            minimumFractionDigits: 2,
                          })}
                        </div>
                      </TableCell>
                      <TableCell className="text-right">
                        <Button
                          variant="ghost"
                          size="sm"
                          onClick={() => setSelectedOrder(order)}
                        >
                          <Eye className="w-4 h-4 mr-1" />
                          Dettagli
                        </Button>
                      </TableCell>
                    </TableRow>
                  );
                })
              )}
            </TableBody>
          </Table>
        </div>

        {/* Results count */}
        <div className="mt-4 text-sm text-gray-600 text-center">
          Visualizzati {filteredOrders.length} di {orders.length} ordini
        </div>
      </div>

      {/* Order Detail Dialog */}
      <Dialog open={!!selectedOrder} onOpenChange={() => setSelectedOrder(null)}>
        <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto">
          {selectedOrder && (
            <>
              <DialogHeader>
                <DialogTitle className="text-2xl">
                  Ordine {selectedOrder.orderNumber}
                </DialogTitle>
              </DialogHeader>

              <div className="space-y-6 mt-4">
                {/* Status and Date */}
                <div className="flex items-center justify-between">
                  <Badge
                    variant="outline"
                    className={`${getStatusInfo(selectedOrder.status).color} flex items-center gap-2 text-base px-4 py-2`}
                  >
                    {React.createElement(getStatusInfo(selectedOrder.status).icon, {
                      className: 'w-4 h-4',
                    })}
                    {getStatusInfo(selectedOrder.status).label}
                  </Badge>
                  <div className="text-sm text-gray-600">
                    Data: {new Date(selectedOrder.date).toLocaleDateString('it-IT', {
                      day: '2-digit',
                      month: 'long',
                      year: 'numeric',
                    })}
                  </div>
                </div>

                {/* Customer Info */}
                <div className="bg-gray-50 rounded-lg p-4">
                  <h3 className="font-semibold text-gray-900 mb-3">
                    Informazioni Cliente
                  </h3>
                  <div className="grid grid-cols-2 gap-4 text-sm">
                    <div>
                      <div className="text-gray-600 mb-1">Nome</div>
                      <div className="font-medium">{selectedOrder.customer.name}</div>
                    </div>
                    <div>
                      <div className="text-gray-600 mb-1">Azienda</div>
                      <div className="font-medium">{selectedOrder.customer.company}</div>
                    </div>
                    <div>
                      <div className="text-gray-600 mb-1">Email</div>
                      <div className="font-medium">{selectedOrder.customer.email}</div>
                    </div>
                  </div>
                </div>

                {/* Order Items */}
                <div>
                  <h3 className="font-semibold text-gray-900 mb-3">
                    Prodotti Ordinati
                  </h3>
                  <div className="border border-gray-200 rounded-lg overflow-hidden">
                    <Table>
                      <TableHeader>
                        <TableRow className="bg-gray-50">
                          <TableHead>Codice</TableHead>
                          <TableHead>Prodotto</TableHead>
                          <TableHead className="text-center">Qtà</TableHead>
                          <TableHead className="text-right">Prezzo Unit.</TableHead>
                          <TableHead className="text-right">Totale</TableHead>
                        </TableRow>
                      </TableHeader>
                      <TableBody>
                        {selectedOrder.items.map((item, index) => (
                          <TableRow key={index}>
                            <TableCell className="font-mono text-sm">
                              {item.productCode}
                            </TableCell>
                            <TableCell>
                              <div>
                                <div className="font-medium">{item.productName}</div>
                                {item.customizations && (
                                  <div className="text-xs text-gray-600 mt-1 space-y-0.5">
                                    {item.customizations.hingeMilling && (
                                      <div>• Fresature cerniere</div>
                                    )}
                                    {item.customizations.lockMilling && (
                                      <div>• Fresature serratura</div>
                                    )}
                                    {item.customizations.angle45 && (
                                      <div>• Angoli a 45°</div>
                                    )}
                                  </div>
                                )}
                              </div>
                            </TableCell>
                            <TableCell className="text-center font-medium">
                              {item.quantity}
                            </TableCell>
                            <TableCell className="text-right">
                              €{item.unitPrice.toFixed(2)}
                            </TableCell>
                            <TableCell className="text-right font-semibold">
                              €{item.total.toFixed(2)}
                            </TableCell>
                          </TableRow>
                        ))}
                      </TableBody>
                    </Table>
                  </div>
                </div>

                {/* Order Summary */}
                <div className="bg-gray-50 rounded-lg p-4">
                  <div className="space-y-2 text-sm">
                    <div className="flex justify-between">
                      <span className="text-gray-600">Subtotale</span>
                      <span className="font-medium">
                        €{selectedOrder.subtotal.toFixed(2)}
                      </span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-600">IVA (22%)</span>
                      <span className="font-medium">
                        €{selectedOrder.tax.toFixed(2)}
                      </span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-600">Spedizione</span>
                      <span className="font-medium">
                        {selectedOrder.shipping === 0 ? (
                          <span className="text-green-600">Gratuita</span>
                        ) : (
                          `€${selectedOrder.shipping.toFixed(2)}`
                        )}
                      </span>
                    </div>
                    <div className="border-t border-gray-300 pt-2 mt-2">
                      <div className="flex justify-between items-center">
                        <span className="font-semibold text-base">Totale</span>
                        <span className="font-bold text-xl">
                          €{selectedOrder.total.toLocaleString('it-IT', {
                            minimumFractionDigits: 2,
                          })}
                        </span>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Notes */}
                {selectedOrder.notes && (
                  <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
                    <h3 className="font-semibold text-blue-900 mb-2">Note Ordine</h3>
                    <p className="text-sm text-blue-800">{selectedOrder.notes}</p>
                  </div>
                )}
              </div>
            </>
          )}
        </DialogContent>
      </Dialog>
    </div>
  );
}
