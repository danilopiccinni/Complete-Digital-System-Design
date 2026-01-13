// Dati mockup realistici per AGS-Systems srl

export interface Product {
  id: string;
  code: string;
  name: string;
  category: 'telai' | 'battiscopa' | 'fughe' | 'accessori';
  subcategory: string;
  description: string;
  image: string;
  technicalDrawing?: string;
  price: number;
  pricePerMeter?: number;
  lengths: number[];
  customLength: boolean;
  specifications: {
    material: string;
    finish: string;
    doorThickness?: string;
    visibleHeight?: string;
    application: string[];
    mounting: string[];
  };
  accessories: string[];
  stock: number;
}

export const products: Product[] = [
  // TELAI PER PORTE A FILO MURO - FrameLESS
  {
    id: 'p001',
    code: 'FL-TCT-2200',
    name: 'FrameLESS TCT (Tirare)',
    category: 'telai',
    subcategory: 'FrameLESS',
    description: 'Telaio a filo muro per porta a tirare. Sistema frameless con montaggio su muratura o cartongesso. Predisposto per fresature cerniere e serratura.',
    image: 'https://images.unsplash.com/photo-1622292400108-4f3bf646f53d?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtb2Rlcm4lMjBhbHVtaW51bSUyMGRvb3IlMjBwcm9maWxlfGVufDF8fHx8MTc2ODAzNjI5M3ww&ixlib=rb-4.1.0&q=80&w=1080',
    price: 245.00,
    lengths: [1100, 2200, 2750, 3300, 5500],
    customLength: true,
    specifications: {
      material: 'Alluminio estruso',
      finish: 'Naturale anodizzato',
      doorThickness: '40-65 mm',
      application: ['Porta interna', 'Filo muro'],
      mounting: ['Muratura', 'Cartongesso']
    },
    accessories: ['ACC-001', 'ACC-002', 'ACC-010', 'ACC-015'],
    stock: 45
  },
  {
    id: 'p002',
    code: 'FL-TCS-2200',
    name: 'FrameLESS TCS (Spingere)',
    category: 'telai',
    subcategory: 'FrameLESS',
    description: 'Telaio a filo muro per porta a spingere. Design minimale con perfetto allineamento parete.',
    image: 'https://images.unsplash.com/photo-1622292400108-4f3bf646f53d?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtb2Rlcm4lMjBhbHVtaW51bSUyMGRvb3IlMjBwcm9maWxlfGVufDF8fHx8MTc2ODAzNjI5M3ww&ixlib=rb-4.1.0&q=80&w=1080',
    price: 245.00,
    lengths: [1100, 2200, 2750, 3300, 5500],
    customLength: true,
    specifications: {
      material: 'Alluminio estruso',
      finish: 'Naturale anodizzato',
      doorThickness: '40-65 mm',
      application: ['Porta interna', 'Filo muro'],
      mounting: ['Muratura', 'Cartongesso']
    },
    accessories: ['ACC-001', 'ACC-002', 'ACC-010', 'ACC-015'],
    stock: 38
  },
  {
    id: 'p003',
    code: 'FL-TCS50F-2200',
    name: 'FrameLESS TCS50F',
    category: 'telai',
    subcategory: 'FrameLESS',
    description: 'Telaio a filo muro TCS versione rinforzata con sezione 50mm. Ideale per porte con maggiori sollecitazioni.',
    image: 'https://images.unsplash.com/photo-1622292400108-4f3bf646f53d?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtb2Rlcm4lMjBhbHVtaW51bSUyMGRvb3IlMjBwcm9maWxlfGVufDF8fHx8MTc2ODAzNjI5M3ww&ixlib=rb-4.1.0&q=80&w=1080',
    price: 268.00,
    lengths: [1100, 2200, 2750, 3300, 5500],
    customLength: true,
    specifications: {
      material: 'Alluminio estruso',
      finish: 'Naturale anodizzato',
      doorThickness: '40-65 mm',
      application: ['Porta interna', 'Filo muro', 'Alta sollecitazione'],
      mounting: ['Muratura', 'Cartongesso']
    },
    accessories: ['ACC-001', 'ACC-002', 'ACC-010', 'ACC-015'],
    stock: 22
  },
  {
    id: 'p004',
    code: 'FL-TST-2200',
    name: 'FrameLESS TST (Tirare/Spingere)',
    category: 'telai',
    subcategory: 'FrameLESS',
    description: 'Telaio universale a filo muro per porte a tirare o spingere. Massima versatilità di installazione.',
    image: 'https://images.unsplash.com/photo-1622292400108-4f3bf646f53d?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtb2Rlcm4lMjBhbHVtaW51bSUyMGRvb3IlMjBwcm9maWxlfGVufDF8fHx8MTc2ODAzNjI5M3ww&ixlib=rb-4.1.0&q=80&w=1080',
    price: 258.00,
    lengths: [1100, 2200, 2750, 3300, 5500],
    customLength: true,
    specifications: {
      material: 'Alluminio estruso',
      finish: 'Naturale anodizzato',
      doorThickness: '40-65 mm',
      application: ['Porta interna', 'Filo muro', 'Universale'],
      mounting: ['Muratura', 'Cartongesso']
    },
    accessories: ['ACC-001', 'ACC-002', 'ACC-010', 'ACC-015'],
    stock: 31
  },
  {
    id: 'p005',
    code: 'FL-PIVOT-2750',
    name: 'FrameLESS PIVOT',
    category: 'telai',
    subcategory: 'FrameLESS',
    description: 'Telaio speciale per porte pivot e porte in vetro. Sistema brevettato per installazioni di design.',
    image: 'https://images.unsplash.com/photo-1622292400108-4f3bf646f53d?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtb2Rlcm4lMjBhbHVtaW51bSUyMGRvb3IlMjBwcm9maWxlfGVufDF8fHx8MTc2ODAzNjI5M3ww&ixlib=rb-4.1.0&q=80&w=1080',
    price: 389.00,
    lengths: [2200, 2750, 3300],
    customLength: true,
    specifications: {
      material: 'Alluminio estruso',
      finish: 'Naturale anodizzato',
      doorThickness: '40-65 mm',
      application: ['Porta pivot', 'Porta vetro', 'Design'],
      mounting: ['Muratura', 'Cartongesso']
    },
    accessories: ['ACC-001', 'ACC-002', 'ACC-016', 'ACC-017'],
    stock: 15
  },

  // TELAI MINIMAL A FILO MURO
  {
    id: 'p006',
    code: 'TM-TP-2200',
    name: 'Telaio TP Minimal',
    category: 'telai',
    subcategory: 'Minimal',
    description: 'Telaio minimal a filo muro con profilo ridotto. Estetica pulita e contemporanea.',
    image: 'https://images.unsplash.com/photo-1622292400108-4f3bf646f53d?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtb2Rlcm4lMjBhbHVtaW51bSUyMGRvb3IlMjBwcm9maWxlfGVufDF8fHx8MTc2ODAzNjI5M3ww&ixlib=rb-4.1.0&q=80&w=1080',
    price: 198.00,
    lengths: [1100, 2200, 2750, 3300],
    customLength: true,
    specifications: {
      material: 'Alluminio estruso',
      finish: 'Naturale anodizzato',
      doorThickness: '40-60 mm',
      application: ['Porta interna', 'Filo muro'],
      mounting: ['Muratura', 'Cartongesso']
    },
    accessories: ['ACC-001', 'ACC-010', 'ACC-015'],
    stock: 52
  },
  {
    id: 'p007',
    code: 'TM-TB40-2200',
    name: 'Telaio TB40',
    category: 'telai',
    subcategory: 'Minimal',
    description: 'Telaio a filo muro con sezione 40mm. Ottimo rapporto qualità-prezzo.',
    image: 'https://images.unsplash.com/photo-1622292400108-4f3bf646f53d?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtb2Rlcm4lMjBhbHVtaW51bSUyMGRvb3IlMjBwcm9maWxlfGVufDF8fHx8MTc2ODAzNjI5M3ww&ixlib=rb-4.1.0&q=80&w=1080',
    price: 175.00,
    lengths: [1100, 2200, 2750, 3300, 5500],
    customLength: true,
    specifications: {
      material: 'Alluminio estruso',
      finish: 'Naturale anodizzato',
      doorThickness: '40-55 mm',
      application: ['Porta interna', 'Filo muro'],
      mounting: ['Muratura', 'Cartongesso']
    },
    accessories: ['ACC-001', 'ACC-010'],
    stock: 67
  },

  // TELAI CON COPRIFILO A RASO MURO
  {
    id: 'p008',
    code: 'TC-TL-2200',
    name: 'Telaio TL con Coprifilo',
    category: 'telai',
    subcategory: 'Coprifilo',
    description: 'Telaio con coprifilo integrato a raso muro. Finitura perfetta senza necessità di stuccature.',
    image: 'https://images.unsplash.com/photo-1622292400108-4f3bf646f53d?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtb2Rlcm4lMjBhbHVtaW51bSUyMGRvb3IlMjBwcm9maWxlfGVufDF8fHx8MTc2ODAzNjI5M3ww&ixlib=rb-4.1.0&q=80&w=1080',
    price: 289.00,
    lengths: [1100, 2200, 2750, 3300],
    customLength: true,
    specifications: {
      material: 'Alluminio estruso',
      finish: 'Naturale anodizzato',
      doorThickness: '40-65 mm',
      application: ['Porta interna', 'Coprifilo raso'],
      mounting: ['Muratura', 'Cartongesso']
    },
    accessories: ['ACC-001', 'ACC-002', 'ACC-010'],
    stock: 28
  },
  {
    id: 'p009',
    code: 'TC-TFN-2200',
    name: 'Telaio TFN con Rete',
    category: 'telai',
    subcategory: 'Coprifilo',
    description: 'Telaio con coprifilo e rete rinforzata anticrack. Massima stabilità e durata.',
    image: 'https://images.unsplash.com/photo-1622292400108-4f3bf646f53d?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtb2Rlcm4lMjBhbHVtaW51bSUyMGRvb3IlMjBwcm9maWxlfGVufDF8fHx8MTc2ODAzNjI5M3ww&ixlib=rb-4.1.0&q=80&w=1080',
    price: 312.00,
    lengths: [1100, 2200, 2750, 3300],
    customLength: true,
    specifications: {
      material: 'Alluminio estruso',
      finish: 'Naturale anodizzato',
      doorThickness: '40-65 mm',
      application: ['Porta interna', 'Coprifilo raso', 'Anticrack'],
      mounting: ['Muratura', 'Cartongesso']
    },
    accessories: ['ACC-001', 'ACC-002', 'ACC-010', 'ACC-012'],
    stock: 19
  },

  // TELAI SPECIALI
  {
    id: 'p010',
    code: 'TS-REVI20-2200',
    name: 'REVI20 - Nicchia Filo Muro',
    category: 'telai',
    subcategory: 'Speciali',
    description: 'Sistema per nicchie a filo muro. Ideale per librerie, mensole e vani tecnici integrati.',
    image: 'https://images.unsplash.com/photo-1622292400108-4f3bf646f53d?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtb2Rlcm4lMjBhbHVtaW51bSUyMGRvb3IlMjBwcm9maWxlfGVufDF8fHx8MTc2ODAzNjI5M3ww&ixlib=rb-4.1.0&q=80&w=1080',
    price: 168.00,
    lengths: [1100, 2200, 2750, 3300, 5500],
    customLength: true,
    specifications: {
      material: 'Alluminio estruso',
      finish: 'Naturale anodizzato',
      application: ['Nicchie', 'Librerie', 'Vani tecnici'],
      mounting: ['Muratura', 'Cartongesso']
    },
    accessories: ['ACC-001', 'ACC-010'],
    stock: 41
  },
  {
    id: 'p011',
    code: 'TS-TR-1100',
    name: 'TR - Finestra Filo Muro',
    category: 'telai',
    subcategory: 'Speciali',
    description: 'Telaio per finestre a filo muro. Design minimal per passaggi luce integrati.',
    image: 'https://images.unsplash.com/photo-1622292400108-4f3bf646f53d?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtb2Rlcm4lMjBhbHVtaW51bSUyMGRvb3IlMjBwcm9maWxlfGVufDF8fHx8MTc2ODAzNjI5M3ww&ixlib=rb-4.1.0&q=80&w=1080',
    price: 195.00,
    lengths: [1100, 2200, 2750],
    customLength: true,
    specifications: {
      material: 'Alluminio estruso',
      finish: 'Naturale anodizzato',
      application: ['Finestre', 'Passaggi luce'],
      mounting: ['Muratura', 'Cartongesso']
    },
    accessories: ['ACC-001', 'ACC-010'],
    stock: 24
  },

  // BATTISCOPA - LIGHT
  {
    id: 'p012',
    code: 'BL-LIGHT46-2000',
    name: 'Battiscopa LIGHT 46',
    category: 'battiscopa',
    subcategory: 'LIGHT',
    description: 'Battiscopa a filo muro altezza 46mm. Design leggero e minimale per ambienti moderni.',
    image: 'https://images.unsplash.com/photo-1765876192094-984b1929304c?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjb250ZW1wb3JhcnklMjBiYXNlYm9hcmQlMjBkZXRhaWx8ZW58MXx8fHwxNzY4MDM2Mjk0fDA&ixlib=rb-4.1.0&q=80&w=1080',
    price: 28.50,
    pricePerMeter: 14.25,
    lengths: [2000],
    customLength: false,
    specifications: {
      material: 'Alluminio estruso',
      finish: 'Naturale anodizzato',
      visibleHeight: '46 mm',
      application: ['Interno', 'Filo muro'],
      mounting: ['Muratura', 'Cartongesso']
    },
    accessories: ['ACC-003', 'ACC-004', 'ACC-005'],
    stock: 156
  },
  {
    id: 'p013',
    code: 'BL-LIGHT60-2000',
    name: 'Battiscopa LIGHT 60',
    category: 'battiscopa',
    subcategory: 'LIGHT',
    description: 'Battiscopa a filo muro altezza 60mm. Versione media per maggiore impatto visivo.',
    image: 'https://images.unsplash.com/photo-1765876192094-984b1929304c?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjb250ZW1wb3JhcnklMjBiYXNlYm9hcmQlMjBkZXRhaWx8ZW58MXx8fHwxNzY4MDM2Mjk0fDA&ixlib=rb-4.1.0&q=80&w=1080',
    price: 31.00,
    pricePerMeter: 15.50,
    lengths: [2000],
    customLength: false,
    specifications: {
      material: 'Alluminio estruso',
      finish: 'Naturale anodizzato',
      visibleHeight: '60 mm',
      application: ['Interno', 'Filo muro'],
      mounting: ['Muratura', 'Cartongesso']
    },
    accessories: ['ACC-003', 'ACC-004', 'ACC-005'],
    stock: 142
  },
  {
    id: 'p014',
    code: 'BL-LIGHT80-2000',
    name: 'Battiscopa LIGHT 80',
    category: 'battiscopa',
    subcategory: 'LIGHT',
    description: 'Battiscopa a filo muro altezza 80mm. Versione alta per ambienti con soffitti elevati.',
    image: 'https://images.unsplash.com/photo-1765876192094-984b1929304c?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjb250ZW1wb3JhcnklMjBiYXNlYm9hcmQlMjBkZXRhaWx8ZW58MXx8fHwxNzY4MDM2Mjk0fDA&ixlib=rb-4.1.0&q=80&w=1080',
    price: 34.50,
    pricePerMeter: 17.25,
    lengths: [2000],
    customLength: false,
    specifications: {
      material: 'Alluminio estruso',
      finish: 'Naturale anodizzato',
      visibleHeight: '80 mm',
      application: ['Interno', 'Filo muro'],
      mounting: ['Muratura', 'Cartongesso']
    },
    accessories: ['ACC-003', 'ACC-004', 'ACC-005'],
    stock: 98
  },

  // BATTISCOPA - C70
  {
    id: 'p015',
    code: 'BC-C70-2000',
    name: 'Battiscopa C70',
    category: 'battiscopa',
    subcategory: 'C70',
    description: 'Battiscopa tecnico per piastrelle, clinker e pietra. Sistema professionale con diverse altezze visibili.',
    image: 'https://images.unsplash.com/photo-1765876192094-984b1929304c?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjb250ZW1wb3JhcnklMjBiYXNlYm9hcmQlMjBkZXRhaWx8ZW58MXx8fHwxNzY4MDM2Mjk0fDA&ixlib=rb-4.1.0&q=80&w=1080',
    price: 38.00,
    pricePerMeter: 19.00,
    lengths: [2000],
    customLength: false,
    specifications: {
      material: 'Alluminio estruso',
      finish: 'Naturale anodizzato',
      visibleHeight: '70 mm',
      application: ['Piastrelle', 'Clinker', 'Pietra naturale'],
      mounting: ['Muratura']
    },
    accessories: ['ACC-003', 'ACC-004', 'ACC-006'],
    stock: 87
  },

  // BATTISCOPA - Z
  {
    id: 'p016',
    code: 'BZ-Z10-2300',
    name: 'Battiscopa Z10',
    category: 'battiscopa',
    subcategory: 'Z',
    description: 'Battiscopa Z10 per cartongesso con biadesivo. Installazione rapida e pulita.',
    image: 'https://images.unsplash.com/photo-1765876192094-984b1929304c?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjb250ZW1wb3JhcnklMjBiYXNlYm9hcmQlMjBkZXRhaWx8ZW58MXx8fHwxNzY4MDM2Mjk0fDA&ixlib=rb-4.1.0&q=80&w=1080',
    price: 22.50,
    pricePerMeter: 9.78,
    lengths: [2300],
    customLength: false,
    specifications: {
      material: 'Alluminio estruso',
      finish: 'Naturale anodizzato',
      visibleHeight: '10 mm',
      application: ['Cartongesso'],
      mounting: ['Biadesivo']
    },
    accessories: ['ACC-003', 'ACC-005', 'ACC-007'],
    stock: 203
  },
  {
    id: 'p017',
    code: 'BZ-Z12-2300',
    name: 'Battiscopa Z12',
    category: 'battiscopa',
    subcategory: 'Z',
    description: 'Battiscopa Z12 per cartongesso con biadesivo. Altezza 12mm.',
    image: 'https://images.unsplash.com/photo-1765876192094-984b1929304c?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjb250ZW1wb3JhcnklMjBiYXNlYm9hcmQlMjBkZXRhaWx8ZW58MXx8fHwxNzY4MDM2Mjk0fDA&ixlib=rb-4.1.0&q=80&w=1080',
    price: 23.50,
    pricePerMeter: 10.22,
    lengths: [2300],
    customLength: false,
    specifications: {
      material: 'Alluminio estruso',
      finish: 'Naturale anodizzato',
      visibleHeight: '12 mm',
      application: ['Cartongesso'],
      mounting: ['Biadesivo']
    },
    accessories: ['ACC-003', 'ACC-005', 'ACC-007'],
    stock: 187
  },
  {
    id: 'p018',
    code: 'BZ-Z15-2300',
    name: 'Battiscopa Z15',
    category: 'battiscopa',
    subcategory: 'Z',
    description: 'Battiscopa Z15 per cartongesso con biadesivo. Altezza 15mm per maggiore visibilità.',
    image: 'https://images.unsplash.com/photo-1765876192094-984b1929304c?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjb250ZW1wb3JhcnklMjBiYXNlYm9hcmQlMjBkZXRhaWx8ZW58MXx8fHwxNzY4MDM2Mjk0fDA&ixlib=rb-4.1.0&q=80&w=1080',
    price: 24.80,
    pricePerMeter: 10.78,
    lengths: [2300],
    customLength: false,
    specifications: {
      material: 'Alluminio estruso',
      finish: 'Naturale anodizzato',
      visibleHeight: '15 mm',
      application: ['Cartongesso'],
      mounting: ['Biadesivo']
    },
    accessories: ['ACC-003', 'ACC-005', 'ACC-007'],
    stock: 165
  },

  // FUGHE OMBRA
  {
    id: 'p019',
    code: 'FO-S10-2000',
    name: 'Fuga Ombra S10',
    category: 'fughe',
    subcategory: 'Standard',
    description: 'Profilo per fuga ombra standard 10mm. Crea linee d\'ombra eleganti tra parete e soffitto.',
    image: 'https://images.unsplash.com/photo-1554671557-0def73b2e67e?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtaW5pbWFsJTIwYXJjaGl0ZWN0dXJlJTIwaW50ZXJpb3J8ZW58MXx8fHwxNzY3OTkzNDQwfDA&ixlib=rb-4.1.0&q=80&w=1080',
    price: 18.50,
    pricePerMeter: 9.25,
    lengths: [2000],
    customLength: false,
    specifications: {
      material: 'Alluminio estruso',
      finish: 'Naturale anodizzato',
      application: ['Parete-soffitto', 'Parete-pavimento'],
      mounting: ['Cartongesso', 'Muratura']
    },
    accessories: ['ACC-003', 'ACC-008'],
    stock: 234
  },
  {
    id: 'p020',
    code: 'FO-S15-2000',
    name: 'Fuga Ombra S15',
    category: 'fughe',
    subcategory: 'Standard',
    description: 'Profilo per fuga ombra standard 15mm. Linea d\'ombra più marcata per ambienti di design.',
    image: 'https://images.unsplash.com/photo-1554671557-0def73b2e67e?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtaW5pbWFsJTIwYXJjaGl0ZWN0dXJlJTIwaW50ZXJpb3J8ZW58MXx8fHwxNzY3OTkzNDQwfDA&ixlib=rb-4.1.0&q=80&w=1080',
    price: 20.00,
    pricePerMeter: 10.00,
    lengths: [2000],
    customLength: false,
    specifications: {
      material: 'Alluminio estruso',
      finish: 'Naturale anodizzato',
      application: ['Parete-soffitto', 'Parete-pavimento'],
      mounting: ['Cartongesso', 'Muratura']
    },
    accessories: ['ACC-003', 'ACC-008'],
    stock: 198
  },

  // ACCESSORI
  {
    id: 'p021',
    code: 'ACC-001',
    name: 'Staffe di Montaggio (Set 10 pz)',
    category: 'accessori',
    subcategory: 'Montaggio',
    description: 'Set 10 staffe di montaggio in acciaio zincato per telai. Resistenti e affidabili.',
    image: 'https://images.unsplash.com/photo-1624841971070-73a6c96b8d53?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhbHVtaW51bSUyMHRlY2huaWNhbCUyMHByb2ZpbGV8ZW58MXx8fHwxNzY4MDM2Mjk0fDA&ixlib=rb-4.1.0&q=80&w=1080',
    price: 12.50,
    lengths: [],
    customLength: false,
    specifications: {
      material: 'Acciaio zincato',
      finish: 'Zincato',
      application: ['Telai porte'],
      mounting: ['Muratura', 'Cartongesso']
    },
    accessories: [],
    stock: 456
  },
  {
    id: 'p022',
    code: 'ACC-002',
    name: 'Rete Anti-Crepa (Rotolo 50m)',
    category: 'accessori',
    subcategory: 'Montaggio',
    description: 'Rete rinforzata anti-crepa in fibra di vetro. Previene fessurazioni e crepe.',
    image: 'https://images.unsplash.com/photo-1624841971070-73a6c96b8d53?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhbHVtaW51bSUyMHRlY2huaWNhbCUyMHByb2ZpbGV8ZW58MXx8fHwxNzY4MDM2Mjk0fDA&ixlib=rb-4.1.0&q=80&w=1080',
    price: 45.00,
    lengths: [],
    customLength: false,
    specifications: {
      material: 'Fibra di vetro',
      finish: 'Standard',
      application: ['Telai porte', 'Coprifili'],
      mounting: ['Muratura', 'Cartongesso']
    },
    accessories: [],
    stock: 89
  },
  {
    id: 'p023',
    code: 'ACC-003',
    name: 'Angolo Interno (Set 2 pz)',
    category: 'accessori',
    subcategory: 'Finiture',
    description: 'Angolo interno in alluminio per battiscopa e fughe ombra. Finitura perfetta.',
    image: 'https://images.unsplash.com/photo-1624841971070-73a6c96b8d53?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhbHVtaW51bSUyMHRlY2huaWNhbCUyMHByb2ZpbGV8ZW58MXx8fHwxNzY4MDM2Mjk0fDA&ixlib=rb-4.1.0&q=80&w=1080',
    price: 6.80,
    lengths: [],
    customLength: false,
    specifications: {
      material: 'Alluminio',
      finish: 'Naturale anodizzato',
      application: ['Battiscopa', 'Fughe ombra'],
      mounting: []
    },
    accessories: [],
    stock: 523
  },
  {
    id: 'p024',
    code: 'ACC-004',
    name: 'Angolo Esterno (Set 2 pz)',
    category: 'accessori',
    subcategory: 'Finiture',
    description: 'Angolo esterno in alluminio per battiscopa e fughe ombra. Design elegante.',
    image: 'https://images.unsplash.com/photo-1624841971070-73a6c96b8d53?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhbHVtaW51bSUyMHRlY2huaWNhbCUyMHByb2ZpbGV8ZW58MXx8fHwxNzY4MDM2Mjk0fDA&ixlib=rb-4.1.0&q=80&w=1080',
    price: 7.20,
    lengths: [],
    customLength: false,
    specifications: {
      material: 'Alluminio',
      finish: 'Naturale anodizzato',
      application: ['Battiscopa', 'Fughe ombra'],
      mounting: []
    },
    accessories: [],
    stock: 487
  },
  {
    id: 'p025',
    code: 'ACC-005',
    name: 'Giunto Lineare (Set 5 pz)',
    category: 'accessori',
    subcategory: 'Finiture',
    description: 'Giunto di collegamento lineare per battiscopa. Unione invisibile tra barre.',
    image: 'https://images.unsplash.com/photo-1624841971070-73a6c96b8d53?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhbHVtaW51bSUyMHRlY2huaWNhbCUyMHByb2ZpbGV8ZW58MXx8fHwxNzY4MDM2Mjk0fDA&ixlib=rb-4.1.0&q=80&w=1080',
    price: 8.50,
    lengths: [],
    customLength: false,
    specifications: {
      material: 'Alluminio',
      finish: 'Naturale anodizzato',
      application: ['Battiscopa'],
      mounting: []
    },
    accessories: [],
    stock: 345
  },
];

export const categories = [
  { id: 'telai', name: 'Telai Porte', count: products.filter(p => p.category === 'telai').length },
  { id: 'battiscopa', name: 'Battiscopa', count: products.filter(p => p.category === 'battiscopa').length },
  { id: 'fughe', name: 'Fughe Ombra', count: products.filter(p => p.category === 'fughe').length },
  { id: 'accessori', name: 'Accessori', count: products.filter(p => p.category === 'accessori').length },
];

export const subcategories = {
  telai: ['FrameLESS', 'Minimal', 'Coprifilo', 'Speciali'],
  battiscopa: ['LIGHT', 'C70', 'Z'],
  fughe: ['Standard'],
  accessori: ['Montaggio', 'Finiture']
};
