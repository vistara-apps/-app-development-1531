export const mockUser = {
  userId: '1',
  email: 'user@example.com',
  subscriptionTier: 'Pro',
  propertiesManaged: 3
};

export const mockProperties = [
  {
    propertyId: '1',
    userId: '1',
    address: '123 Ocean View, Miami Beach, FL',
    type: 'Apartment',
    bedrooms: 2,
    bathrooms: 2,
    amenities: ['WiFi', 'Pool', 'Gym', 'Parking'],
    purchaseDate: '2022-01-15',
    lastMaintenanceDate: '2024-01-15',
    currentPrice: 185,
    occupancyRate: 92,
    monthlyRevenue: 5180,
    nextMaintenance: 'AC Filter Replacement',
    maintenanceDue: '2024-02-15',
    recentBookings: 12,
    avgRating: 4.8,
    sentimentScore: 0.85
  },
  {
    propertyId: '2',
    userId: '1',
    address: '456 Downtown Loft, Austin, TX',
    type: 'Loft',
    bedrooms: 1,
    bathrooms: 1,
    amenities: ['WiFi', 'Rooftop', 'Concierge'],
    purchaseDate: '2023-03-20',
    lastMaintenanceDate: '2024-01-10',
    currentPrice: 145,
    occupancyRate: 88,
    monthlyRevenue: 3770,
    nextMaintenance: 'Plumbing Inspection',
    maintenanceDue: '2024-03-01',
    recentBookings: 8,
    avgRating: 4.6,
    sentimentScore: 0.78
  },
  {
    propertyId: '3',
    userId: '1',
    address: '789 Mountain Cabin, Aspen, CO',
    type: 'Cabin',
    bedrooms: 3,
    bathrooms: 2,
    amenities: ['Fireplace', 'Hot Tub', 'Ski Storage'],
    purchaseDate: '2021-12-01',
    lastMaintenanceDate: '2023-12-20',
    currentPrice: 320,
    occupancyRate: 76,
    monthlyRevenue: 7296,
    nextMaintenance: 'Heating System Check',
    maintenanceDue: '2024-02-01',
    recentBookings: 6,
    avgRating: 4.9,
    sentimentScore: 0.92
  }
];

export const mockMarketData = [
  { month: 'Oct', revenue: 15200, bookings: 24, avgPrice: 185 },
  { month: 'Nov', revenue: 16800, bookings: 28, avgPrice: 195 },
  { month: 'Dec', revenue: 18500, bookings: 31, avgPrice: 205 },
  { month: 'Jan', revenue: 16246, bookings: 26, avgPrice: 217 }
];

export const mockPricingData = [
  { date: '2024-01-01', recommended: 180, current: 185, occupancy: 85 },
  { date: '2024-01-08', recommended: 195, current: 185, occupancy: 92 },
  { date: '2024-01-15', recommended: 210, current: 205, occupancy: 88 },
  { date: '2024-01-22', recommended: 225, current: 220, occupancy: 95 },
  { date: '2024-01-29', recommended: 215, current: 217, occupancy: 90 }
];

export const mockMaintenanceAlerts = [
  {
    propertyId: '1',
    type: 'Preventive',
    description: 'AC Filter Replacement',
    dueDate: '2024-02-15',
    estimatedCost: 85,
    priority: 'Medium'
  },
  {
    propertyId: '2',
    type: 'Predictive',
    description: 'Plumbing Inspection',
    dueDate: '2024-03-01',
    estimatedCost: 150,
    priority: 'Low'
  },
  {
    propertyId: '3',
    type: 'Urgent',
    description: 'Heating System Check',
    dueDate: '2024-02-01',
    estimatedCost: 220,
    priority: 'High'
  }
];

export const mockMessages = [
  {
    id: '1',
    propertyId: '1',
    guestName: 'Sarah Johnson',
    type: 'automated',
    subject: 'Check-in Instructions',
    content: 'Welcome! Your check-in code is 1234. WiFi: OceanView_Guest, Password: welcome2024',
    timestamp: '2024-01-28T14:30:00Z',
    status: 'sent'
  },
  {
    id: '2',
    propertyId: '2',
    guestName: 'Mike Chen',
    type: 'inquiry',
    subject: 'Early Check-in Request',
    content: 'Hi! Is it possible to check in at 1 PM instead of 3 PM?',
    timestamp: '2024-01-28T10:15:00Z',
    status: 'pending'
  }
];