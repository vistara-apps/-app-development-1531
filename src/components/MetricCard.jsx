import { TrendingUp, TrendingDown } from 'lucide-react';

export function MetricCard({ 
  title, 
  value, 
  change, 
  trend = 'up', 
  icon: Icon,
  prefix = '',
  suffix = '',
  className = ''
}) {
  const isPositive = trend === 'up';
  
  return (
    <div className={`metric-card animate-fade-in ${className}`}>
      <div className="flex items-start justify-between mb-4">
        <div className="flex items-center gap-3">
          {Icon && (
            <div className="w-10 h-10 bg-gradient-to-br from-accent/20 to-primary/20 rounded-lg flex items-center justify-center">
              <Icon className="w-5 h-5 text-accent" />
            </div>
          )}
          <div>
            <p className="text-sm text-dark-text-secondary font-medium">{title}</p>
          </div>
        </div>
        {change && (
          <div className={`flex items-center gap-1 px-2 py-1 rounded-full text-xs font-medium ${
            isPositive 
              ? 'bg-green-500/20 text-green-400' 
              : 'bg-red-500/20 text-red-400'
          }`}>
            {isPositive ? <TrendingUp className="w-3 h-3" /> : <TrendingDown className="w-3 h-3" />}
            {change}
          </div>
        )}
      </div>
      
      <div className="space-y-1">
        <p className="text-2xl font-bold text-dark-text-primary">
          {prefix}{value}{suffix}
        </p>
      </div>
    </div>
  );
}