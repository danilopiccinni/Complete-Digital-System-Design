// Dati estesi per magazzino avanzato AGS-Systems

export type ArticleType = 'bar' | 'hardware' | 'kit' | 'finished';
export type ArticleStatus = 'available' | 'reserved' | 'processing' | 'packing' | 'out-of-stock';

export interface Location {
  warehouse: string;
  aisle: string;
  shelf: string;
  box: string;
}

export interface Lot {
  lotNumber: string;
  supplier: string;
  entryDate: string;
  quantity: number;
  expiryDate?: string;
}

export interface InventoryItem {
  id: string;
  code: string;
  name: string;
  type: ArticleType;
  category: string;
  status: ArticleStatus;
  quantity: number;
  reservedQuantity: number;
  minStock: number;
  location: Location;
  lots: Lot[];
  specifications?: {
    length?: number;
    color?: string;
    finish?: string;
    material?: string;
    diameter?: string;
    thread?: string;
  };
  unitPrice: number;
  supplier: string;
  lastMovement?: string;
}

export interface StockMovement {
  id: string;
  date: string;
  type: 'in' | 'out' | 'transfer' | 'adjustment';
  itemCode: string;
  itemName: string;
  quantity: number;
  lotNumber?: string;
  fromLocation?: Location;
  toLocation?: Location;
  reference?: string; // Order number, production ID, etc.
  operator: string;
  notes?: string;
}

// BARRE IN ALLUMINIO
export const aluminiumBars: InventoryItem[] = [
  {
    id: 'bar001',
    code: 'AL-TCT-2200-NAT',
    name: 'Barra FrameLESS TCT 2200mm',
    type: 'bar',
    category: 'Telai porte',
    status: 'available',
    quantity: 145,
    reservedQuantity: 12,
    minStock: 30,
    location: {
      warehouse: 'A',
      aisle: '01',
      shelf: 'B',
      box: '03'
    },
    lots: [
      {
        lotNumber: 'LOT-2026-001',
        supplier: 'Profilati Nord srl',
        entryDate: '2026-01-05',
        quantity: 100
      },
      {
        lotNumber: 'LOT-2025-145',
        supplier: 'Profilati Nord srl',
        entryDate: '2025-12-20',
        quantity: 45
      }
    ],
    specifications: {
      length: 2200,
      color: 'Naturale',
      finish: 'Anodizzato',
      material: 'Alluminio estruso 6060'
    },
    unitPrice: 28.50,
    supplier: 'Profilati Nord srl',
    lastMovement: '2026-01-10'
  },
  {
    id: 'bar002',
    code: 'AL-TCT-2750-NAT',
    name: 'Barra FrameLESS TCT 2750mm',
    type: 'bar',
    category: 'Telai porte',
    status: 'available',
    quantity: 98,
    reservedQuantity: 8,
    minStock: 25,
    location: {
      warehouse: 'A',
      aisle: '01',
      shelf: 'B',
      box: '04'
    },
    lots: [
      {
        lotNumber: 'LOT-2026-002',
        supplier: 'Profilati Nord srl',
        entryDate: '2026-01-05',
        quantity: 98
      }
    ],
    specifications: {
      length: 2750,
      color: 'Naturale',
      finish: 'Anodizzato',
      material: 'Alluminio estruso 6060'
    },
    unitPrice: 32.80,
    supplier: 'Profilati Nord srl',
    lastMovement: '2026-01-09'
  },
  {
    id: 'bar003',
    code: 'AL-LIGHT60-2000-NAT',
    name: 'Barra Battiscopa LIGHT 60 2000mm',
    type: 'bar',
    category: 'Battiscopa',
    status: 'available',
    quantity: 234,
    reservedQuantity: 25,
    minStock: 50,
    location: {
      warehouse: 'A',
      aisle: '02',
      shelf: 'C',
      box: '01'
    },
    lots: [
      {
        lotNumber: 'LOT-2026-003',
        supplier: 'Profilati Nord srl',
        entryDate: '2026-01-08',
        quantity: 200
      },
      {
        lotNumber: 'LOT-2025-142',
        supplier: 'Profilati Nord srl',
        entryDate: '2025-12-18',
        quantity: 34
      }
    ],
    specifications: {
      length: 2000,
      color: 'Naturale',
      finish: 'Anodizzato',
      material: 'Alluminio estruso 6060'
    },
    unitPrice: 12.40,
    supplier: 'Profilati Nord srl',
    lastMovement: '2026-01-11'
  },
  {
    id: 'bar004',
    code: 'AL-PIVOT-2750-NAT',
    name: 'Barra FrameLESS PIVOT 2750mm',
    type: 'bar',
    category: 'Telai porte',
    status: 'reserved',
    quantity: 45,
    reservedQuantity: 15,
    minStock: 20,
    location: {
      warehouse: 'A',
      aisle: '01',
      shelf: 'A',
      box: '02'
    },
    lots: [
      {
        lotNumber: 'LOT-2025-148',
        supplier: 'Profilati Nord srl',
        entryDate: '2025-12-28',
        quantity: 45
      }
    ],
    specifications: {
      length: 2750,
      color: 'Naturale',
      finish: 'Anodizzato',
      material: 'Alluminio estruso 6060'
    },
    unitPrice: 45.20,
    supplier: 'Profilati Nord srl',
    lastMovement: '2026-01-10'
  },
  {
    id: 'bar005',
    code: 'AL-Z10-2300-NAT',
    name: 'Barra Battiscopa Z10 2300mm',
    type: 'bar',
    category: 'Battiscopa',
    status: 'available',
    quantity: 412,
    reservedQuantity: 50,
    minStock: 100,
    location: {
      warehouse: 'A',
      aisle: '02',
      shelf: 'D',
      box: '02'
    },
    lots: [
      {
        lotNumber: 'LOT-2026-005',
        supplier: 'Profilati Nord srl',
        entryDate: '2026-01-07',
        quantity: 300
      },
      {
        lotNumber: 'LOT-2025-140',
        supplier: 'Profilati Nord srl',
        entryDate: '2025-12-15',
        quantity: 112
      }
    ],
    specifications: {
      length: 2300,
      color: 'Naturale',
      finish: 'Anodizzato',
      material: 'Alluminio estruso 6060'
    },
    unitPrice: 8.90,
    supplier: 'Profilati Nord srl',
    lastMovement: '2026-01-11'
  }
];

// MINUTERIA
export const hardwareItems: InventoryItem[] = [
  {
    id: 'hw001',
    code: 'VIT-M6-30',
    name: 'Vite autofilettante M6x30',
    type: 'hardware',
    category: 'Viti',
    status: 'available',
    quantity: 5600,
    reservedQuantity: 200,
    minStock: 1000,
    location: {
      warehouse: 'B',
      aisle: '01',
      shelf: 'A',
      box: '12'
    },
    lots: [
      {
        lotNumber: 'LOT-HW-2025-089',
        supplier: 'Würth Italia',
        entryDate: '2025-11-20',
        quantity: 5600
      }
    ],
    specifications: {
      diameter: 'M6',
      thread: 'Autofilettante',
      material: 'Acciaio zincato'
    },
    unitPrice: 0.12,
    supplier: 'Würth Italia',
    lastMovement: '2026-01-09'
  },
  {
    id: 'hw002',
    code: 'STA-FIX-01',
    name: 'Staffa di fissaggio standard',
    type: 'hardware',
    category: 'Staffe',
    status: 'available',
    quantity: 890,
    reservedQuantity: 80,
    minStock: 200,
    location: {
      warehouse: 'B',
      aisle: '01',
      shelf: 'B',
      box: '05'
    },
    lots: [
      {
        lotNumber: 'LOT-HW-2025-092',
        supplier: 'Ferramenta Tecnica srl',
        entryDate: '2025-12-05',
        quantity: 890
      }
    ],
    specifications: {
      material: 'Acciaio zincato'
    },
    unitPrice: 0.85,
    supplier: 'Ferramenta Tecnica srl',
    lastMovement: '2026-01-10'
  },
  {
    id: 'hw003',
    code: 'CAR-CER-STD',
    name: 'Carrello per cerniere standard',
    type: 'hardware',
    category: 'Carrelli',
    status: 'available',
    quantity: 456,
    reservedQuantity: 45,
    minStock: 100,
    location: {
      warehouse: 'B',
      aisle: '02',
      shelf: 'A',
      box: '03'
    },
    lots: [
      {
        lotNumber: 'LOT-HW-2026-003',
        supplier: 'Componenti Delta spa',
        entryDate: '2026-01-04',
        quantity: 456
      }
    ],
    specifications: {
      material: 'Acciaio + Nylon'
    },
    unitPrice: 2.35,
    supplier: 'Componenti Delta spa',
    lastMovement: '2026-01-08'
  },
  {
    id: 'hw004',
    code: 'GUA-TPE-01',
    name: 'Guarnizione TPE nera',
    type: 'hardware',
    category: 'Guarnizioni',
    status: 'available',
    quantity: 1240,
    reservedQuantity: 100,
    minStock: 300,
    location: {
      warehouse: 'B',
      aisle: '03',
      shelf: 'C',
      box: '01'
    },
    lots: [
      {
        lotNumber: 'LOT-HW-2025-095',
        supplier: 'Seals & Gaskets srl',
        entryDate: '2025-12-10',
        quantity: 1240
      }
    ],
    specifications: {
      material: 'TPE (Elastomero termoplastico)'
    },
    unitPrice: 1.20,
    supplier: 'Seals & Gaskets srl',
    lastMovement: '2026-01-11'
  },
  {
    id: 'hw005',
    code: 'TAP-ESP-01',
    name: 'Tappo espansione',
    type: 'hardware',
    category: 'Tappi',
    status: 'available',
    quantity: 2340,
    reservedQuantity: 150,
    minStock: 500,
    location: {
      warehouse: 'B',
      aisle: '01',
      shelf: 'C',
      box: '08'
    },
    lots: [
      {
        lotNumber: 'LOT-HW-2025-098',
        supplier: 'Würth Italia',
        entryDate: '2025-12-15',
        quantity: 2340
      }
    ],
    specifications: {
      material: 'Plastica'
    },
    unitPrice: 0.08,
    supplier: 'Würth Italia',
    lastMovement: '2026-01-10'
  },
  {
    id: 'hw006',
    code: 'VIT-M5-25',
    name: 'Vite testa svasata M5x25',
    type: 'hardware',
    category: 'Viti',
    status: 'available',
    quantity: 4200,
    reservedQuantity: 180,
    minStock: 800,
    location: {
      warehouse: 'B',
      aisle: '01',
      shelf: 'A',
      box: '14'
    },
    lots: [
      {
        lotNumber: 'LOT-HW-2025-091',
        supplier: 'Würth Italia',
        entryDate: '2025-11-25',
        quantity: 4200
      }
    ],
    specifications: {
      diameter: 'M5',
      thread: 'Metrica',
      material: 'Acciaio inox'
    },
    unitPrice: 0.09,
    supplier: 'Würth Italia',
    lastMovement: '2026-01-09'
  }
];

// KIT ASSEMBLATI
export const kitItems: InventoryItem[] = [
  {
    id: 'kit001',
    code: 'KIT-TCT-STD',
    name: 'Kit minuteria FrameLESS TCT Standard',
    type: 'kit',
    category: 'Kit assemblati',
    status: 'available',
    quantity: 45,
    reservedQuantity: 8,
    minStock: 15,
    location: {
      warehouse: 'C',
      aisle: '01',
      shelf: 'A',
      box: '01'
    },
    lots: [
      {
        lotNumber: 'KIT-2026-008',
        supplier: 'Assemblaggio interno',
        entryDate: '2026-01-09',
        quantity: 45
      }
    ],
    unitPrice: 12.50,
    supplier: 'Assemblaggio interno',
    lastMovement: '2026-01-09'
  },
  {
    id: 'kit002',
    code: 'KIT-PIVOT-PRO',
    name: 'Kit minuteria PIVOT Professional',
    type: 'kit',
    category: 'Kit assemblati',
    status: 'available',
    quantity: 23,
    reservedQuantity: 3,
    minStock: 10,
    location: {
      warehouse: 'C',
      aisle: '01',
      shelf: 'A',
      box: '02'
    },
    lots: [
      {
        lotNumber: 'KIT-2026-010',
        supplier: 'Assemblaggio interno',
        entryDate: '2026-01-10',
        quantity: 23
      }
    ],
    unitPrice: 18.90,
    supplier: 'Assemblaggio interno',
    lastMovement: '2026-01-10'
  }
];

// PRODOTTI FINITI
export const finishedProducts: InventoryItem[] = [
  {
    id: 'fin001',
    code: 'FIN-TCT-2200-STD',
    name: 'Telaio FrameLESS TCT 2200mm assemblato',
    type: 'finished',
    category: 'Telai completi',
    status: 'available',
    quantity: 12,
    reservedQuantity: 5,
    minStock: 5,
    location: {
      warehouse: 'D',
      aisle: '01',
      shelf: 'A',
      box: '01'
    },
    lots: [
      {
        lotNumber: 'FIN-2026-004',
        supplier: 'Produzione interna',
        entryDate: '2026-01-08',
        quantity: 12
      }
    ],
    unitPrice: 245.00,
    supplier: 'Produzione interna',
    lastMovement: '2026-01-08'
  }
];

// Tutti gli articoli
export const allInventoryItems: InventoryItem[] = [
  ...aluminiumBars,
  ...hardwareItems,
  ...kitItems,
  ...finishedProducts
];

// Movimenti di magazzino
export const stockMovements: StockMovement[] = [
  {
    id: 'mov001',
    date: '2026-01-11',
    type: 'out',
    itemCode: 'AL-TCT-2200-NAT',
    itemName: 'Barra FrameLESS TCT 2200mm',
    quantity: 8,
    lotNumber: 'LOT-2026-001',
    fromLocation: {
      warehouse: 'A',
      aisle: '01',
      shelf: 'B',
      box: '03'
    },
    reference: 'AGS-2026-0045',
    operator: 'Mario Bianchi',
    notes: 'Prelievo per ordine cliente Rossi Costruzioni'
  },
  {
    id: 'mov002',
    date: '2026-01-10',
    type: 'out',
    itemCode: 'AL-LIGHT60-2000-NAT',
    itemName: 'Barra Battiscopa LIGHT 60 2000mm',
    quantity: 25,
    lotNumber: 'LOT-2026-003',
    fromLocation: {
      warehouse: 'A',
      aisle: '02',
      shelf: 'C',
      box: '01'
    },
    reference: 'AGS-2026-0045',
    operator: 'Mario Bianchi',
    notes: 'Prelievo per ordine cliente Rossi Costruzioni'
  },
  {
    id: 'mov003',
    date: '2026-01-10',
    type: 'transfer',
    itemCode: 'AL-PIVOT-2750-NAT',
    itemName: 'Barra FrameLESS PIVOT 2750mm',
    quantity: 15,
    lotNumber: 'LOT-2025-148',
    fromLocation: {
      warehouse: 'A',
      aisle: '01',
      shelf: 'A',
      box: '02'
    },
    toLocation: {
      warehouse: 'D',
      aisle: '01',
      shelf: 'B',
      box: '01'
    },
    reference: 'PROD-2026-003',
    operator: 'Luca Verdi',
    notes: 'Trasferimento a reparto produzione'
  },
  {
    id: 'mov004',
    date: '2026-01-09',
    type: 'out',
    itemCode: 'VIT-M6-30',
    itemName: 'Vite autofilettante M6x30',
    quantity: 120,
    lotNumber: 'LOT-HW-2025-089',
    fromLocation: {
      warehouse: 'B',
      aisle: '01',
      shelf: 'A',
      box: '12'
    },
    reference: 'KIT-2026-008',
    operator: 'Sara Neri',
    notes: 'Assemblaggio kit minuteria'
  },
  {
    id: 'mov005',
    date: '2026-01-09',
    type: 'out',
    itemCode: 'STA-FIX-01',
    itemName: 'Staffa di fissaggio standard',
    quantity: 80,
    lotNumber: 'LOT-HW-2025-092',
    fromLocation: {
      warehouse: 'B',
      aisle: '01',
      shelf: 'B',
      box: '05'
    },
    reference: 'KIT-2026-008',
    operator: 'Sara Neri',
    notes: 'Assemblaggio kit minuteria'
  },
  {
    id: 'mov006',
    date: '2026-01-08',
    type: 'in',
    itemCode: 'AL-LIGHT60-2000-NAT',
    itemName: 'Barra Battiscopa LIGHT 60 2000mm',
    quantity: 200,
    lotNumber: 'LOT-2026-003',
    toLocation: {
      warehouse: 'A',
      aisle: '02',
      shelf: 'C',
      box: '01'
    },
    reference: 'DDT-2026-012',
    operator: 'Marco Rossi',
    notes: 'Carico da fornitore Profilati Nord'
  },
  {
    id: 'mov007',
    date: '2026-01-08',
    type: 'in',
    itemCode: 'FIN-TCT-2200-STD',
    itemName: 'Telaio FrameLESS TCT 2200mm assemblato',
    quantity: 12,
    lotNumber: 'FIN-2026-004',
    toLocation: {
      warehouse: 'D',
      aisle: '01',
      shelf: 'A',
      box: '01'
    },
    reference: 'PROD-2026-002',
    operator: 'Luca Verdi',
    notes: 'Carico da produzione interna'
  },
  {
    id: 'mov008',
    date: '2026-01-07',
    type: 'in',
    itemCode: 'AL-Z10-2300-NAT',
    itemName: 'Barra Battiscopa Z10 2300mm',
    quantity: 300,
    lotNumber: 'LOT-2026-005',
    toLocation: {
      warehouse: 'A',
      aisle: '02',
      shelf: 'D',
      box: '02'
    },
    reference: 'DDT-2026-011',
    operator: 'Marco Rossi',
    notes: 'Carico da fornitore Profilati Nord'
  }
];

// Statistiche magazzino
export const inventoryStats = {
  totalItems: allInventoryItems.length,
  totalValue: allInventoryItems.reduce((sum, item) => sum + (item.quantity * item.unitPrice), 0),
  lowStockItems: allInventoryItems.filter(item => item.quantity <= item.minStock && item.quantity > 0).length,
  outOfStockItems: allInventoryItems.filter(item => item.quantity === 0).length,
  reservedItems: allInventoryItems.filter(item => item.reservedQuantity > 0).length,
  totalReservedValue: allInventoryItems.reduce((sum, item) => sum + (item.reservedQuantity * item.unitPrice), 0)
};
