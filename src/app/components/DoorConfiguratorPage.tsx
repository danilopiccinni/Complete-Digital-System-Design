import { useState } from 'react';
import { Plus, Trash2, Edit2, ChevronRight, Package, ShoppingCart } from 'lucide-react';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Label } from './ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select';
import { Checkbox } from './ui/checkbox';
import { Badge } from './ui/badge';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { toast } from 'sonner';

// Tipi
interface DoorConfiguration {
  id: string;
  model: string;
  modelName: string;
  width: number;
  height: number;
  doorThickness: number;
  openingDirection: 'left' | 'right';
  openingType: 'push' | 'pull';
  hardware: {
    hinges: boolean;
    screws: boolean;
    anchors: boolean;
    gaskets: boolean;
    mountingKit: boolean;
  };
  hardwareKit?: string;
  quantity: number;
}

// Modelli di porte disponibili
const doorModels = [
  { 
    id: 'FL-TCT', 
    name: 'FrameLESS TCT (Tirare)',
    description: 'Telaio a filo muro per porte a battente',
    minWidth: 600,
    maxWidth: 1200,
    minHeight: 2000,
    maxHeight: 2750
  },
  { 
    id: 'FL-TCS', 
    name: 'FrameLESS TCS (Spingere)',
    description: 'Telaio a filo muro per porte push',
    minWidth: 600,
    maxWidth: 1200,
    minHeight: 2000,
    maxHeight: 2750
  },
  { 
    id: 'FL-PIVOT', 
    name: 'FrameLESS PIVOT',
    description: 'Sistema pivot a filo muro',
    minWidth: 800,
    maxWidth: 1400,
    minHeight: 2200,
    maxHeight: 3000
  },
  { 
    id: 'TM-TP', 
    name: 'Telaio TP Minimal',
    description: 'Telaio minimal per porte standard',
    minWidth: 600,
    maxWidth: 1100,
    minHeight: 2000,
    maxHeight: 2400
  }
];

const hardwareKits = [
  { id: 'kit-standard', name: 'Kit Standard', includes: ['hinges', 'screws', 'anchors', 'gaskets'] },
  { id: 'kit-professional', name: 'Kit Professional', includes: ['hinges', 'screws', 'anchors', 'gaskets', 'mountingKit'] },
  { id: 'kit-pivot', name: 'Kit PIVOT', includes: ['hinges', 'screws', 'gaskets', 'mountingKit'] }
];

export function DoorConfiguratorPage() {
  // Configurazione corrente
  const [currentConfig, setCurrentConfig] = useState<Partial<DoorConfiguration>>({
    model: '',
    width: 900,
    height: 2200,
    doorThickness: 40,
    openingDirection: 'right',
    openingType: 'pull',
    hardware: {
      hinges: false,
      screws: false,
      anchors: false,
      gaskets: false,
      mountingKit: false
    },
    quantity: 1
  });

  // Lista porte configurate
  const [configuredDoors, setConfiguredDoors] = useState<DoorConfiguration[]>([]);
  
  // Porta in editing
  const [editingId, setEditingId] = useState<string | null>(null);

  const selectedModel = doorModels.find(m => m.id === currentConfig.model);

  // Validazione dimensioni
  const isValidWidth = () => {
    if (!selectedModel || !currentConfig.width) return true;
    return currentConfig.width >= selectedModel.minWidth && currentConfig.width <= selectedModel.maxWidth;
  };

  const isValidHeight = () => {
    if (!selectedModel || !currentConfig.height) return true;
    return currentConfig.height >= selectedModel.minHeight && currentConfig.height <= selectedModel.maxHeight;
  };

  // Aggiorna configurazione
  const updateConfig = (field: keyof DoorConfiguration, value: any) => {
    setCurrentConfig(prev => ({
      ...prev,
      [field]: value
    }));
  };

  // Toggle hardware
  const toggleHardware = (item: keyof DoorConfiguration['hardware']) => {
    setCurrentConfig(prev => ({
      ...prev,
      hardware: {
        ...prev.hardware!,
        [item]: !prev.hardware![item]
      }
    }));
  };

  // Applica kit hardware
  const applyHardwareKit = (kitId: string) => {
    const kit = hardwareKits.find(k => k.id === kitId);
    if (!kit) return;

    const newHardware = {
      hinges: kit.includes.includes('hinges'),
      screws: kit.includes.includes('screws'),
      anchors: kit.includes.includes('anchors'),
      gaskets: kit.includes.includes('gaskets'),
      mountingKit: kit.includes.includes('mountingKit')
    };

    setCurrentConfig(prev => ({
      ...prev,
      hardware: newHardware,
      hardwareKit: kitId
    }));

    toast.success(`Kit ${kit.name} applicato`);
  };

  // Aggiungi porta all'ordine
  const addDoorToOrder = () => {
    if (!currentConfig.model) {
      toast.error('Seleziona un modello di porta');
      return;
    }

    if (!isValidWidth() || !isValidHeight()) {
      toast.error('Verifica le dimensioni della porta');
      return;
    }

    const selectedModelData = doorModels.find(m => m.id === currentConfig.model);
    
    const newDoor: DoorConfiguration = {
      id: editingId || `door-${Date.now()}`,
      model: currentConfig.model!,
      modelName: selectedModelData!.name,
      width: currentConfig.width!,
      height: currentConfig.height!,
      doorThickness: currentConfig.doorThickness!,
      openingDirection: currentConfig.openingDirection!,
      openingType: currentConfig.openingType!,
      hardware: { ...currentConfig.hardware! },
      hardwareKit: currentConfig.hardwareKit,
      quantity: currentConfig.quantity || 1
    };

    if (editingId) {
      // Modifica porta esistente
      setConfiguredDoors(prev => 
        prev.map(door => door.id === editingId ? newDoor : door)
      );
      toast.success('Porta aggiornata');
      setEditingId(null);
    } else {
      // Aggiungi nuova porta
      setConfiguredDoors(prev => [...prev, newDoor]);
      toast.success('Porta aggiunta all\'ordine');
    }

    // Reset configurazione
    resetConfiguration();
  };

  // Reset configurazione
  const resetConfiguration = () => {
    setCurrentConfig({
      model: '',
      width: 900,
      height: 2200,
      doorThickness: 40,
      openingDirection: 'right',
      openingType: 'pull',
      hardware: {
        hinges: false,
        screws: false,
        anchors: false,
        gaskets: false,
        mountingKit: false
      },
      quantity: 1
    });
  };

  // Modifica porta
  const editDoor = (door: DoorConfiguration) => {
    setCurrentConfig(door);
    setEditingId(door.id);
    window.scrollTo({ top: 0, behavior: 'smooth' });
    toast.info('Modifica la configurazione e clicca su "Aggiorna porta"');
  };

  // Rimuovi porta
  const removeDoor = (id: string) => {
    setConfiguredDoors(prev => prev.filter(door => door.id !== id));
    toast.info('Porta rimossa dall\'ordine');
  };

  // Calcola totale articoli
  const getTotalItems = () => {
    return configuredDoors.reduce((sum, door) => sum + door.quantity, 0);
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-4xl font-bold text-gray-900 mb-2">
            Configuratore Porte
          </h1>
          <p className="text-gray-600 text-lg">
            Configura le tue porte in modo semplice e visuale
          </p>
        </div>

        {/* Main Layout */}
        <div className="grid lg:grid-cols-2 gap-8 mb-8">
          {/* Left: Visual Configurator */}
          <div className="space-y-6">
            {/* Model Selection */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <span className="flex items-center justify-center w-8 h-8 rounded-full bg-black text-white text-sm font-bold">
                    1
                  </span>
                  Seleziona il modello
                </CardTitle>
              </CardHeader>
              <CardContent>
                <Select
                  value={currentConfig.model}
                  onValueChange={(value) => updateConfig('model', value)}
                >
                  <SelectTrigger className="w-full h-12 text-lg">
                    <SelectValue placeholder="Scegli un modello di porta..." />
                  </SelectTrigger>
                  <SelectContent>
                    {doorModels.map(model => (
                      <SelectItem key={model.id} value={model.id}>
                        <div className="py-1">
                          <div className="font-medium">{model.name}</div>
                          <div className="text-sm text-gray-600">{model.description}</div>
                        </div>
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>

                {selectedModel && (
                  <div className="mt-4 p-3 bg-blue-50 border border-blue-200 rounded-lg text-sm">
                    <div className="font-medium text-blue-900 mb-1">Dimensioni disponibili:</div>
                    <div className="text-blue-800">
                      Larghezza: {selectedModel.minWidth} - {selectedModel.maxWidth} mm • 
                      Altezza: {selectedModel.minHeight} - {selectedModel.maxHeight} mm
                    </div>
                  </div>
                )}
              </CardContent>
            </Card>

            {/* Visual Door Representation */}
            {currentConfig.model && (
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <span className="flex items-center justify-center w-8 h-8 rounded-full bg-black text-white text-sm font-bold">
                      2
                    </span>
                    Configura dimensioni e apertura
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <DoorVisualizer
                    width={currentConfig.width!}
                    height={currentConfig.height!}
                    openingDirection={currentConfig.openingDirection!}
                    openingType={currentConfig.openingType!}
                    model={currentConfig.model!}
                    onWidthChange={(w) => updateConfig('width', w)}
                    onHeightChange={(h) => updateConfig('height', h)}
                    isValidWidth={isValidWidth()}
                    isValidHeight={isValidHeight()}
                  />

                  {/* Opening Controls */}
                  <div className="mt-6 grid grid-cols-2 gap-4">
                    <div>
                      <Label className="text-sm font-medium mb-2 block">Apertura</Label>
                      <div className="grid grid-cols-2 gap-2">
                        <Button
                          variant={currentConfig.openingDirection === 'left' ? 'default' : 'outline'}
                          className="h-12"
                          onClick={() => updateConfig('openingDirection', 'left')}
                        >
                          ← Sinistra
                        </Button>
                        <Button
                          variant={currentConfig.openingDirection === 'right' ? 'default' : 'outline'}
                          className="h-12"
                          onClick={() => updateConfig('openingDirection', 'right')}
                        >
                          Destra →
                        </Button>
                      </div>
                    </div>

                    <div>
                      <Label className="text-sm font-medium mb-2 block">Verso</Label>
                      <div className="grid grid-cols-2 gap-2">
                        <Button
                          variant={currentConfig.openingType === 'push' ? 'default' : 'outline'}
                          className="h-12"
                          onClick={() => updateConfig('openingType', 'push')}
                        >
                          Spinge
                        </Button>
                        <Button
                          variant={currentConfig.openingType === 'pull' ? 'default' : 'outline'}
                          className="h-12"
                          onClick={() => updateConfig('openingType', 'pull')}
                        >
                          Tira
                        </Button>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            )}
          </div>

          {/* Right: Hardware & Options */}
          <div className="space-y-6">
            {currentConfig.model && (
              <>
                {/* Hardware Selection */}
                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <span className="flex items-center justify-center w-8 h-8 rounded-full bg-black text-white text-sm font-bold">
                        3
                      </span>
                      Minuteria e accessori
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    {/* Quick Kits */}
                    <div>
                      <Label className="text-sm font-medium mb-2 block">Kit predefiniti</Label>
                      <div className="grid grid-cols-3 gap-2">
                        {hardwareKits.map(kit => (
                          <Button
                            key={kit.id}
                            variant={currentConfig.hardwareKit === kit.id ? 'default' : 'outline'}
                            className="h-auto py-3 flex flex-col items-center"
                            onClick={() => applyHardwareKit(kit.id)}
                          >
                            <Package className="w-5 h-5 mb-1" />
                            <span className="text-xs">{kit.name}</span>
                          </Button>
                        ))}
                      </div>
                    </div>

                    {/* Individual Items */}
                    <div>
                      <Label className="text-sm font-medium mb-3 block">Oppure seleziona singolarmente</Label>
                      <div className="space-y-3">
                        <label className="flex items-center gap-3 p-3 border border-gray-200 rounded-lg cursor-pointer hover:bg-gray-50">
                          <Checkbox
                            checked={currentConfig.hardware?.hinges}
                            onCheckedChange={() => toggleHardware('hinges')}
                          />
                          <div className="flex-1">
                            <div className="font-medium">Cerniere</div>
                            <div className="text-sm text-gray-600">Set completo per porta standard</div>
                          </div>
                        </label>

                        <label className="flex items-center gap-3 p-3 border border-gray-200 rounded-lg cursor-pointer hover:bg-gray-50">
                          <Checkbox
                            checked={currentConfig.hardware?.screws}
                            onCheckedChange={() => toggleHardware('screws')}
                          />
                          <div className="flex-1">
                            <div className="font-medium">Viti</div>
                            <div className="text-sm text-gray-600">Viti autofilettanti di fissaggio</div>
                          </div>
                        </label>

                        <label className="flex items-center gap-3 p-3 border border-gray-200 rounded-lg cursor-pointer hover:bg-gray-50">
                          <Checkbox
                            checked={currentConfig.hardware?.anchors}
                            onCheckedChange={() => toggleHardware('anchors')}
                          />
                          <div className="flex-1">
                            <div className="font-medium">Tasselli</div>
                            <div className="text-sm text-gray-600">Tasselli espansione per muro</div>
                          </div>
                        </label>

                        <label className="flex items-center gap-3 p-3 border border-gray-200 rounded-lg cursor-pointer hover:bg-gray-50">
                          <Checkbox
                            checked={currentConfig.hardware?.gaskets}
                            onCheckedChange={() => toggleHardware('gaskets')}
                          />
                          <div className="flex-1">
                            <div className="font-medium">Guarnizioni</div>
                            <div className="text-sm text-gray-600">Guarnizioni TPE nere</div>
                          </div>
                        </label>

                        <label className="flex items-center gap-3 p-3 border border-gray-200 rounded-lg cursor-pointer hover:bg-gray-50">
                          <Checkbox
                            checked={currentConfig.hardware?.mountingKit}
                            onCheckedChange={() => toggleHardware('mountingKit')}
                          />
                          <div className="flex-1">
                            <div className="font-medium">Kit di montaggio</div>
                            <div className="text-sm text-gray-600">Istruzioni + accessori extra</div>
                          </div>
                        </label>
                      </div>
                    </div>
                  </CardContent>
                </Card>

                {/* Quantity */}
                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <span className="flex items-center justify-center w-8 h-8 rounded-full bg-black text-white text-sm font-bold">
                        4
                      </span>
                      Quantità
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="flex items-center gap-4">
                      <Button
                        variant="outline"
                        size="icon"
                        className="h-12 w-12"
                        onClick={() => updateConfig('quantity', Math.max(1, (currentConfig.quantity || 1) - 1))}
                      >
                        -
                      </Button>
                      <Input
                        type="number"
                        value={currentConfig.quantity}
                        onChange={(e) => updateConfig('quantity', Math.max(1, parseInt(e.target.value) || 1))}
                        className="text-center text-2xl font-bold h-12"
                        min="1"
                      />
                      <Button
                        variant="outline"
                        size="icon"
                        className="h-12 w-12"
                        onClick={() => updateConfig('quantity', (currentConfig.quantity || 1) + 1)}
                      >
                        +
                      </Button>
                    </div>
                  </CardContent>
                </Card>

                {/* Add to Order Button */}
                <Button
                  onClick={addDoorToOrder}
                  className="w-full h-14 text-lg font-semibold"
                  disabled={!isValidWidth() || !isValidHeight()}
                >
                  <Plus className="w-5 h-5 mr-2" />
                  {editingId ? 'Aggiorna porta' : 'Aggiungi porta all\'ordine'}
                </Button>
              </>
            )}
          </div>
        </div>

        {/* Configured Doors List */}
        {configuredDoors.length > 0 && (
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center justify-between">
                <span>Porte configurate ({getTotalItems()} totali)</span>
                <Button variant="outline" onClick={() => toast.info('Funzionalità in sviluppo')}>
                  <ShoppingCart className="w-4 h-4 mr-2" />
                  Procedi con l'ordine
                </Button>
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {configuredDoors.map((door, index) => (
                  <div
                    key={door.id}
                    className="border border-gray-200 rounded-lg p-4 hover:shadow-md transition-shadow"
                  >
                    <div className="flex items-start gap-4">
                      <div className="flex-shrink-0 w-12 h-12 bg-gray-900 text-white rounded-lg flex items-center justify-center font-bold text-lg">
                        {index + 1}
                      </div>
                      
                      <div className="flex-1 min-w-0">
                        <div className="flex items-start justify-between mb-2">
                          <div>
                            <h3 className="font-semibold text-lg">{door.modelName}</h3>
                            <Badge variant="secondary" className="mt-1">{door.model}</Badge>
                          </div>
                          <div className="text-right">
                            <div className="text-2xl font-bold">{door.quantity}</div>
                            <div className="text-sm text-gray-600">pz</div>
                          </div>
                        </div>

                        <div className="grid grid-cols-2 md:grid-cols-4 gap-3 text-sm mb-3">
                          <div className="bg-gray-50 rounded p-2">
                            <div className="text-gray-600 text-xs">Larghezza</div>
                            <div className="font-medium">{door.width} mm</div>
                          </div>
                          <div className="bg-gray-50 rounded p-2">
                            <div className="text-gray-600 text-xs">Altezza</div>
                            <div className="font-medium">{door.height} mm</div>
                          </div>
                          <div className="bg-gray-50 rounded p-2">
                            <div className="text-gray-600 text-xs">Apertura</div>
                            <div className="font-medium">
                              {door.openingDirection === 'left' ? '← Sinistra' : 'Destra →'}
                            </div>
                          </div>
                          <div className="bg-gray-50 rounded p-2">
                            <div className="text-gray-600 text-xs">Verso</div>
                            <div className="font-medium">
                              {door.openingType === 'push' ? 'Spinge' : 'Tira'}
                            </div>
                          </div>
                        </div>

                        {/* Hardware */}
                        <div className="flex flex-wrap gap-2 mb-3">
                          {door.hardware.hinges && <Badge variant="outline">Cerniere</Badge>}
                          {door.hardware.screws && <Badge variant="outline">Viti</Badge>}
                          {door.hardware.anchors && <Badge variant="outline">Tasselli</Badge>}
                          {door.hardware.gaskets && <Badge variant="outline">Guarnizioni</Badge>}
                          {door.hardware.mountingKit && <Badge variant="outline">Kit montaggio</Badge>}
                        </div>

                        {/* Actions */}
                        <div className="flex gap-2">
                          <Button
                            variant="outline"
                            size="sm"
                            onClick={() => editDoor(door)}
                          >
                            <Edit2 className="w-4 h-4 mr-2" />
                            Modifica
                          </Button>
                          <Button
                            variant="outline"
                            size="sm"
                            onClick={() => removeDoor(door.id)}
                            className="text-red-600 hover:text-red-700"
                          >
                            <Trash2 className="w-4 h-4 mr-2" />
                            Rimuovi
                          </Button>
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        )}
      </div>
    </div>
  );
}

// Door Visualizer Component
interface DoorVisualizerProps {
  width: number;
  height: number;
  openingDirection: 'left' | 'right';
  openingType: 'push' | 'pull';
  model: string;
  onWidthChange: (width: number) => void;
  onHeightChange: (height: number) => void;
  isValidWidth: boolean;
  isValidHeight: boolean;
}

function DoorVisualizer({
  width,
  height,
  openingDirection,
  openingType,
  model,
  onWidthChange,
  onHeightChange,
  isValidWidth,
  isValidHeight
}: DoorVisualizerProps) {
  // Scala per visualizzazione (il disegno è proporzionato ma in scala ridotta)
  const scale = 0.15;
  const svgWidth = width * scale;
  const svgHeight = height * scale;
  const frameThickness = 40 * scale;

  return (
    <div className="space-y-6">
      {/* Width Input - Top */}
      <div className="flex flex-col items-center">
        <Label className="text-sm font-medium mb-2">Larghezza porta (mm)</Label>
        <div className="flex items-center gap-3">
          <Input
            type="number"
            value={width}
            onChange={(e) => onWidthChange(parseInt(e.target.value) || 0)}
            className={`w-32 text-center text-lg font-semibold ${
              !isValidWidth ? 'border-red-500 bg-red-50' : ''
            }`}
            step="50"
          />
          {!isValidWidth && (
            <span className="text-red-600 text-sm font-medium">Fuori range!</span>
          )}
        </div>
      </div>

      {/* Main Visual Area */}
      <div className="flex items-center justify-center gap-8">
        {/* Height Input - Left */}
        <div className="flex flex-col items-center">
          <Label className="text-sm font-medium mb-2 writing-mode-vertical-rl rotate-180">
            Altezza (mm)
          </Label>
          <Input
            type="number"
            value={height}
            onChange={(e) => onHeightChange(parseInt(e.target.value) || 0)}
            className={`w-32 text-center text-lg font-semibold ${
              !isValidHeight ? 'border-red-500 bg-red-50' : ''
            }`}
            step="50"
          />
          {!isValidHeight && (
            <span className="text-red-600 text-sm font-medium mt-2">Fuori range!</span>
          )}
        </div>

        {/* SVG Door Drawing */}
        <div className="bg-gray-100 rounded-lg p-8 border-2 border-gray-300">
          <svg
            width={svgWidth + 100}
            height={svgHeight + 100}
            viewBox={`0 0 ${svgWidth + 100} ${svgHeight + 100}`}
            className="mx-auto"
          >
            {/* Dimension lines */}
            {/* Horizontal dimension line (width) */}
            <g>
              <line
                x1="20"
                y1="20"
                x2={svgWidth + 80}
                y2="20"
                stroke="#666"
                strokeWidth="1"
                markerStart="url(#arrowStart)"
                markerEnd="url(#arrowEnd)"
              />
              <text
                x={(svgWidth + 100) / 2}
                y="15"
                textAnchor="middle"
                fontSize="12"
                fontWeight="bold"
                fill="#333"
              >
                {width} mm
              </text>
            </g>

            {/* Vertical dimension line (height) */}
            <g>
              <line
                x1={svgWidth + 90}
                y1="40"
                x2={svgWidth + 90}
                y2={svgHeight + 60}
                stroke="#666"
                strokeWidth="1"
                markerStart="url(#arrowStart)"
                markerEnd="url(#arrowEnd)"
              />
              <text
                x={svgWidth + 95}
                y={(svgHeight + 100) / 2}
                textAnchor="start"
                fontSize="12"
                fontWeight="bold"
                fill="#333"
                transform={`rotate(90, ${svgWidth + 95}, ${(svgHeight + 100) / 2})`}
              >
                {height} mm
              </text>
            </g>

            {/* Door frame */}
            <rect
              x="50"
              y="50"
              width={svgWidth}
              height={svgHeight}
              fill="white"
              stroke="#333"
              strokeWidth="2"
            />

            {/* Frame structure */}
            <rect
              x="50"
              y="50"
              width={frameThickness}
              height={svgHeight}
              fill="#999"
              stroke="#666"
              strokeWidth="1"
            />
            <rect
              x={50 + svgWidth - frameThickness}
              y="50"
              width={frameThickness}
              height={svgHeight}
              fill="#999"
              stroke="#666"
              strokeWidth="1"
            />
            <rect
              x="50"
              y="50"
              width={svgWidth}
              height={frameThickness}
              fill="#999"
              stroke="#666"
              strokeWidth="1"
            />

            {/* Door panel */}
            <rect
              x={openingDirection === 'right' ? 50 + frameThickness : 50 + frameThickness}
              y={50 + frameThickness}
              width={svgWidth - frameThickness * 2}
              height={svgHeight - frameThickness * 2}
              fill="#e8e8e8"
              stroke="#555"
              strokeWidth="2"
            />

            {/* Handle/Hinges indicator */}
            {openingDirection === 'right' ? (
              <>
                {/* Hinges on left */}
                <circle cx={50 + frameThickness + 10} cy={50 + svgHeight * 0.25} r="4" fill="#444" />
                <circle cx={50 + frameThickness + 10} cy={50 + svgHeight * 0.75} r="4" fill="#444" />
                {/* Handle on right */}
                <rect
                  x={50 + svgWidth - frameThickness - 20}
                  y={50 + svgHeight / 2 - 15}
                  width="8"
                  height="30"
                  rx="4"
                  fill="#222"
                />
              </>
            ) : (
              <>
                {/* Hinges on right */}
                <circle cx={50 + svgWidth - frameThickness - 10} cy={50 + svgHeight * 0.25} r="4" fill="#444" />
                <circle cx={50 + svgWidth - frameThickness - 10} cy={50 + svgHeight * 0.75} r="4" fill="#444" />
                {/* Handle on left */}
                <rect
                  x={50 + frameThickness + 12}
                  y={50 + svgHeight / 2 - 15}
                  width="8"
                  height="30"
                  rx="4"
                  fill="#222"
                />
              </>
            )}

            {/* Opening direction arrow */}
            <g>
              {openingType === 'push' ? (
                <path
                  d={openingDirection === 'right'
                    ? `M ${50 + svgWidth / 2 - 20} ${50 + svgHeight / 2} L ${50 + svgWidth / 2 + 20} ${50 + svgHeight / 2} L ${50 + svgWidth / 2 + 10} ${50 + svgHeight / 2 - 10} M ${50 + svgWidth / 2 + 20} ${50 + svgHeight / 2} L ${50 + svgWidth / 2 + 10} ${50 + svgHeight / 2 + 10}`
                    : `M ${50 + svgWidth / 2 + 20} ${50 + svgHeight / 2} L ${50 + svgWidth / 2 - 20} ${50 + svgHeight / 2} L ${50 + svgWidth / 2 - 10} ${50 + svgHeight / 2 - 10} M ${50 + svgWidth / 2 - 20} ${50 + svgHeight / 2} L ${50 + svgWidth / 2 - 10} ${50 + svgHeight / 2 + 10}`
                  }
                  stroke="#0066ff"
                  strokeWidth="3"
                  fill="none"
                  strokeLinecap="round"
                />
              ) : (
                <path
                  d={openingDirection === 'right'
                    ? `M ${50 + svgWidth / 2 + 20} ${50 + svgHeight / 2} L ${50 + svgWidth / 2 - 20} ${50 + svgHeight / 2} L ${50 + svgWidth / 2 - 10} ${50 + svgHeight / 2 - 10} M ${50 + svgWidth / 2 - 20} ${50 + svgHeight / 2} L ${50 + svgWidth / 2 - 10} ${50 + svgHeight / 2 + 10}`
                    : `M ${50 + svgWidth / 2 - 20} ${50 + svgHeight / 2} L ${50 + svgWidth / 2 + 20} ${50 + svgHeight / 2} L ${50 + svgWidth / 2 + 10} ${50 + svgHeight / 2 - 10} M ${50 + svgWidth / 2 + 20} ${50 + svgHeight / 2} L ${50 + svgWidth / 2 + 10} ${50 + svgHeight / 2 + 10}`
                  }
                  stroke="#0066ff"
                  strokeWidth="3"
                  fill="none"
                  strokeLinecap="round"
                />
              )}
            </g>

            {/* Arrow markers definition */}
            <defs>
              <marker
                id="arrowStart"
                markerWidth="10"
                markerHeight="10"
                refX="5"
                refY="5"
                orient="auto"
              >
                <polygon points="5,0 10,5 5,10" fill="#666" />
              </marker>
              <marker
                id="arrowEnd"
                markerWidth="10"
                markerHeight="10"
                refX="5"
                refY="5"
                orient="auto"
              >
                <polygon points="0,5 5,0 5,10" fill="#666" />
              </marker>
            </defs>
          </svg>

          {/* Legend */}
          <div className="mt-4 text-center text-sm text-gray-600 space-y-1">
            <div className="flex items-center justify-center gap-2">
              <div className="w-3 h-3 bg-gray-400 rounded"></div>
              <span>Telaio</span>
              <div className="w-3 h-3 bg-gray-300 border border-gray-500 rounded ml-3"></div>
              <span>Anta</span>
              <div className="w-3 h-3 bg-gray-800 rounded ml-3"></div>
              <span>Cerniere</span>
            </div>
            <div className="text-blue-600 font-medium">
              {openingDirection === 'right' ? '→' : '←'} Apertura {openingDirection === 'right' ? 'destra' : 'sinistra'} • {openingType === 'push' ? 'Spinge' : 'Tira'}
            </div>
          </div>
        </div>
      </div>

      {/* Info box */}
      <div className="bg-blue-50 border border-blue-200 rounded-lg p-4 text-sm">
        <div className="flex items-start gap-2">
          <div className="text-blue-600 mt-0.5">ℹ️</div>
          <div className="text-blue-900">
            <strong>Suggerimento:</strong> Modifica le dimensioni usando gli input sopra e a lato. 
            Il disegno si aggiorna automaticamente per mostrarti la configurazione in scala.
          </div>
        </div>
      </div>
    </div>
  );
}
