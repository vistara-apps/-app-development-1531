import { useState, useEffect } from 'react';
import { mockUser, mockProperties, mockMarketData, mockPricingData, mockMaintenanceAlerts, mockMessages } from '../data/mockData';

export function useAppState() {
  const [user, setUser] = useState(mockUser);
  const [properties, setProperties] = useState(mockProperties);
  const [marketData, setMarketData] = useState(mockMarketData);
  const [pricingData, setPricingData] = useState(mockPricingData);
  const [maintenanceAlerts, setMaintenanceAlerts] = useState(mockMaintenanceAlerts);
  const [messages, setMessages] = useState(mockMessages);
  const [selectedProperty, setSelectedProperty] = useState(properties[0]);
  const [activeView, setActiveView] = useState('dashboard');

  const totalRevenue = properties.reduce((sum, prop) => sum + prop.monthlyRevenue, 0);
  const avgOccupancy = properties.reduce((sum, prop) => sum + prop.occupancyRate, 0) / properties.length;
  const totalBookings = properties.reduce((sum, prop) => sum + prop.recentBookings, 0);
  const avgRating = properties.reduce((sum, prop) => sum + prop.avgRating, 0) / properties.length;

  const updatePropertyPrice = (propertyId, newPrice) => {
    setProperties(prev => 
      prev.map(prop => 
        prop.propertyId === propertyId 
          ? { ...prop, currentPrice: newPrice }
          : prop
      )
    );
  };

  const markMaintenanceComplete = (alertId) => {
    setMaintenanceAlerts(prev => 
      prev.filter((_, index) => index !== alertId)
    );
  };

  const sendAutomatedMessage = (propertyId, guestName, type, content) => {
    const newMessage = {
      id: Date.now().toString(),
      propertyId,
      guestName,
      type: 'automated',
      subject: type,
      content,
      timestamp: new Date().toISOString(),
      status: 'sent'
    };
    setMessages(prev => [newMessage, ...prev]);
  };

  return {
    user,
    properties,
    marketData,
    pricingData,
    maintenanceAlerts,
    messages,
    selectedProperty,
    activeView,
    stats: {
      totalRevenue,
      avgOccupancy,
      totalBookings,
      avgRating
    },
    setSelectedProperty,
    setActiveView,
    updatePropertyPrice,
    markMaintenanceComplete,
    sendAutomatedMessage
  };
}