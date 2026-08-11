export const SRI_LANKA_TOWNS = [
  'Kaduwela',
  'Colombo 03',
  'Gampaha',
  'Kandy',
  'Galle',
  'Kurunegala',
  'Dehiwala',
  'Maharagama',
  'Wattala',
  'Nugegoda',
  'Negombo',
  'Panadura',
  'Kalutara',
  'Matara',
  'Jaffna'
];

export const SERVICE_CATEGORIES = [
  {
    id: 'cat-1',
    name: 'Brake Repair & Servicing',
    icon: 'Disc',
    description: 'Brake pad replacements, rotor resurfacing, hydraulic fluid flush, and ABS diagnostics.'
  },
  {
    id: 'cat-2',
    name: 'Engine Tune-Up & Overhaul',
    icon: 'Cpu',
    description: 'Spark plug replacement, fuel injection cleaning, sensor calibration, and full engine check.'
  },
  {
    id: 'cat-3',
    name: 'Auto Electrical & Battery',
    icon: 'Zap',
    description: 'Battery testing, alternator repair, wiring inspection, and electronic fault clearing.'
  },
  {
    id: 'cat-4',
    name: 'Hybrid & EV System Care',
    icon: 'BatteryCharging',
    description: 'High-voltage battery diagnostics, inverter cooling service, and regenerative braking service.'
  },
  {
    id: 'cat-5',
    name: 'Air Conditioning Repair',
    icon: 'Wind',
    description: 'Gas re-gas, compressor check, cabin filter renewal, and leak detection.'
  },
  {
    id: 'cat-6',
    name: 'Suspension & Alignment',
    icon: 'Maximize2',
    description: '3D computerized wheel alignment, shock absorber replacement, and bushing repairs.'
  },
  {
    id: 'cat-7',
    name: 'Full Body Wash & Detailing',
    icon: 'Sparkles',
    description: 'Underbody wash, interior vacuuming, ceramic coating, and exterior polish.'
  },
  {
    id: 'cat-8',
    name: 'Transmission & Gearbox',
    icon: 'Settings',
    description: 'CVT/AT fluid change, clutch plate replacement, and transmission system flush.'
  }
];

export const INITIAL_PROVIDERS = [
  {
    id: 'prov-101',
    userId: 'user-prov-1',
    businessName: 'Kaduwela Auto Care & Brake Center',
    town: 'Kaduwela',
    address: 'No. 142, Main Street, Kaduwela',
    phone: '+94 11 254 7890',
    email: 'kaduwela.autocare@gmail.com',
    description: 'Premier automotive repair shop in Kaduwela specializing in brake systems, hybrid maintenance, and general mechanical servicing.',
    isVerified: true,
    rating: 4.9,
    reviewsCount: 38,
    offeredServiceIds: ['cat-1', 'cat-2', 'cat-4', 'cat-6'],
    openingHours: {
      Mon: { open: '08:00', close: '18:00', isOpen: true },
      Tue: { open: '08:00', close: '18:00', isOpen: true },
      Wed: { open: '08:00', close: '18:00', isOpen: true },
      Thu: { open: '08:00', close: '18:00', isOpen: true },
      Fri: { open: '08:00', close: '18:00', isOpen: true },
      Sat: { open: '08:30', close: '16:00', isOpen: true },
      Sun: { open: '09:00', close: '13:00', isOpen: false }
    }
  },
  {
    id: 'prov-102',
    userId: 'user-prov-2',
    businessName: 'Apex Motors & Tune-Up Hub',
    town: 'Kaduwela',
    address: 'No. 88, Avissawella Road, Kaduwela',
    phone: '+94 77 345 6789',
    email: 'contact@apexmotors.lk',
    description: 'State-of-the-art computer diagnostic lab and full vehicle tune-up station located right in the heart of Kaduwela.',
    isVerified: true,
    rating: 4.7,
    reviewsCount: 24,
    offeredServiceIds: ['cat-1', 'cat-2', 'cat-3', 'cat-5'],
    openingHours: {
      Mon: { open: '08:30', close: '17:30', isOpen: true },
      Tue: { open: '08:30', close: '17:30', isOpen: true },
      Wed: { open: '08:30', close: '17:30', isOpen: true },
      Thu: { open: '08:30', close: '17:30', isOpen: true },
      Fri: { open: '08:30', close: '17:30', isOpen: true },
      Sat: { open: '08:30', close: '15:00', isOpen: true },
      Sun: { open: '09:00', close: '13:00', isOpen: false }
    }
  },
  {
    id: 'prov-103',
    userId: 'user-prov-3',
    businessName: 'Colombo Hybrid & EV Specialist',
    town: 'Colombo 03',
    address: 'No. 45, Galle Road, Colombo 03',
    phone: '+94 11 456 1234',
    email: 'support@colombohybrids.lk',
    description: 'Sri Lanka’s certified specialists for Toyota, Honda, and Nissan hybrid battery reconditioning and electric vehicle maintenance.',
    isVerified: true,
    rating: 4.8,
    reviewsCount: 52,
    offeredServiceIds: ['cat-3', 'cat-4', 'cat-5', 'cat-8'],
    openingHours: {
      Mon: { open: '08:00', close: '18:30', isOpen: true },
      Tue: { open: '08:00', close: '18:30', isOpen: true },
      Wed: { open: '08:00', close: '18:30', isOpen: true },
      Thu: { open: '08:00', close: '18:30', isOpen: true },
      Fri: { open: '08:00', close: '18:30', isOpen: true },
      Sat: { open: '08:00', close: '17:00', isOpen: true },
      Sun: { open: '08:00', close: '12:00', isOpen: true }
    }
  },
  {
    id: 'prov-104',
    userId: 'user-prov-4',
    businessName: 'Gampaha Precision Motors',
    town: 'Gampaha',
    address: 'No. 204, Colombo Road, Gampaha',
    phone: '+94 33 222 9988',
    email: 'info@gampahamotors.lk',
    description: 'Expert suspension, 3D alignment, and brake overhaul service facility with over 15 years serving the Gampaha district.',
    isVerified: true,
    rating: 4.6,
    reviewsCount: 19,
    offeredServiceIds: ['cat-1', 'cat-6', 'cat-7'],
    openingHours: {
      Mon: { open: '08:00', close: '17:00', isOpen: true },
      Tue: { open: '08:00', close: '17:00', isOpen: true },
      Wed: { open: '08:00', close: '17:00', isOpen: true },
      Thu: { open: '08:00', close: '17:00', isOpen: true },
      Fri: { open: '08:00', close: '17:00', isOpen: true },
      Sat: { open: '08:00', close: '16:00', isOpen: true },
      Sun: { open: '08:00', close: '12:00', isOpen: false }
    }
  },
  {
    id: 'prov-105',
    userId: 'user-prov-5',
    businessName: 'Kandy Hill Country Auto Tech',
    town: 'Kandy',
    address: 'No. 78, Peradeniya Road, Kandy',
    phone: '+94 81 223 4455',
    email: 'kandyautotech@gmail.com',
    description: 'Comprehensive mechanical repair, gear transmission service, and AC repairs engineered for hill country driving conditions.',
    isVerified: true,
    rating: 4.9,
    reviewsCount: 44,
    offeredServiceIds: ['cat-2', 'cat-5', 'cat-8'],
    openingHours: {
      Mon: { open: '08:00', close: '18:00', isOpen: true },
      Tue: { open: '08:00', close: '18:00', isOpen: true },
      Wed: { open: '08:00', close: '18:00', isOpen: true },
      Thu: { open: '08:00', close: '18:00', isOpen: true },
      Fri: { open: '08:00', close: '18:00', isOpen: true },
      Sat: { open: '08:00', close: '16:00', isOpen: true },
      Sun: { open: '09:00', close: '13:00', isOpen: false }
    }
  },
  {
    id: 'prov-106',
    userId: 'user-prov-6',
    businessName: 'Lanka Auto Electricals & Detailing',
    town: 'Maharagama',
    address: 'No. 312, High Level Road, Maharagama',
    phone: '+94 11 284 1122',
    email: 'lankaauto.maharagama@gmail.com',
    description: 'General electrical troubleshooting, auto body wash, ceramic detailing, and light mechanical repair.',
    isVerified: false, // New unverified provider for Admin Verification demo
    rating: 4.2,
    reviewsCount: 9,
    offeredServiceIds: ['cat-3', 'cat-7'],
    openingHours: {
      Mon: { open: '08:30', close: '17:30', isOpen: true },
      Tue: { open: '08:30', close: '17:30', isOpen: true },
      Wed: { open: '08:30', close: '17:30', isOpen: true },
      Thu: { open: '08:30', close: '17:30', isOpen: true },
      Fri: { open: '08:30', close: '17:30', isOpen: true },
      Sat: { open: '08:30', close: '16:00', isOpen: true },
      Sun: { open: '09:00', close: '13:00', isOpen: false }
    }
  }
];

export const INITIAL_VEHICLES = [
  {
    id: 'veh-1',
    customerId: 'user-cust-1',
    regNumber: 'WP CAS-5678',
    make: 'Toyota',
    model: 'Prius (ZVW50)',
    year: 2017,
    fuelType: 'Hybrid'
  },
  {
    id: 'veh-2',
    customerId: 'user-cust-1',
    regNumber: 'WP BCF-1234',
    make: 'Honda',
    model: 'Vezel Hybrid',
    year: 2016,
    fuelType: 'Hybrid'
  },
  {
    id: 'veh-3',
    customerId: 'user-cust-2',
    regNumber: 'CP PE-4321',
    make: 'Suzuki',
    model: 'Alto K10',
    year: 2018,
    fuelType: 'Petrol'
  }
];

export const INITIAL_APPOINTMENTS = [
  {
    id: 'apt-501',
    appointmentNo: 'APT-2026-0101',
    customerId: 'user-cust-1',
    customerName: 'Kamal Perera',
    customerPhone: '+94 77 123 4567',
    vehicleId: 'veh-1',
    vehicleDetails: 'Toyota Prius (WP CAS-5678)',
    providerId: 'prov-101',
    providerName: 'Kaduwela Auto Care & Brake Center',
    providerTown: 'Kaduwela',
    serviceId: 'cat-1',
    serviceName: 'Brake Repair & Servicing',
    requestedDate: '2026-08-14',
    requestedTime: '10:00 AM',
    notes: 'Front right brake pad squeal when slowing down.',
    status: 'ACCEPTED',
    createdAt: '2026-08-10T14:30:00Z'
  },
  {
    id: 'apt-502',
    appointmentNo: 'APT-2026-0102',
    customerId: 'user-cust-1',
    customerName: 'Kamal Perera',
    customerPhone: '+94 77 123 4567',
    vehicleId: 'veh-2',
    vehicleDetails: 'Honda Vezel Hybrid (WP BCF-1234)',
    providerId: 'prov-102',
    providerName: 'Apex Motors & Tune-Up Hub',
    providerTown: 'Kaduwela',
    serviceId: 'cat-2',
    serviceName: 'Engine Tune-Up & Overhaul',
    requestedDate: '2026-08-16',
    requestedTime: '02:00 PM',
    notes: 'Routine 40,000km tune up and spark plug check.',
    status: 'PENDING',
    createdAt: '2026-08-11T08:15:00Z'
  },
  {
    id: 'apt-503',
    appointmentNo: 'APT-2026-0103',
    customerId: 'user-cust-2',
    customerName: 'Nimali Fernando',
    customerPhone: '+94 71 987 6543',
    vehicleId: 'veh-3',
    vehicleDetails: 'Suzuki Alto K10 (CP PE-4321)',
    providerId: 'prov-104',
    providerName: 'Gampaha Precision Motors',
    providerTown: 'Gampaha',
    serviceId: 'cat-6',
    serviceName: 'Suspension & Alignment',
    requestedDate: '2026-08-12',
    requestedTime: '11:30 AM',
    notes: 'Car pulls slightly to the left during highway driving.',
    status: 'COMPLETED',
    createdAt: '2026-08-08T10:00:00Z'
  }
];

export const DEMO_USERS = {
  customer: {
    id: 'user-cust-1',
    name: 'Kamal Perera',
    email: 'kamal@autolink.lk',
    phone: '+94 77 123 4567',
    role: 'CUSTOMER'
  },
  provider: {
    id: 'user-prov-1',
    name: 'Sunil Wickramasinghe',
    email: 'kaduwela.autocare@gmail.com',
    phone: '+94 11 254 7890',
    role: 'PROVIDER',
    providerId: 'prov-101'
  },
  admin: {
    id: 'user-admin-1',
    name: 'System Admin',
    email: 'admin@autolink.lk',
    phone: '+94 11 200 0000',
    role: 'ADMIN'
  }
};
