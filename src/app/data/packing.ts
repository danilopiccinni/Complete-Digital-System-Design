// Dati per gestione packing e preparazione kit

export interface PackingTask {
  id: string;
  packingNumber: string;
  orderNumber: string;
  productionNumber?: string;
  customer: {
    name: string;
    company: string;
  };
  status: 'to-pack' | 'in-progress' | 'completed' | 'shipped';
  priority: 'low' | 'normal' | 'high' | 'urgent';
  assignedTo?: string;
  dueDate: string;
  items: PackingItem[];
  createdAt: string;
  startedAt?: string;
  completedAt?: string;
  shippedAt?: string;
  notes?: string;
}

export interface PackingItem {
  productCode: string;
  productName: string;
  quantity: number;
  bars: BarItem[];
  kit?: KitItem;
  status: 'pending' | 'in-progress' | 'completed';
}

export interface BarItem {
  code: string;
  name: string;
  length: number;
  quantity: number;
  lotNumber: string;
  picked: boolean;
  location: {
    warehouse: string;
    aisle: string;
    shelf: string;
    box: string;
  };
}

export interface KitItem {
  code: string;
  name: string;
  components: KitComponent[];
  allPicked: boolean;
  qrCode?: string;
  label?: string;
}

export interface KitComponent {
  code: string;
  name: string;
  quantity: number;
  picked: boolean;
  location: {
    warehouse: string;
    aisle: string;
    shelf: string;
    box: string;
  };
}

export const packingTasks: PackingTask[] = [
  {
    id: 'pack001',
    packingNumber: 'PACK-2026-012',
    orderNumber: 'AGS-2026-0045',
    productionNumber: 'PROD-2026-001',
    customer: {
      name: 'Mario Rossi',
      company: 'Rossi Costruzioni srl'
    },
    status: 'to-pack',
    priority: 'urgent',
    dueDate: '2026-01-13',
    createdAt: '2026-01-11 14:30',
    items: [
      {
        productCode: 'FL-TCT-2200',
        productName: 'FrameLESS TCT (Tirare) 2200mm',
        quantity: 8,
        status: 'pending',
        bars: [
          {
            code: 'AL-TCT-2200-NAT',
            name: 'Barra FrameLESS TCT 2200mm',
            length: 2200,
            quantity: 32,
            lotNumber: 'LOT-2026-001',
            picked: false,
            location: {
              warehouse: 'A',
              aisle: '01',
              shelf: 'B',
              box: '03'
            }
          }
        ],
        kit: {
          code: 'KIT-TCT-STD',
          name: 'Kit minuteria FrameLESS TCT Standard',
          allPicked: false,
          components: [
            {
              code: 'VIT-M6-30',
              name: 'Vite autofilettante M6x30',
              quantity: 120,
              picked: false,
              location: {
                warehouse: 'B',
                aisle: '01',
                shelf: 'A',
                box: '12'
              }
            },
            {
              code: 'STA-FIX-01',
              name: 'Staffa di fissaggio standard',
              quantity: 64,
              picked: false,
              location: {
                warehouse: 'B',
                aisle: '01',
                shelf: 'B',
                box: '05'
              }
            },
            {
              code: 'CAR-CER-STD',
              name: 'Carrello per cerniere standard',
              quantity: 32,
              picked: false,
              location: {
                warehouse: 'B',
                aisle: '02',
                shelf: 'A',
                box: '03'
              }
            },
            {
              code: 'GUA-TPE-01',
              name: 'Guarnizione TPE nera',
              quantity: 96,
              picked: false,
              location: {
                warehouse: 'B',
                aisle: '03',
                shelf: 'C',
                box: '01'
              }
            },
            {
              code: 'TAP-ESP-01',
              name: 'Tappo espansione',
              quantity: 64,
              picked: false,
              location: {
                warehouse: 'B',
                aisle: '01',
                shelf: 'C',
                box: '08'
              }
            }
          ]
        }
      },
      {
        productCode: 'BL-LIGHT60-2000',
        productName: 'Battiscopa LIGHT 60 2000mm',
        quantity: 25,
        status: 'pending',
        bars: [
          {
            code: 'AL-LIGHT60-2000-NAT',
            name: 'Barra Battiscopa LIGHT 60 2000mm',
            length: 2000,
            quantity: 25,
            lotNumber: 'LOT-2026-003',
            picked: false,
            location: {
              warehouse: 'A',
              aisle: '02',
              shelf: 'C',
              box: '01'
            }
          }
        ]
      }
    ],
    notes: 'Cliente urgente - richiede spedizione express'
  },
  {
    id: 'pack002',
    packingNumber: 'PACK-2026-013',
    orderNumber: 'AGS-2026-0046',
    productionNumber: 'PROD-2026-003',
    customer: {
      name: 'Laura Bianchi',
      company: 'Studio Architettura Bianchi'
    },
    status: 'in-progress',
    priority: 'high',
    dueDate: '2026-01-15',
    assignedTo: 'Sara Neri',
    createdAt: '2026-01-10 09:15',
    startedAt: '2026-01-11 08:30',
    items: [
      {
        productCode: 'FL-PIVOT-2750',
        productName: 'FrameLESS PIVOT 2750mm',
        quantity: 3,
        status: 'in-progress',
        bars: [
          {
            code: 'AL-PIVOT-2750-NAT',
            name: 'Barra FrameLESS PIVOT 2750mm',
            length: 2750,
            quantity: 12,
            lotNumber: 'LOT-2025-148',
            picked: true,
            location: {
              warehouse: 'A',
              aisle: '01',
              shelf: 'A',
              box: '02'
            }
          }
        ],
        kit: {
          code: 'KIT-PIVOT-PRO',
          name: 'Kit minuteria PIVOT Professional',
          allPicked: false,
          qrCode: 'QR-PIVOT-PRO-001',
          components: [
            {
              code: 'VIT-M6-30',
              name: 'Vite autofilettante M6x30',
              quantity: 48,
              picked: true,
              location: {
                warehouse: 'B',
                aisle: '01',
                shelf: 'A',
                box: '12'
              }
            },
            {
              code: 'CAR-CER-STD',
              name: 'Carrello per cerniere standard',
              quantity: 12,
              picked: true,
              location: {
                warehouse: 'B',
                aisle: '02',
                shelf: 'A',
                box: '03'
              }
            },
            {
              code: 'GUA-TPE-01',
              name: 'Guarnizione TPE nera',
              quantity: 36,
              picked: false,
              location: {
                warehouse: 'B',
                aisle: '03',
                shelf: 'C',
                box: '01'
              }
            },
            {
              code: 'STA-FIX-01',
              name: 'Staffa di fissaggio standard',
              quantity: 24,
              picked: false,
              location: {
                warehouse: 'B',
                aisle: '01',
                shelf: 'B',
                box: '05'
              }
            }
          ]
        }
      },
      {
        productCode: 'FO-S15-2000',
        productName: 'Fuga Ombra S15 2000mm',
        quantity: 40,
        status: 'pending',
        bars: [
          {
            code: 'AL-FO-S15-2000-NAT',
            name: 'Barra Fuga Ombra S15 2000mm',
            length: 2000,
            quantity: 40,
            lotNumber: 'LOT-2026-007',
            picked: false,
            location: {
              warehouse: 'A',
              aisle: '03',
              shelf: 'A',
              box: '02'
            }
          }
        ]
      }
    ],
    notes: 'Progetto villa privata - verificare qualità barre'
  },
  {
    id: 'pack003',
    packingNumber: 'PACK-2026-011',
    orderNumber: 'AGS-2026-0043',
    productionNumber: 'PROD-2026-002',
    customer: {
      name: 'Giuseppe Verdi',
      company: 'Edil Verdi spa'
    },
    status: 'completed',
    priority: 'normal',
    dueDate: '2026-01-09',
    assignedTo: 'Marco Bianchi',
    createdAt: '2026-01-08 10:00',
    startedAt: '2026-01-08 14:30',
    completedAt: '2026-01-09 11:45',
    items: [
      {
        productCode: 'TM-TP-2200',
        productName: 'Telaio TP Minimal 2200mm',
        quantity: 15,
        status: 'completed',
        bars: [
          {
            code: 'AL-TP-2200-NAT',
            name: 'Barra Telaio TP 2200mm',
            length: 2200,
            quantity: 60,
            lotNumber: 'LOT-2025-146',
            picked: true,
            location: {
              warehouse: 'A',
              aisle: '01',
              shelf: 'C',
              box: '01'
            }
          }
        ],
        kit: {
          code: 'KIT-TCT-STD',
          name: 'Kit minuteria FrameLESS TCT Standard',
          allPicked: true,
          qrCode: 'QR-TCT-STD-015',
          label: 'PRINTED',
          components: [
            {
              code: 'VIT-M6-30',
              name: 'Vite autofilettante M6x30',
              quantity: 240,
              picked: true,
              location: {
                warehouse: 'B',
                aisle: '01',
                shelf: 'A',
                box: '12'
              }
            },
            {
              code: 'STA-FIX-01',
              name: 'Staffa di fissaggio standard',
              quantity: 120,
              picked: true,
              location: {
                warehouse: 'B',
                aisle: '01',
                shelf: 'B',
                box: '05'
              }
            },
            {
              code: 'CAR-CER-STD',
              name: 'Carrello per cerniere standard',
              quantity: 60,
              picked: true,
              location: {
                warehouse: 'B',
                aisle: '02',
                shelf: 'A',
                box: '03'
              }
            }
          ]
        }
      }
    ],
    notes: 'Completato e pronto per spedizione'
  },
  {
    id: 'pack004',
    packingNumber: 'PACK-2026-014',
    orderNumber: 'AGS-2026-0048',
    customer: {
      name: 'Marco Neri',
      company: 'Neri & Associati'
    },
    status: 'to-pack',
    priority: 'normal',
    dueDate: '2026-01-14',
    createdAt: '2026-01-11 16:20',
    items: [
      {
        productCode: 'TS-REVI20-2200',
        productName: 'REVI20 Nicchia Filo Muro 2200mm',
        quantity: 12,
        status: 'pending',
        bars: [
          {
            code: 'AL-REVI20-2200-NAT',
            name: 'Barra REVI20 2200mm',
            length: 2200,
            quantity: 48,
            lotNumber: 'LOT-2026-006',
            picked: false,
            location: {
              warehouse: 'A',
              aisle: '01',
              shelf: 'D',
              box: '01'
            }
          }
        ]
      },
      {
        productCode: 'FO-S10-2000',
        productName: 'Fuga Ombra S10 2000mm',
        quantity: 60,
        status: 'pending',
        bars: [
          {
            code: 'AL-FO-S10-2000-NAT',
            name: 'Barra Fuga Ombra S10 2000mm',
            length: 2000,
            quantity: 60,
            lotNumber: 'LOT-2026-008',
            picked: false,
            location: {
              warehouse: 'A',
              aisle: '03',
              shelf: 'A',
              box: '01'
            }
          }
        ]
      }
    ]
  }
];

export const packingStats = {
  total: packingTasks.length,
  toPack: packingTasks.filter(p => p.status === 'to-pack').length,
  inProgress: packingTasks.filter(p => p.status === 'in-progress').length,
  completed: packingTasks.filter(p => p.status === 'completed').length,
  shipped: packingTasks.filter(p => p.status === 'shipped').length,
  urgent: packingTasks.filter(p => p.priority === 'urgent').length,
  high: packingTasks.filter(p => p.priority === 'high').length
};
