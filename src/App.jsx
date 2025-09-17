import { useState } from 'react';
import { Sidebar } from './components/Sidebar';
import { Header } from './components/Header';
import { Dashboard } from './components/Dashboard';
import { PropertiesView } from './components/PropertiesView';
import { PricingView } from './components/PricingView';
import { MaintenanceView } from './components/MaintenanceView';
import { MessagesView } from './components/MessagesView';
import { AnalyticsView } from './components/AnalyticsView';
import { useAppState } from './hooks/useAppState';

function App() {
  const {
    user,
    properties,
    marketData,
    pricingData,
    maintenanceAlerts,
    messages,
    selectedProperty,
    activeView,
    stats,
    setSelectedProperty,
    setActiveView,
    updatePropertyPrice,
    markMaintenanceComplete,
    sendAutomatedMessage
  } = useAppState();

  const renderView = () => {
    switch (activeView) {
      case 'dashboard':
        return (
          <Dashboard
            properties={properties}
            stats={stats}
            marketData={marketData}
            maintenanceAlerts={maintenanceAlerts}
            onPropertySelect={setSelectedProperty}
            onMarkMaintenanceComplete={markMaintenanceComplete}
          />
        );
      case 'properties':
        return (
          <PropertiesView
            properties={properties}
            selectedProperty={selectedProperty}
            onPropertySelect={setSelectedProperty}
          />
        );
      case 'pricing':
        return (
          <PricingView
            properties={properties}
            selectedProperty={selectedProperty}
            pricingData={pricingData}
            onPropertySelect={setSelectedProperty}
            onPriceUpdate={updatePropertyPrice}
          />
        );
      case 'maintenance':
        return (
          <MaintenanceView
            maintenanceAlerts={maintenanceAlerts}
            properties={properties}
            onMarkMaintenanceComplete={markMaintenanceComplete}
          />
        );
      case 'messages':
        return (
          <MessagesView
            messages={messages}
            properties={properties}
            onSendAutomatedMessage={sendAutomatedMessage}
          />
        );
      case 'analytics':
        return (
          <AnalyticsView
            properties={properties}
            marketData={marketData}
            stats={stats}
          />
        );
      default:
        return (
          <div className="flex items-center justify-center h-full">
            <div className="text-center">
              <h2 className="text-2xl font-bold text-dark-text-primary mb-2">
                Coming Soon
              </h2>
              <p className="text-dark-text-secondary">
                This feature is under development
              </p>
            </div>
          </div>
        );
    }
  };

  return (
    <div className="min-h-screen bg-dark-bg flex">
      <Sidebar 
        activeView={activeView} 
        onViewChange={setActiveView}
      />
      
      <div className="flex-1 flex flex-col min-w-0">
        <Header user={user} />
        
        <main className="flex-1 p-6 overflow-auto">
          <div className="max-w-screen-xl mx-auto">
            {renderView()}
          </div>
        </main>
      </div>
    </div>
  );
}

export default App;