import { useState } from 'react';
import { Package, CheckSquare, Square, QrCode, Printer, AlertCircle, CheckCircle } from 'lucide-react';
import { packingTasks, PackingTask, packingStats } from '../data/packing';
import { Button } from './ui/button';
import { Badge } from './ui/badge';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Progress } from './ui/progress';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from './ui/dialog';

export function PackingPage() {
  const [selectedTask, setSelectedTask] = useState<PackingTask | null>(null);
  const [pickedItems, setPickedItems] = useState<Set<string>>(new Set());

  const handleToggleItem = (itemId: string) => {
    const newPicked = new Set(pickedItems);
    if (newPicked.has(itemId)) {
      newPicked.delete(itemId);
    } else {
      newPicked.add(itemId);
    }
    setPickedItems(newPicked);
  };

  const getTaskProgress = (task: PackingTask) => {
    let totalItems = 0;
    let pickedItemsCount = 0;

    task.items.forEach(item => {
      // Count bars
      totalItems += item.bars.length;
      pickedItemsCount += item.bars.filter(b => b.picked).length;

      // Count kit components
      if (item.kit) {
        totalItems += item.kit.components.length;
        pickedItemsCount += item.kit.components.filter(c => c.picked).length;
      }
    });

    return totalItems > 0 ? Math.round((pickedItemsCount / totalItems) * 100) : 0;
  };

  const getPriorityColor = (priority: string) => {
    const colors = {
      'urgent': 'bg-red-100 border-red-300 text-red-800',
      'high': 'bg-orange-100 border-orange-300 text-orange-800',
      'normal': 'bg-blue-100 border-blue-300 text-blue-800',
      'low': 'bg-gray-100 border-gray-300 text-gray-800'
    };
    return colors[priority as keyof typeof colors];
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header - Ottimizzato per tablet */}
        <div className="mb-8">
          <h1 className="text-4xl font-bold text-gray-900 mb-2">
            Packing & Preparazione
          </h1>
          <p className="text-gray-600 text-lg">
            Prepara e assembla gli ordini per la spedizione
          </p>
        </div>

        {/* Stats - Layout ottimizzato per tocco */}
        <div className="grid grid-cols-2 md:grid-cols-5 gap-4 mb-8">
          <Card>
            <CardHeader className="pb-3">
              <CardTitle className="text-sm text-gray-600">Da preparare</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold text-orange-600">
                {packingStats.toPack}
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardHeader className="pb-3">
              <CardTitle className="text-sm text-blue-600">In corso</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold text-blue-600">
                {packingStats.inProgress}
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardHeader className="pb-3">
              <CardTitle className="text-sm text-green-600">Completati</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold text-green-600">
                {packingStats.completed}
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardHeader className="pb-3">
              <CardTitle className="text-sm text-red-600">Urgenti</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold text-red-600">
                {packingStats.urgent}
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardHeader className="pb-3">
              <CardTitle className="text-sm text-gray-600">Totali</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold">{packingStats.total}</div>
            </CardContent>
          </Card>
        </div>

        {/* Packing Tasks - Card grandi per tablet */}
        <div className="space-y-4">
          {packingTasks
            .filter(task => task.status !== 'shipped')
            .sort((a, b) => {
              // Ordina per priorità e data
              const priorityOrder = { urgent: 0, high: 1, normal: 2, low: 3 };
              const aPriority = priorityOrder[a.priority as keyof typeof priorityOrder];
              const bPriority = priorityOrder[b.priority as keyof typeof priorityOrder];
              if (aPriority !== bPriority) return aPriority - bPriority;
              return new Date(a.dueDate).getTime() - new Date(b.dueDate).getTime();
            })
            .map((task) => {
              const progress = getTaskProgress(task);
              const itemsCount = task.items.length;

              return (
                <Card
                  key={task.id}
                  className={`cursor-pointer hover:shadow-lg transition-shadow ${
                    task.priority === 'urgent' ? 'border-2 border-red-300' : ''
                  }`}
                  onClick={() => setSelectedTask(task)}
                >
                  <CardContent className="p-6">
                    <div className="flex items-start justify-between mb-4">
                      <div className="flex-1">
                        <div className="flex items-center gap-3 mb-2">
                          <h3 className="text-xl font-bold">{task.packingNumber}</h3>
                          <Badge
                            variant="outline"
                            className={getPriorityColor(task.priority)}
                          >
                            {task.priority === 'urgent'
                              ? 'URGENTE'
                              : task.priority === 'high'
                              ? 'ALTA'
                              : task.priority === 'normal'
                              ? 'NORMALE'
                              : 'BASSA'}
                          </Badge>
                          {task.status === 'in-progress' && (
                            <Badge className="bg-blue-600">In lavorazione</Badge>
                          )}
                        </div>
                        <div className="text-gray-600 mb-1">
                          Ordine: <span className="font-mono font-medium">{task.orderNumber}</span>
                        </div>
                        <div className="text-gray-900 font-medium mb-1">
                          {task.customer.company}
                        </div>
                        <div className="text-sm text-gray-600">
                          Consegna: {new Date(task.dueDate).toLocaleDateString('it-IT')}
                        </div>
                      </div>
                      <div className="text-right">
                        <div className="text-3xl font-bold text-gray-900 mb-1">
                          {itemsCount}
                        </div>
                        <div className="text-sm text-gray-600">
                          {itemsCount === 1 ? 'articolo' : 'articoli'}
                        </div>
                      </div>
                    </div>

                    <div className="space-y-2">
                      <div className="flex items-center justify-between text-sm">
                        <span className="text-gray-600">Avanzamento</span>
                        <span className="font-semibold">{progress}%</span>
                      </div>
                      <Progress value={progress} className="h-3" />
                    </div>

                    {task.assignedTo && (
                      <div className="mt-4 text-sm text-gray-600">
                        Assegnato a: <span className="font-medium text-gray-900">{task.assignedTo}</span>
                      </div>
                    )}

                    {task.notes && (
                      <div className="mt-4 p-3 bg-orange-50 border border-orange-200 rounded text-sm text-orange-800">
                        <AlertCircle className="w-4 h-4 inline mr-2" />
                        {task.notes}
                      </div>
                    )}
                  </CardContent>
                </Card>
              );
            })}
        </div>
      </div>

      {/* Packing Detail Dialog - Interfaccia ottimizzata per operatori */}
      <Dialog open={!!selectedTask} onOpenChange={() => setSelectedTask(null)}>
        <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto">
          {selectedTask && (
            <>
              <DialogHeader>
                <DialogTitle className="text-2xl flex items-center gap-3">
                  {selectedTask.packingNumber}
                  <Badge className={getPriorityColor(selectedTask.priority)}>
                    {selectedTask.priority.toUpperCase()}
                  </Badge>
                </DialogTitle>
                <div className="text-gray-600">
                  Cliente: {selectedTask.customer.company}
                </div>
              </DialogHeader>

              <div className="space-y-6 mt-6">
                {/* Info ordine */}
                <Card>
                  <CardContent className="p-4">
                    <div className="grid grid-cols-2 gap-4 text-sm">
                      <div>
                        <span className="text-gray-600">Ordine:</span>{' '}
                        <span className="font-mono font-medium">{selectedTask.orderNumber}</span>
                      </div>
                      <div>
                        <span className="text-gray-600">Consegna:</span>{' '}
                        <span className="font-medium">
                          {new Date(selectedTask.dueDate).toLocaleDateString('it-IT')}
                        </span>
                      </div>
                    </div>
                  </CardContent>
                </Card>

                {/* Items da preparare */}
                {selectedTask.items.map((item, itemIndex) => (
                  <div key={itemIndex} className="border border-gray-200 rounded-lg p-6">
                    <div className="flex items-center justify-between mb-6">
                      <div>
                        <h3 className="text-xl font-bold mb-1">{item.productName}</h3>
                        <div className="text-sm text-gray-600 font-mono">{item.productCode}</div>
                      </div>
                      <div className="text-right">
                        <div className="text-3xl font-bold">{item.quantity}</div>
                        <div className="text-sm text-gray-600">pz</div>
                      </div>
                    </div>

                    {/* Barre */}
                    <div className="mb-6">
                      <h4 className="font-semibold text-lg mb-3 flex items-center gap-2">
                        📏 Barre necessarie
                      </h4>
                      <div className="space-y-3">
                        {item.bars.map((bar, barIndex) => (
                          <button
                            key={barIndex}
                            onClick={() => handleToggleItem(`${itemIndex}-bar-${barIndex}`)}
                            className={`w-full p-4 rounded-lg border-2 text-left transition-all ${
                              bar.picked
                                ? 'bg-green-50 border-green-500'
                                : 'bg-white border-gray-300 hover:border-gray-400'
                            }`}
                          >
                            <div className="flex items-center gap-4">
                              <div className="flex-shrink-0">
                                {bar.picked ? (
                                  <CheckSquare className="w-8 h-8 text-green-600" />
                                ) : (
                                  <Square className="w-8 h-8 text-gray-400" />
                                )}
                              </div>
                              <div className="flex-1">
                                <div className="font-medium text-lg">{bar.name}</div>
                                <div className="text-sm text-gray-600 space-y-1 mt-1">
                                  <div>Quantità: <span className="font-medium">{bar.quantity} pz</span></div>
                                  <div>Lunghezza: <span className="font-medium">{bar.length}mm</span></div>
                                  <div>Lotto: <span className="font-mono font-medium">{bar.lotNumber}</span></div>
                                  <div className="flex items-center gap-1">
                                    📍 <span className="font-mono">
                                      {bar.location.warehouse}-{bar.location.aisle}-
                                      {bar.location.shelf}-{bar.location.box}
                                    </span>
                                  </div>
                                </div>
                              </div>
                            </div>
                          </button>
                        ))}
                      </div>
                    </div>

                    {/* Kit minuteria */}
                    {item.kit && (
                      <div>
                        <h4 className="font-semibold text-lg mb-3 flex items-center gap-2">
                          📦 Kit minuteria
                        </h4>
                        <div className="bg-blue-50 border border-blue-200 rounded-lg p-4 mb-4">
                          <div className="flex items-center justify-between">
                            <div>
                              <div className="font-medium text-lg">{item.kit.name}</div>
                              <div className="text-sm text-gray-600 font-mono">{item.kit.code}</div>
                            </div>
                            {item.kit.qrCode && (
                              <div className="flex flex-col items-end gap-2">
                                <Button size="sm" variant="outline">
                                  <QrCode className="w-4 h-4 mr-2" />
                                  {item.kit.qrCode}
                                </Button>
                                <Button size="sm" variant="outline">
                                  <Printer className="w-4 h-4 mr-2" />
                                  Stampa etichetta
                                </Button>
                              </div>
                            )}
                          </div>
                        </div>

                        <div className="space-y-2">
                          {item.kit.components.map((component, compIndex) => (
                            <button
                              key={compIndex}
                              onClick={() =>
                                handleToggleItem(`${itemIndex}-comp-${compIndex}`)
                              }
                              className={`w-full p-3 rounded-lg border text-left transition-all ${
                                component.picked
                                  ? 'bg-green-50 border-green-500'
                                  : 'bg-white border-gray-300 hover:border-gray-400'
                              }`}
                            >
                              <div className="flex items-center gap-3">
                                <div className="flex-shrink-0">
                                  {component.picked ? (
                                    <CheckCircle className="w-6 h-6 text-green-600" />
                                  ) : (
                                    <Square className="w-6 h-6 text-gray-400" />
                                  )}
                                </div>
                                <div className="flex-1 min-w-0">
                                  <div className="font-medium truncate">{component.name}</div>
                                  <div className="text-sm text-gray-600">
                                    Qtà: {component.quantity} • 
                                    <span className="ml-1 font-mono">
                                      {component.location.warehouse}-{component.location.aisle}-
                                      {component.location.shelf}-{component.location.box}
                                    </span>
                                  </div>
                                </div>
                              </div>
                            </button>
                          ))}
                        </div>

                        {item.kit.allPicked && (
                          <div className="mt-4 p-4 bg-green-50 border border-green-500 rounded-lg">
                            <div className="flex items-center gap-2 text-green-800">
                              <CheckCircle className="w-5 h-5" />
                              <span className="font-semibold">Kit completato!</span>
                            </div>
                          </div>
                        )}
                      </div>
                    )}
                  </div>
                ))}

                {/* Azioni finali */}
                <div className="flex gap-4 pt-4">
                  <Button
                    variant="outline"
                    className="flex-1 h-14 text-lg"
                    onClick={() => setSelectedTask(null)}
                  >
                    Chiudi
                  </Button>
                  <Button
                    className="flex-1 h-14 text-lg bg-green-600 hover:bg-green-700"
                    disabled={getTaskProgress(selectedTask) < 100}
                  >
                    <CheckCircle className="w-5 h-5 mr-2" />
                    Completa preparazione
                  </Button>
                </div>
              </div>
            </>
          )}
        </DialogContent>
      </Dialog>
    </div>
  );
}
