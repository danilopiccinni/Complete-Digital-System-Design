// Dati per gestione produzione e distinta base

export interface BOMItem {
  itemCode: string;
  itemName: string;
  itemType: 'bar' | 'hardware' | 'kit';
  quantity: number;
  unit: 'pz' | 'm' | 'kg';
  available: number;
  reserved: number;
  missing: number;
}

export interface ProductionOrder {
  id: string;
  productionNumber: string;
  orderReference: string;
  productCode: string;
  productName: string;
  quantity: number;
  status: 'pending' | 'materials-check' | 'in-production' | 'quality-check' | 'completed';
  priority: 'low' | 'normal' | 'high' | 'urgent';
  startDate?: string;
  completionDate?: string;
  estimatedDuration: number; // in ore
  assignedTo?: string;
  bom: BOMItem[];
  customizations?: {
    width?: number;
    height?: number;
    doorThickness?: number;
    angle45?: boolean;
    hingeMilling?: boolean;
    lockMilling?: boolean;
    color?: string;
    finish?: string;
  };
  notes?: string;
  workSteps: {
    step: string;
    status: 'pending' | 'in-progress' | 'completed';
    duration?: number;
    completedBy?: string;
    completedAt?: string;
  }[];
}

export const productionOrders: ProductionOrder[] = [
  {
    id: 'prod001',
    productionNumber: 'PROD-2026-003',
    orderReference: 'AGS-2026-0046',
    productCode: 'FL-PIVOT-2750',
    productName: 'FrameLESS PIVOT 2750mm',
    quantity: 3,
    status: 'materials-check',
    priority: 'high',
    estimatedDuration: 6,
    assignedTo: 'Luca Verdi',
    bom: [
      {
        itemCode: 'AL-PIVOT-2750-NAT',
        itemName: 'Barra FrameLESS PIVOT 2750mm',
        itemType: 'bar',
        quantity: 12,
        unit: 'pz',
        available: 45,
        reserved: 15,
        missing: 0
      },
      {
        itemCode: 'KIT-PIVOT-PRO',
        itemName: 'Kit minuteria PIVOT Professional',
        itemType: 'kit',
        quantity: 3,
        unit: 'pz',
        available: 23,
        reserved: 3,
        missing: 0
      },
      {
        itemCode: 'CAR-CER-STD',
        itemName: 'Carrello per cerniere standard',
        itemType: 'hardware',
        quantity: 12,
        unit: 'pz',
        available: 456,
        reserved: 12,
        missing: 0
      },
      {
        itemCode: 'GUA-TPE-01',
        itemName: 'Guarnizione TPE nera',
        itemType: 'hardware',
        quantity: 36,
        unit: 'm',
        available: 1240,
        reserved: 36,
        missing: 0
      }
    ],
    customizations: {
      width: 1200,
      height: 2700,
      doorThickness: 50,
      hingeMilling: true,
      lockMilling: true
    },
    notes: 'Cliente richiede consegna entro 15 giorni - Alta priorità',
    workSteps: [
      {
        step: 'Verifica materiali',
        status: 'in-progress',
        duration: 0.5
      },
      {
        step: 'Taglio barre a misura',
        status: 'pending'
      },
      {
        step: 'Fresature cerniere',
        status: 'pending'
      },
      {
        step: 'Fresature serratura',
        status: 'pending'
      },
      {
        step: 'Assemblaggio',
        status: 'pending'
      },
      {
        step: 'Controllo qualità',
        status: 'pending'
      }
    ]
  },
  {
    id: 'prod002',
    productionNumber: 'PROD-2026-004',
    orderReference: 'AGS-2026-0047',
    productCode: 'TC-TL-2200',
    productName: 'Telaio TL con Coprifilo 2200mm',
    quantity: 6,
    status: 'pending',
    priority: 'normal',
    estimatedDuration: 8,
    bom: [
      {
        itemCode: 'AL-TL-2200-NAT',
        itemName: 'Barra Telaio TL 2200mm',
        itemType: 'bar',
        quantity: 24,
        unit: 'pz',
        available: 78,
        reserved: 0,
        missing: 0
      },
      {
        itemCode: 'KIT-TCT-STD',
        itemName: 'Kit minuteria FrameLESS TCT Standard',
        itemType: 'kit',
        quantity: 6,
        unit: 'pz',
        available: 45,
        reserved: 0,
        missing: 0
      },
      {
        itemCode: 'STA-FIX-01',
        itemName: 'Staffa di fissaggio standard',
        itemType: 'hardware',
        quantity: 48,
        unit: 'pz',
        available: 890,
        reserved: 0,
        missing: 0
      }
    ],
    customizations: {
      hingeMilling: true,
      lockMilling: true,
      angle45: true
    },
    workSteps: [
      {
        step: 'Verifica materiali',
        status: 'pending'
      },
      {
        step: 'Taglio barre a misura',
        status: 'pending'
      },
      {
        step: 'Taglio angoli 45°',
        status: 'pending'
      },
      {
        step: 'Fresature cerniere',
        status: 'pending'
      },
      {
        step: 'Fresature serratura',
        status: 'pending'
      },
      {
        step: 'Assemblaggio',
        status: 'pending'
      },
      {
        step: 'Controllo qualità',
        status: 'pending'
      }
    ]
  },
  {
    id: 'prod003',
    productionNumber: 'PROD-2026-002',
    orderReference: 'AGS-2026-0043',
    productCode: 'TM-TP-2200',
    productName: 'Telaio TP Minimal 2200mm',
    quantity: 15,
    status: 'completed',
    priority: 'normal',
    startDate: '2026-01-06',
    completionDate: '2026-01-08',
    estimatedDuration: 12,
    assignedTo: 'Luca Verdi',
    bom: [
      {
        itemCode: 'AL-TP-2200-NAT',
        itemName: 'Barra Telaio TP 2200mm',
        itemType: 'bar',
        quantity: 60,
        unit: 'pz',
        available: 120,
        reserved: 60,
        missing: 0
      },
      {
        itemCode: 'KIT-TCT-STD',
        itemName: 'Kit minuteria FrameLESS TCT Standard',
        itemType: 'kit',
        quantity: 15,
        unit: 'pz',
        available: 45,
        reserved: 15,
        missing: 0
      },
      {
        itemCode: 'VIT-M6-30',
        itemName: 'Vite autofilettante M6x30',
        itemType: 'hardware',
        quantity: 240,
        unit: 'pz',
        available: 5600,
        reserved: 240,
        missing: 0
      }
    ],
    customizations: {
      hingeMilling: true,
      lockMilling: true
    },
    workSteps: [
      {
        step: 'Verifica materiali',
        status: 'completed',
        duration: 0.5,
        completedBy: 'Marco Rossi',
        completedAt: '2026-01-06 08:30'
      },
      {
        step: 'Taglio barre a misura',
        status: 'completed',
        duration: 3,
        completedBy: 'Luca Verdi',
        completedAt: '2026-01-06 12:00'
      },
      {
        step: 'Fresature cerniere',
        status: 'completed',
        duration: 4,
        completedBy: 'Luca Verdi',
        completedAt: '2026-01-07 10:00'
      },
      {
        step: 'Fresature serratura',
        status: 'completed',
        duration: 3,
        completedBy: 'Luca Verdi',
        completedAt: '2026-01-07 14:30'
      },
      {
        step: 'Assemblaggio',
        status: 'completed',
        duration: 4,
        completedBy: 'Luca Verdi',
        completedAt: '2026-01-08 11:00'
      },
      {
        step: 'Controllo qualità',
        status: 'completed',
        duration: 1,
        completedBy: 'Anna Bianchi',
        completedAt: '2026-01-08 12:30'
      }
    ]
  },
  {
    id: 'prod004',
    productionNumber: 'PROD-2026-005',
    orderReference: 'AGS-2026-0048',
    productCode: 'TS-REVI20-2200',
    productName: 'REVI20 Nicchia Filo Muro 2200mm',
    quantity: 12,
    status: 'in-production',
    priority: 'normal',
    startDate: '2026-01-10',
    estimatedDuration: 6,
    assignedTo: 'Paolo Neri',
    bom: [
      {
        itemCode: 'AL-REVI20-2200-NAT',
        itemName: 'Barra REVI20 2200mm',
        itemType: 'bar',
        quantity: 48,
        unit: 'pz',
        available: 95,
        reserved: 48,
        missing: 0
      },
      {
        itemCode: 'VIT-M5-25',
        itemName: 'Vite testa svasata M5x25',
        itemType: 'hardware',
        quantity: 96,
        unit: 'pz',
        available: 4200,
        reserved: 96,
        missing: 0
      },
      {
        itemCode: 'TAP-ESP-01',
        itemName: 'Tappo espansione',
        itemType: 'hardware',
        quantity: 48,
        unit: 'pz',
        available: 2340,
        reserved: 48,
        missing: 0
      }
    ],
    workSteps: [
      {
        step: 'Verifica materiali',
        status: 'completed',
        duration: 0.5,
        completedBy: 'Marco Rossi',
        completedAt: '2026-01-10 08:15'
      },
      {
        step: 'Taglio barre a misura',
        status: 'completed',
        duration: 2,
        completedBy: 'Paolo Neri',
        completedAt: '2026-01-10 11:00'
      },
      {
        step: 'Assemblaggio',
        status: 'in-progress',
        duration: 3
      },
      {
        step: 'Controllo qualità',
        status: 'pending'
      }
    ]
  }
];

export const productionStats = {
  total: productionOrders.length,
  pending: productionOrders.filter(p => p.status === 'pending').length,
  materialsCheck: productionOrders.filter(p => p.status === 'materials-check').length,
  inProduction: productionOrders.filter(p => p.status === 'in-production').length,
  qualityCheck: productionOrders.filter(p => p.status === 'quality-check').length,
  completed: productionOrders.filter(p => p.status === 'completed').length
};
