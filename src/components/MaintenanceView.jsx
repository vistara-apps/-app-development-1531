import { MaintenanceAlert } from './MaintenanceAlert';
import { Wrench, AlertTriangle, Calendar, DollarSign } from 'lucide-react';

export function MaintenanceView({ 
  maintenanceAlerts, 
  properties,
  onMarkMaintenanceComplete 
}) {
  const totalCost = maintenanceAlerts.reduce((sum, alert) => sum + alert.estimatedCost, 0);
  const urgentCount = maintenanceAlerts.filter(alert => alert.priority === 'High').length;
  const upcomingCount = maintenanceAlerts.filter(alert => {
    const daysUntil = Math.ceil((new Date(alert.dueDate) - new Date()) / (1000 * 60 * 60 * 24));
    return daysUntil <= 7 && daysUntil > 0;
  }).length;

  return (
    <div className="space-y-6 animate-fade-in">
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-dark-text-primary mb-2">
          Predictive Maintenance
        </h1>
        <p className="text-dark-text-secondary">
          AI-powered maintenance forecasting to prevent costly repairs
        </p>
      </div>

      {/* Summary Metrics */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        <div className="metric-card">
          <div className="flex items-center gap-3 mb-4">
            <div className="w-10 h-10 bg-red-500/20 rounded-lg flex items-center justify-center">
              <AlertTriangle className="w-5 h-5 text-red-400" />
            </div>
            <div>
              <p className="text-sm text-dark-text-secondary font-medium">Urgent Items</p>
            </div>
          </div>
          <p className="text-2xl font-bold text-red-400">{urgentCount}</p>
        </div>

        <div className="metric-card">
          <div className="flex items-center gap-3 mb-4">
            <div className="w-10 h-10 bg-orange-500/20 rounded-lg flex items-center justify-center">
              <Calendar className="w-5 h-5 text-orange-400" />
            </div>
            <div>
              <p className="text-sm text-dark-text-secondary font-medium">This Week</p>
            </div>
          </div>
          <p className="text-2xl font-bold text-orange-400">{upcomingCount}</p>
        </div>

        <div className="metric-card">
          <div className="flex items-center gap-3 mb-4">
            <div className="w-10 h-10 bg-blue-500/20 rounded-lg flex items-center justify-center">
              <Wrench className="w-5 h-5 text-blue-400" />
            </div>
            <div>
              <p className="text-sm text-dark-text-secondary font-medium">Total Tasks</p>
            </div>
          </div>
          <p className="text-2xl font-bold text-blue-400">{maintenanceAlerts.length}</p>
        </div>

        <div className="metric-card">
          <div className="flex items-center gap-3 mb-4">
            <div className="w-10 h-10 bg-green-500/20 rounded-lg flex items-center justify-center">
              <DollarSign className="w-5 h-5 text-green-400" />
            </div>
            <div>
              <p className="text-sm text-dark-text-secondary font-medium">Estimated Cost</p>
            </div>
          </div>
          <p className="text-2xl font-bold text-green-400">${totalCost}</p>
        </div>
      </div>

      {/* AI Insights */}
      <div className="card">
        <h3 className="text-lg font-semibold text-dark-text-primary mb-4">
          AI Maintenance Insights
        </h3>
        
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
          <div className="bg-blue-500/10 border border-blue-500/20 rounded-lg p-4">
            <h4 className="font-medium text-blue-400 mb-2">Cost Savings</h4>
            <p className="text-sm text-dark-text-secondary">
              Predictive maintenance can save up to $1,200 in emergency repairs this quarter
            </p>
          </div>
          
          <div className="bg-green-500/10 border border-green-500/20 rounded-lg p-4">
            <h4 className="font-medium text-green-400 mb-2">Efficiency Boost</h4>
            <p className="text-sm text-dark-text-secondary">
              Scheduled maintenance reduces guest disruptions by 75%
            </p>
          </div>
          
          <div className="bg-purple-500/10 border border-purple-500/20 rounded-lg p-4">
            <h4 className="font-medium text-purple-400 mb-2">Pattern Analysis</h4>
            <p className="text-sm text-dark-text-secondary">
              HVAC systems typically need attention every 90 days based on usage data
            </p>
          </div>
        </div>
      </div>

      {/* Maintenance Tasks */}
      <div>
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-xl font-semibold text-dark-text-primary">
            Maintenance Schedule
          </h2>
          <button className="btn-primary">
            Schedule New Task
          </button>
        </div>
        
        <div className="space-y-4">
          {maintenanceAlerts.map((alert, index) => {
            const property = properties.find(p => p.propertyId === alert.propertyId);
            return (
              <MaintenanceAlert
                key={index}
                alert={alert}
                property={property}
                onMarkComplete={() => onMarkMaintenanceComplete(index)}
              />
            );
          })}
        </div>

        {maintenanceAlerts.length === 0 && (
          <div className="text-center py-12">
            <div className="w-16 h-16 bg-dark-card rounded-full flex items-center justify-center mx-auto mb-4">
              <Wrench className="w-8 h-8 text-dark-text-secondary" />
            </div>
            <h3 className="text-lg font-medium text-dark-text-primary mb-2">
              All caught up!
            </h3>
            <p className="text-dark-text-secondary">
              No maintenance tasks scheduled at the moment
            </p>
          </div>
        )}
      </div>

      {/* Preventive Schedule */}
      <div className="card">
        <h3 className="text-lg font-semibold text-dark-text-primary mb-6">
          Preventive Maintenance Schedule
        </h3>
        
        <div className="space-y-4">
          <div className="flex items-center justify-between p-4 bg-dark-card rounded-lg">
            <div className="flex items-center gap-3">
              <div className="w-3 h-3 bg-blue-400 rounded-full"></div>
              <div>
                <p className="font-medium text-dark-text-primary">HVAC Filter Replacement</p>
                <p className="text-sm text-dark-text-secondary">Every 3 months</p>
              </div>
            </div>
            <span className="text-sm text-blue-400 font-medium">Next: Mar 15</span>
          </div>
          
          <div className="flex items-center justify-between p-4 bg-dark-card rounded-lg">
            <div className="flex items-center gap-3">
              <div className="w-3 h-3 bg-green-400 rounded-full"></div>
              <div>
                <p className="font-medium text-dark-text-primary">Smoke Detector Testing</p>
                <p className="text-sm text-dark-text-secondary">Every 6 months</p>
              </div>
            </div>
            <span className="text-sm text-green-400 font-medium">Next: Apr 1</span>
          </div>
          
          <div className="flex items-center justify-between p-4 bg-dark-card rounded-lg">
            <div className="flex items-center gap-3">
              <div className="w-3 h-3 bg-purple-400 rounded-full"></div>
              <div>
                <p className="font-medium text-dark-text-primary">Deep Cleaning Service</p>
                <p className="text-sm text-dark-text-secondary">Monthly</p>
              </div>
            </div>
            <span className="text-sm text-purple-400 font-medium">Next: Feb 28</span>
          </div>
        </div>
      </div>
    </div>
  );
}