// Dati mockup clienti per gestionale

export interface Customer {
  id: string;
  name: string;
  company: string;
  email: string;
  phone: string;
  address: {
    street: string;
    city: string;
    province: string;
    zip: string;
    country: string;
  };
  vatNumber: string;
  registrationDate: string;
  totalOrders: number;
  totalSpent: number;
  category: 'architect' | 'builder' | 'contractor' | 'distributor';
  notes?: string;
}

export const customers: Customer[] = [
  {
    id: 'cust001',
    name: 'Mario Rossi',
    company: 'Rossi Costruzioni srl',
    email: 'mario.rossi@rossiconstruzioni.it',
    phone: '+39 0471 123456',
    address: {
      street: 'Via Roma 45',
      city: 'Bolzano',
      province: 'BZ',
      zip: '39100',
      country: 'Italia'
    },
    vatNumber: 'IT02345678901',
    registrationDate: '2024-03-15',
    totalOrders: 23,
    totalSpent: 45678.90,
    category: 'builder',
    notes: 'Cliente affidabile - pagamenti puntuali'
  },
  {
    id: 'cust002',
    name: 'Laura Bianchi',
    company: 'Studio Architettura Bianchi',
    email: 'l.bianchi@studiobianchi.com',
    phone: '+39 0471 234567',
    address: {
      street: 'Corso Italia 12',
      city: 'Merano',
      province: 'BZ',
      zip: '39012',
      country: 'Italia'
    },
    vatNumber: 'IT03456789012',
    registrationDate: '2023-11-20',
    totalOrders: 18,
    totalSpent: 38920.50,
    category: 'architect',
    notes: 'Progetti di alto livello - richiede spesso personalizzazioni'
  },
  {
    id: 'cust003',
    name: 'Giuseppe Verdi',
    company: 'Edil Verdi spa',
    email: 'info@edilverdi.it',
    phone: '+39 0471 345678',
    address: {
      street: 'Zona Industriale 8',
      city: 'Bressanone',
      province: 'BZ',
      zip: '39042',
      country: 'Italia'
    },
    vatNumber: 'IT04567890123',
    registrationDate: '2022-05-10',
    totalOrders: 67,
    totalSpent: 125340.20,
    category: 'distributor',
    notes: 'Distributore principale zona nord - ordini frequenti'
  },
  {
    id: 'cust004',
    name: 'Anna Ferrari',
    company: 'Ferrari Interni',
    email: 'a.ferrari@ferrariinterni.it',
    phone: '+39 0471 456789',
    address: {
      street: 'Via Brennero 78',
      city: 'Bolzano',
      province: 'BZ',
      zip: '39100',
      country: 'Italia'
    },
    vatNumber: 'IT05678901234',
    registrationDate: '2024-01-08',
    totalOrders: 8,
    totalSpent: 12450.30,
    category: 'contractor',
    notes: 'Nuovo cliente - specializzato in ristrutturazioni di pregio'
  },
  {
    id: 'cust005',
    name: 'Marco Neri',
    company: 'Neri & Associati',
    email: 'm.neri@neriassociati.com',
    phone: '+39 0471 567890',
    address: {
      street: 'Piazza Walther 5',
      city: 'Bolzano',
      province: 'BZ',
      zip: '39100',
      country: 'Italia'
    },
    vatNumber: 'IT06789012345',
    registrationDate: '2023-07-22',
    totalOrders: 34,
    totalSpent: 78560.80,
    category: 'architect',
    notes: 'Studio architettura - progetti commerciali e residenziali'
  },
  {
    id: 'cust006',
    name: 'Silvia Colombo',
    company: 'Colombo Edilizia',
    email: 's.colombo@colomboedilizia.it',
    phone: '+39 0472 123456',
    address: {
      street: 'Via Pusteria 23',
      city: 'Brunico',
      province: 'BZ',
      zip: '39031',
      country: 'Italia'
    },
    vatNumber: 'IT07890123456',
    registrationDate: '2024-09-14',
    totalOrders: 5,
    totalSpent: 8920.40,
    category: 'builder',
    notes: 'Nuova impresa - in crescita'
  },
  {
    id: 'cust007',
    name: 'Roberto Conti',
    company: 'Conti Design srl',
    email: 'r.conti@contidesign.com',
    phone: '+39 0473 234567',
    address: {
      street: 'Via Principale 67',
      city: 'Merano',
      province: 'BZ',
      zip: '39012',
      country: 'Italia'
    },
    vatNumber: 'IT08901234567',
    registrationDate: '2023-02-28',
    totalOrders: 42,
    totalSpent: 95230.70,
    category: 'architect',
    notes: 'Architetto specializzato in hotel di lusso'
  }
];
