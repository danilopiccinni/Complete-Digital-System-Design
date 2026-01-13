import { useState } from 'react';
import { Search, Factory, CheckCircle, Clock, AlertTriangle, Play, Pause } from 'lucide-react';
import { productionOrders, ProductionOrder, productionStats } from '../data/production';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Badge } from './ui/badge';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select';
import { Progress } from './ui/progress';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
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
import { Tabs, TabsContent, TabsList, TabsTrigger } from './ui/tabs';

export function ProductionPage() {
  const [searchTerm, setSearchTerm] = useState('');
  const [filterStatus, setFilterStatus] = useState<string>('all');
  const [selectedOrder, setSelectedOrder] = useState<ProductionOrder | null>(null);

  const filteredOrders = productionOrders.filter((order) => {
    const matchesSearch =
      order.productionNumber.toLowerCase().includes(searchTerm.toLowerCase()) ||
      order.orderReference.toLowerCase().includes(searchTerm.toLowerCase()) ||
      order.productName.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesStatus = filterStatus === 'all' || order.status === filterStatus;

    return matchesSearch && matchesStatus;
  });

  const getStatusInfo = (status: ProductionOrder['status']) => {
    const statusConfig = {
      'pending': {
        label: 'In attesa',
        color: 'bg-gray-100 text-gray-800 border-gray-200',
        icon: Clock
      },
      'materials-check': {
        label: 'Verifica materiali',
        color: 'bg-yellow-100 text-yellow-800 border-yellow-200',
        icon: AlertTriangle
      },
      'in-production': {
        label: 'In produzione',
        color: 'bg-blue-100 text-blue-800 border-blue-200',
        icon: Factory
      },
      'quality-check': {
        label: 'Controllo qualità',
        color: 'bg-purple-100 text-purple-800 border-purple-200',
        icon: CheckCircle
      },
      'completed': {
        label: 'Completato',
        color: 'bg-green-100 text-green-800 border-green-200',
        icon: CheckCircle
      }
    };

    return statusConfig[status];
  };

  const getPriorityBadge = (priority: string) => {
    const priorityConfig = {
      'low': { label: 'Bassa', color: 'bg-gray-100 text-gray-600' },
      'normal': { label: 'Normale', color: 'bg-blue-100 text-blue-600' },
      'high': { label: 'Alta', color: 'bg-orange-100 text-orange-600' },
      'urgent': { label: 'Urgente', color: 'bg-red-100 text-red-600' }
    };

    const config = priorityConfig[priority as keyof typeof priorityConfig];
    return (
      <Badge variant="outline" className={config.color}>
        {config.label}
      </Badge>
    );
  };

  const getWorkProgress = (order: ProductionOrder) => {
    const completed = order.workSteps.filter(s => s.status === 'completed').length;
    const total = order.workSteps.length;
    return Math.round((completed / total) * 100);
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-4xl font-bold text-gray-900 mb-2">
            Gestione Produzione
          </h1>
          <p className="text-gray-600">
            Monitora ordini di produzione e distinte base
          </p>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-2 md:grid-cols-6 gap-4 mb-8">
          <Card>
            <CardHeader className="pb-2">
              <CardTitle className="text-sm text-gray-600">Totali</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{productionStats.total}</div>
            </CardContent>
          </Card>
          <Card>
            <CardHeader className="pb-2">
              <CardTitle className="text-sm text-gray-600 flex items-center gap-1">
                <Clock className="w-3 h-3" /> In attesa
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-gray-600">
                {productionStats.pending}
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardHeader className="pb-2">
              <CardTitle className="text-sm text-yellow-600 flex items-center gap-1">
                <AlertTriangle className="w-3 h-3" /> Verifica
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-yellow-600">
                {productionStats.materialsCheck}
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardHeader className="pb-2">
              <CardTitle className="text-sm text-blue-600 flex items-center gap-1">
                <Factory className="w-3 h-3" /> In produzione
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-blue-600">
                {productionStats.inProduction}
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardHeader className="pb-2">
              <CardTitle className="text-sm text-purple-600 flex items-center gap-1">
                <CheckCircle className="w-3 h-3" /> Qualità
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-purple-600">
                {productionStats.qualityCheck}
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardHeader className="pb-2">
              <CardTitle className="text-sm text-green-600 flex items-center gap-1">
                <CheckCircle className="w-3 h-3" /> Completati
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-green-600">
                {productionStats.completed}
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
                  placeholder="Cerca per numero produzione, ordine o prodotto..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="pl-10"
                />
              </div>
            </div>

            <Select value={filterStatus} onValueChange={setFilterStatus}>
              <SelectTrigger className="w-full lg:w-56">
                <SelectValue placeholder="Stato" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">Tutti gli stati</SelectItem>
                <SelectItem value="pending">In attesa</SelectItem>
                <SelectItem value="materials-check">Verifica materiali</SelectItem>
                <SelectItem value="in-production">In produzione</SelectItem>
                <SelectItem value="quality-check">Controllo qualità</SelectItem>
                <SelectItem value="completed">Completati</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </div>

        {/* Production Orders Table */}
        <div className="bg-white border border-gray-200 rounded-lg overflow-hidden">
          <Table>
            <TableHeader>
              <TableRow className="bg-gray-50">
                <TableHead>N. Produzione</TableHead>
                <TableHead>Prodotto</TableHead>
                <TableHead className="text-center">Qtà</TableHead>
                <TableHead>Priorità</TableHead>
                <TableHead>Stato</TableHead>
                <TableHead>Avanzamento</TableHead>
                <TableHead>Assegnato a</TableHead>
                <TableHead className="text-right">Azioni</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filteredOrders.length === 0 ? (
                <TableRow>
                  <TableCell colSpan={8} className="text-center py-12">
                    <Factory className="w-12 h-12 text-gray-400 mx-auto mb-3" />
                    <p className="text-gray-600">Nessun ordine di produzione trovato</p>
                  </TableCell>
                </TableRow>
              ) : (
                filteredOrders.map((order) => {
                  const statusInfo = getStatusInfo(order.status);
                  const StatusIcon = statusInfo.icon;
                  const progress = getWorkProgress(order);

                  return (
                    <TableRow key={order.id} className="hover:bg-gray-50">
                      <TableCell>
                        <div>
                          <div className="font-mono font-medium">{order.productionNumber}</div>
                          <div className="text-xs text-gray-500">
                            Ordine: {order.orderReference}
                          </div>
                        </div>
                      </TableCell>
                      <TableCell>
                        <div>
                          <div className="font-medium">{order.productName}</div>
                          <div className="text-sm text-gray-600">{order.productCode}</div>
                        </div>
                      </TableCell>
                      <TableCell className="text-center">
                        <span className="inline-flex items-center justify-center w-8 h-8 rounded-full bg-gray-100 font-medium">
                          {order.quantity}
                        </span>
                      </TableCell>
                      <TableCell>{getPriorityBadge(order.priority)}</TableCell>
                      <TableCell>
                        <Badge variant="outline" className={statusInfo.color}>
                          <StatusIcon className="w-3 h-3 mr-1" />
                          {statusInfo.label}
                        </Badge>
                      </TableCell>
                      <TableCell>
                        <div className="w-full max-w-32">
                          <div className="flex items-center gap-2 mb-1">
                            <Progress value={progress} className="h-2" />
                            <span className="text-xs font-medium text-gray-600 whitespace-nowrap">
                              {progress}%
                            </span>
                          </div>
                        </div>
                      </TableCell>
                      <TableCell>
                        <div className="text-sm">
                          {order.assignedTo || (
                            <span className="text-gray-400 italic">Non assegnato</span>
                          )}
                        </div>
                      </TableCell>
                      <TableCell className="text-right">
                        <Button
                          variant="ghost"
                          size="sm"
                          onClick={() => setSelectedOrder(order)}
                        >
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
      </div>

      {/* Production Order Detail Dialog */}
      <Dialog open={!!selectedOrder} onOpenChange={() => setSelectedOrder(null)}>
        <DialogContent className="max-w-5xl max-h-[90vh] overflow-y-auto">
          {selectedOrder && (
            <>
              <DialogHeader>
                <DialogTitle className="text-2xl">
                  {selectedOrder.productionNumber}
                </DialogTitle>
                <div className="flex items-center gap-2 mt-2">
                  {getPriorityBadge(selectedOrder.priority)}
                  <Badge
                    variant="outline"
                    className={getStatusInfo(selectedOrder.status).color}
                  >
                    {getStatusInfo(selectedOrder.status).label}
                  </Badge>
                </div>
              </DialogHeader>

              <Tabs defaultValue="info" className="mt-4">
                <TabsList>
                  <TabsTrigger value="info">Informazioni</TabsTrigger>
                  <TabsTrigger value="bom">Distinta Base (BOM)</TabsTrigger>
                  <TabsTrigger value="worksteps">Fasi di lavoro</TabsTrigger>
                </TabsList>

                <TabsContent value="info" className="space-y-6 mt-6">
                  <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                    <div className="bg-gray-50 rounded-lg p-4">
                      <div className="text-sm text-gray-600 mb-1">Prodotto</div>
                      <div className="font-medium">{selectedOrder.productName}</div>
                      <div className="text-xs text-gray-500">{selectedOrder.productCode}</div>
                    </div>
                    <div className="bg-gray-50 rounded-lg p-4">
                      <div className="text-sm text-gray-600 mb-1">Quantità</div>
                      <div className="text-2xl font-bold">{selectedOrder.quantity}</div>
                    </div>
                    <div className="bg-gray-50 rounded-lg p-4">
                      <div className="text-sm text-gray-600 mb-1">Durata stimata</div>
                      <div className="text-2xl font-bold">{selectedOrder.estimatedDuration}h</div>
                    </div>
                    <div className="bg-gray-50 rounded-lg p-4">
                      <div className="text-sm text-gray-600 mb-1">Avanzamento</div>
                      <div className="text-2xl font-bold">{getWorkProgress(selectedOrder)}%</div>
                    </div>
                  </div>

                  {selectedOrder.customizations && (
                    <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
                      <h3 className="font-semibold text-blue-900 mb-3">Personalizzazioni</h3>
                      <div className="grid grid-cols-2 gap-3 text-sm">
                        {selectedOrder.customizations.width && (
                          <div>Larghezza: <span className="font-medium">{selectedOrder.customizations.width}mm</span></div>
                        )}
                        {selectedOrder.customizations.height && (
                          <div>Altezza: <span className="font-medium">{selectedOrder.customizations.height}mm</span></div>
                        )}
                        {selectedOrder.customizations.doorThickness && (
                          <div>Spessore anta: <span className="font-medium">{selectedOrder.customizations.doorThickness}mm</span></div>
                        )}
                        {selectedOrder.customizations.angle45 && (
                          <div className="text-green-700">✓ Angoli a 45°</div>
                        )}
                        {selectedOrder.customizations.hingeMilling && (
                          <div className="text-green-700">✓ Fresature cerniere</div>
                        )}
                        {selectedOrder.customizations.lockMilling && (
                          <div className="text-green-700">✓ Fresature serratura</div>
                        )}
                      </div>
                    </div>
                  )}

                  {selectedOrder.notes && (
                    <div className="bg-orange-50 border border-orange-200 rounded-lg p-4">
                      <h3 className="font-semibold text-orange-900 mb-2">Note</h3>
                      <p className="text-sm text-orange-800">{selectedOrder.notes}</p>
                    </div>
                  )}
                </TabsContent>

                <TabsContent value="bom" className="mt-6">
                  <h3 className="font-semibold text-lg mb-4">Distinta Base (BOM)</h3>
                  <div className="border border-gray-200 rounded-lg overflow-hidden">
                    <Table>
                      <TableHeader>
                        <TableRow className="bg-gray-50">
                          <TableHead>Codice</TableHead>
                          <TableHead>Articolo</TableHead>
                          <TableHead>Tipo</TableHead>
                          <TableHead className="text-right">Necessario</TableHead>
                          <TableHead className="text-right">Disponibile</TableHead>
                          <TableHead className="text-right">Riservato</TableHead>
                          <TableHead className="text-center">Stato</TableHead>
                        </TableRow>
                      </TableHeader>
                      <TableBody>
                        {selectedOrder.bom.map((item, index) => (
                          <TableRow key={index}>
                            <TableCell className="font-mono text-sm">{item.itemCode}</TableCell>
                            <TableCell className="font-medium">{item.itemName}</TableCell>
                            <TableCell>
                              <Badge variant="secondary">
                                {item.itemType === 'bar' ? 'Barra' : item.itemType === 'hardware' ? 'Minuteria' : 'Kit'}
                              </Badge>
                            </TableCell>
                            <TableCell className="text-right font-medium">
                              {item.quantity} {item.unit}
                            </TableCell>
                            <TableCell className="text-right">
                              <span className={item.available >= item.quantity ? 'text-green-600 font-medium' : 'text-red-600 font-medium'}>
                                {item.available}
                              </span>
                            </TableCell>
                            <TableCell className="text-right">
                              <span className="text-blue-600 font-medium">{item.reserved}</span>
                            </TableCell>
                            <TableCell className="text-center">
                              {item.missing > 0 ? (
                                <Badge variant="destructive">
                                  Mancanti: {item.missing}
                                </Badge>
                              ) : (
                                <Badge variant="outline" className="bg-green-100 text-green-800">
                                  OK
                                </Badge>
                              )}
                            </TableCell>
                          </TableRow>
                        ))}
                      </TableBody>
                    </Table>
                  </div>
                </TabsContent>

                <TabsContent value="worksteps" className="mt-6">
                  <h3 className="font-semibold text-lg mb-4">Fasi di lavorazione</h3>
                  <div className="space-y-3">
                    {selectedOrder.workSteps.map((step, index) => (
                      <div
                        key={index}
                        className={`border rounded-lg p-4 ${
                          step.status === 'completed'
                            ? 'border-green-200 bg-green-50'
                            : step.status === 'in-progress'
                            ? 'border-blue-200 bg-blue-50'
                            : 'border-gray-200 bg-white'
                        }`}
                      >
                        <div className="flex items-center justify-between">
                          <div className="flex items-center gap-3">
                            <div
                              className={`w-8 h-8 rounded-full flex items-center justify-center ${
                                step.status === 'completed'
                                  ? 'bg-green-600 text-white'
                                  : step.status === 'in-progress'
                                  ? 'bg-blue-600 text-white'
                                  : 'bg-gray-300 text-gray-600'
                              }`}
                            >
                              {step.status === 'completed' ? (
                                <CheckCircle className="w-5 h-5" />
                              ) : step.status === 'in-progress' ? (
                                <Play className="w-5 h-5" />
                              ) : (
                                index + 1
                              )}
                            </div>
                            <div>
                              <div className="font-medium">{step.step}</div>
                              {step.completedBy && (
                                <div className="text-sm text-gray-600">
                                  Completato da: {step.completedBy}
                                </div>
                              )}
                            </div>
                          </div>
                          <div className="text-right">
                            {step.status === 'completed' && step.completedAt && (
                              <div className="text-sm text-gray-600">{step.completedAt}</div>
                            )}
                            {step.duration && (
                              <div className="text-sm text-gray-600">{step.duration}h</div>
                            )}
                          </div>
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
