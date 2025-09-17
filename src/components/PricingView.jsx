import { PricingChart } from './PricingChart';
import { PropertyCard } from './PropertyCard';
import { useState } from 'react';
import { Brain, TrendingUp, DollarSign, Target } from 'lucide-react';

export function PricingView({ 
  properties, 
  selectedProperty, 
  pricingData,
  onPropertySelect,
  onPriceUpdate 
}) {
  const [autoOptimize, setAutoOptimize] = useState(false);

  const optimizeAllPrices = () => {
    properties.forEach(property => {
      const recommendedPrice = pricingData[pricingData.length - 1]?.recommended || property.currentPrice;
      onPriceUpdate(property.propertyId, recommendedPrice);
    });
  };

  return (
    <div className="space-y-6 animate-fade-in">
      {/* Header */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold text-dark-text-primary mb-2">
            AI Dynamic Pricing
          </h1>
          <p className="text-dark-text-secondary">
            Maximize revenue with intelligent pricing optimization
          </p>
        </div>
        
        <div className="flex items-center gap-3">
          <label className="flex items-center gap-2">
            <input
              type="checkbox"
              checked={autoOptimize}
              onChange={(e) => setAutoOptimize(e.target.checked)}
              className="w-4 h-4 text-accent bg-dark-card border-dark-border rounded focus:ring-accent focus:ring-2"
            />
            <span className="text-sm text-dark-text-secondary">Auto-optimize</span>
          </label>
          
          <button 
            onClick={optimizeAllPrices}
            className="btn-primary flex items-center gap-2"
          >
            <Brain className="w-4 h-4" />
            Optimize All
          </button>
        </div>
      </div>

      {/* Key Metrics */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        <div className="metric-card">
          <div className="flex items-center gap-3 mb-4">
            <div className="w-10 h-10 bg-green-500/20 rounded-lg flex items-center justify-center">
              <DollarSign className="w-5 h-5 text-green-400" />
            </div>
            <div>
              <p className="text-sm text-dark-text-secondary font-medium">Revenue Potential</p>
            </div>
          </div>
          <p className="text-2xl font-bold text-green-400">+$2,450</p>
          <p className="text-xs text-dark-text-secondary">Monthly increase if optimized</p>
        </div>

        <div className="metric-card">
          <div className="flex items-center gap-3 mb-4">
            <div className="w-10 h-10 bg-blue-500/20 rounded-lg flex items-center justify-center">
              <TrendingUp className="w-5 h-5 text-blue-400" />
            </div>
            <div>
              <p className="text-sm text-dark-text-secondary font-medium">Price Changes</p>
            </div>
          </div>
          <p className="text-2xl font-bold text-blue-400">12</p>
          <p className="text-xs text-dark-text-secondary">AI recommendations this week</p>
        </div>

        <div className="metric-card">
          <div className="flex items-center gap-3 mb-4">
            <div className="w-10 h-10 bg-purple-500/20 rounded-lg flex items-center justify-center">
              <Target className="w-5 h-5 text-purple-400" />
            </div>
            <div>
              <p className="text-sm text-dark-text-secondary font-medium">Optimization Rate</p>
            </div>
          </div>
          <p className="text-2xl font-bold text-purple-400">94%</p>
          <p className="text-xs text-dark-text-secondary">AI accuracy vs market</p>
        </div>

        <div className="metric-card">
          <div className="flex items-center gap-3 mb-4">
            <div className="w-10 h-10 bg-orange-500/20 rounded-lg flex items-center justify-center">
              <Brain className="w-5 h-5 text-orange-400" />
            </div>
            <div>
              <p className="text-sm text-dark-text-secondary font-medium">Smart Adjustments</p>
            </div>
          </div>
          <p className="text-2xl font-bold text-orange-400">Real-time</p>
          <p className="text-xs text-dark-text-secondary">Market responsive pricing</p>
        </div>
      </div>

      {/* Property Selection */}
      <div className="card">
        <h3 className="text-lg font-semibold text-dark-text-primary mb-4">
          Select Property for Detailed Analysis
        </h3>
        
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
          {properties.map((property) => (
            <PropertyCard
              key={property.propertyId}
              property={property}
              variant="summary"
              isSelected={selectedProperty?.propertyId === property.propertyId}
              onClick={() => onPropertySelect(property)}
            />
          ))}
        </div>
      </div>

      {/* Pricing Chart */}
      {selectedProperty && (
        <PricingChart
          data={pricingData}
          property={selectedProperty}
          onPriceUpdate={onPriceUpdate}
        />
      )}

      {/* Market Insights */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="card">
          <h3 className="text-lg font-semibold text-dark-text-primary mb-4">
            Market Factors
          </h3>
          
          <div className="space-y-4">
            <div className="flex items-center justify-between p-3 bg-green-500/10 border border-green-500/20 rounded-lg">
              <div>
                <p className="font-medium text-green-400">Local Events Impact</p>
                <p className="text-sm text-dark-text-secondary">Music festival this weekend</p>
              </div>
              <span className="text-green-400 font-bold">+15%</span>
            </div>
            
            <div className="flex items-center justify-between p-3 bg-blue-500/10 border border-blue-500/20 rounded-lg">
              <div>
                <p className="font-medium text-blue-400">Seasonal Demand</p>
                <p className="text-sm text-dark-text-secondary">Winter tourism peak</p>
              </div>
              <span className="text-blue-400 font-bold">+8%</span>
            </div>
            
            <div className="flex items-center justify-between p-3 bg-orange-500/10 border border-orange-500/20 rounded-lg">
              <div>
                <p className="font-medium text-orange-400">Competitor Analysis</p>
                <p className="text-sm text-dark-text-secondary">Similar properties nearby</p>
              </div>
              <span className="text-orange-400 font-bold">+12%</span>
            </div>
          </div>
        </div>

        <div className="card">
          <h3 className="text-lg font-semibold text-dark-text-primary mb-4">
            Pricing Strategy
          </h3>
          
          <div className="space-y-4">
            <div className="p-4 bg-accent/10 border border-accent/20 rounded-lg">
              <div className="flex items-center gap-2 mb-2">
                <Brain className="w-5 h-5 text-accent" />
                <span className="font-medium text-accent">AI Recommendation</span>
              </div>
              <p className="text-sm text-dark-text-secondary mb-3">
                Increase weekend rates by 18% based on high demand and positive sentiment analysis.
              </p>
              <div className="flex gap-2">
                <span className="text-xs bg-accent/20 text-accent px-2 py-1 rounded-full">
                  High Confidence
                </span>
                <span className="text-xs bg-green-500/20 text-green-400 px-2 py-1 rounded-full">
                  +$180 Revenue
                </span>
              </div>
            </div>
            
            <div className="space-y-3">
              <div className="flex justify-between items-center">
                <span className="text-sm text-dark-text-secondary">Guest Sentiment Score</span>
                <span className="text-sm font-medium text-green-400">85% Positive</span>
              </div>
              
              <div className="flex justify-between items-center">
                <span className="text-sm text-dark-text-secondary">Market Position</span>
                <span className="text-sm font-medium text-blue-400">Premium Tier</span>
              </div>
              
              <div className="flex justify-between items-center">
                <span className="text-sm text-dark-text-secondary">Occupancy Target</span>
                <span className="text-sm font-medium text-purple-400">88-92%</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}