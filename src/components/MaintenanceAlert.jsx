import { AlertTriangle, CheckCircle, Clock, Wrench } from 'lucide-react';

const priorityConfig = {
  High: { color: 'text-red-400', bg: 'bg-red-500/10', border: 'border-red-500/20', icon: AlertTriangle },
  Medium: { color: 'text-orange-400', bg: 'bg-orange-500/10', border: 'border-orange-500/20', icon: Clock },
  Low: { color: 'text-blue-400', bg: 'bg-blue-500/10', border: 'border-blue-500/20', icon: Wrench }
};

export function MaintenanceAlert({ 
  alert, 
  property, 
  onMarkComplete,
  className = '' 
}) {
  const config = priorityConfig[alert.priority] || priorityConfig.Medium;
  const Icon = config.icon;

  const daysUntilDue = Math.ceil((new Date(alert.dueDate) - new Date()) / (1000 * 60 * 60 * 24));
  const isOverdue = daysUntilDue < 0;
  const isUrgent = daysUntilDue <= 7;

  return (
    <div className={`card ${config.bg} ${config.border} border ${className}`}>
      <div className="flex items-start justify-between mb-4">
        <div className="flex items-start gap-3">
          <div className={`w-10 h-10 ${config.bg} rounded-lg flex items-center justify-center`}>
            <Icon className={`w-5 h-5 ${config.color}`} />
          </div>
          <div className="flex-1">
            <h4 className="font-semibold text-dark-text-primary mb-1">
              {alert.description}
            </h4>
            <p className="text-sm text-dark-text-secondary mb-2">
              {property?.address || 'Property'}
            </p>
            <div className="flex items-center gap-4 text-sm">
              <span className={`font-medium ${config.color}`}>
                {alert.priority} Priority
              </span>
              <span className="text-dark-text-secondary">
                Type: {alert.type}
              </span>
            </div>
          </div>
        </div>
        
        <div className="text-right">
          <p className="text-lg font-bold text-dark-text-primary">
            ${alert.estimatedCost}
          </p>
          <p className="text-xs text-dark-text-secondary">Estimated cost</p>
        </div>
      </div>

      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <Clock className="w-4 h-4 text-dark-text-secondary" />
          <span className={`text-sm font-medium ${
            isOverdue ? 'text-red-400' : isUrgent ? 'text-orange-400' : 'text-dark-text-secondary'
          }`}>
            {isOverdue 
              ? `Overdue by ${Math.abs(daysUntilDue)} days`
              : daysUntilDue === 0 
                ? 'Due today'
                : `Due in ${daysUntilDue} days`
            }
          </span>
        </div>
        
        <button
          onClick={onMarkComplete}
          className="flex items-center gap-2 px-3 py-1.5 bg-green-500/20 hover:bg-green-500/30 text-green-400 rounded-lg text-sm font-medium transition-colors"
        >
          <CheckCircle className="w-4 h-4" />
          Mark Complete
        </button>
      </div>

      {alert.type === 'Predictive' && (
        <div className="mt-4 p-3 bg-accent/10 border border-accent/20 rounded-lg">
          <div className="flex items-center gap-2">
            <span className="text-xs bg-accent/20 text-accent px-2 py-1 rounded-full font-medium">
              AI Prediction
            </span>
            <p className="text-sm text-dark-text-secondary">
              Based on usage patterns and similar properties
            </p>
          </div>
        </div>
      )}
    </div>
  );
}