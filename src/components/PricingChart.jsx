import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, ReferenceLine } from 'recharts';
import { TrendingUp, Brain, DollarSign } from 'lucide-react';

export function PricingChart({ data, property, onPriceUpdate }) {
  const currentPrice = property.currentPrice;
  const recommendedPrice = data[data.length - 1]?.recommended || currentPrice;
  const priceDiff = recommendedPrice - currentPrice;
  const diffPercentage = ((priceDiff / currentPrice) * 100).toFixed(1);

  const handleOptimizePrice = () => {
    onPriceUpdate(property.propertyId, recommendedPrice);
  };

  return (
    <div className="card">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h3 className="text-lg font-semibold text-dark-text-primary mb-1">
            AI-Powered Dynamic Pricing
          </h3>
          <p className="text-sm text-dark-text-secondary">
            Real-time optimization based on demand, events, and sentiment
          </p>
        </div>
        
        <button 
          onClick={handleOptimizePrice}
          className="btn-primary flex items-center gap-2"
        >
          <Brain className="w-4 h-4" />
          Apply AI Pricing
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
        <div className="bg-dark-card rounded-lg p-4">
          <div className="flex items-center gap-2 mb-2">
            <DollarSign className="w-4 h-4 text-blue-400" />
            <span className="text-sm text-dark-text-secondary">Current Price</span>
          </div>
          <p className="text-xl font-bold text-dark-text-primary">${currentPrice}</p>
        </div>
        
        <div className="bg-dark-card rounded-lg p-4">
          <div className="flex items-center gap-2 mb-2">
            <Brain className="w-4 h-4 text-accent" />
            <span className="text-sm text-dark-text-secondary">AI Recommended</span>
          </div>
          <p className="text-xl font-bold text-accent">${recommendedPrice}</p>
        </div>
        
        <div className="bg-dark-card rounded-lg p-4">
          <div className="flex items-center gap-2 mb-2">
            <TrendingUp className="w-4 h-4 text-green-400" />
            <span className="text-sm text-dark-text-secondary">Potential Increase</span>
          </div>
          <p className={`text-xl font-bold ${priceDiff >= 0 ? 'text-green-400' : 'text-red-400'}`}>
            {priceDiff >= 0 ? '+' : ''}${priceDiff} ({diffPercentage}%)
          </p>
        </div>
      </div>

      <div className="h-80">
        <ResponsiveContainer width="100%" height="100%">
          <LineChart data={data}>
            <CartesianGrid strokeDasharray="3 3" stroke="#374151" />
            <XAxis 
              dataKey="date" 
              stroke="#9CA3AF"
              fontSize={12}
              tickFormatter={(value) => new Date(value).toLocaleDateString('en', { month: 'short', day: 'numeric' })}
            />
            <YAxis 
              stroke="#9CA3AF"
              fontSize={12}
              tickFormatter={(value) => `$${value}`}
            />
            <Tooltip 
              contentStyle={{ 
                backgroundColor: '#1F2937', 
                border: '1px solid #374151',
                borderRadius: '8px',
                color: '#F9FAFB'
              }}
              labelFormatter={(value) => new Date(value).toLocaleDateString()}
              formatter={(value, name) => [`$${value}`, name === 'recommended' ? 'AI Recommended' : 'Current Price']}
            />
            <Line 
              type="monotone" 
              dataKey="current" 
              stroke="#3B82F6" 
              strokeWidth={2}
              dot={{ fill: '#3B82F6', strokeWidth: 2, r: 4 }}
              name="current"
            />
            <Line 
              type="monotone" 
              dataKey="recommended" 
              stroke="#8B5CF6" 
              strokeWidth={2}
              strokeDasharray="5 5"
              dot={{ fill: '#8B5CF6', strokeWidth: 2, r: 4 }}
              name="recommended"
            />
          </LineChart>
        </ResponsiveContainer>
      </div>

      <div className="mt-6 grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="bg-blue-500/10 border border-blue-500/20 rounded-lg p-4">
          <h4 className="font-medium text-blue-400 mb-2">Market Demand</h4>
          <p className="text-sm text-dark-text-secondary">High demand detected for this weekend due to local music festival</p>
        </div>
        
        <div className="bg-green-500/10 border border-green-500/20 rounded-lg p-4">
          <h4 className="font-medium text-green-400 mb-2">Guest Sentiment</h4>
          <p className="text-sm text-dark-text-secondary">Positive reviews (85% sentiment score) support premium pricing</p>
        </div>
        
        <div className="bg-purple-500/10 border border-purple-500/20 rounded-lg p-4">
          <h4 className="font-medium text-purple-400 mb-2">Competitor Analysis</h4>
          <p className="text-sm text-dark-text-secondary">Similar properties priced 12% higher in your area</p>
        </div>
      </div>
    </div>
  );
}