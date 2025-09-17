import { MetricCard } from './MetricCard';
import { PropertyCard } from './PropertyCard';
import { MaintenanceAlert } from './MaintenanceAlert';
import { 
  DollarSign, 
  Home, 
  Calendar, 
  Star,
  TrendingUp,
  Users,
  AlertTriangle
} from 'lucide-react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

export function Dashboard({ 
  properties, 
  stats, 
  marketData, 
  maintenanceAlerts,
  onPropertySelect,
  onMarkMaintenanceComplete 
}) {
  const urgentMaintenanceCount = maintenanceAlerts.filter(alert => 
    alert.priority === 'High' || new Date(alert.dueDate) <= new Date()
  ).length;

  return (
    <div className="space-y-6 animate-fade-in">
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-dark-text-primary mb-2">
          Dashboard Overview
        </h1>
        <p className="text-dark-text-secondary">
          Welcome back! Here's what's happening with your properties today.
        </p>
      </div>

      {/* Key Metrics */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        <MetricCard
          title="Total Revenue"
          value={stats.totalRevenue.toLocaleString()}
          prefix="$"
          change="+12.5%"
          trend="up"
          icon={DollarSign}
        />
        <MetricCard
          title="Avg Occupancy"
          value={stats.avgOccupancy.toFixed(1)}
          suffix="%"
          change="+5.2%"
          trend="up"
          icon={Home}
        />
        <MetricCard
          title="Total Bookings"
          value={stats.totalBookings}
          change="+18"
          trend="up"
          icon={Calendar}
        />
        <MetricCard
          title="Avg Rating"
          value={stats.avgRating.toFixed(1)}
          change="+0.2"
          trend="up"
          icon={Star}
        />
      </div>

      {/* Revenue Chart & Quick Actions */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2">
          <div className="card">
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-lg font-semibold text-dark-text-primary">
                Revenue Trends
              </h3>
              <div className="flex items-center gap-2 text-sm text-dark-text-secondary">
                <TrendingUp className="w-4 h-4" />
                Last 4 months
              </div>
            </div>
            
            <div className="h-64">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={marketData}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#374151" />
                  <XAxis 
                    dataKey="month" 
                    stroke="#9CA3AF"
                    fontSize={12}
                  />
                  <YAxis 
                    stroke="#9CA3AF"
                    fontSize={12}
                    tickFormatter={(value) => `$${(value / 1000).toFixed(0)}k`}
                  />
                  <Tooltip 
                    contentStyle={{ 
                      backgroundColor: '#1F2937', 
                      border: '1px solid #374151',
                      borderRadius: '8px',
                      color: '#F9FAFB'
                    }}
                    formatter={(value) => [`$${value.toLocaleString()}`, 'Revenue']}
                  />
                  <Bar 
                    dataKey="revenue" 
                    fill="url(#gradient)"
                    radius={[4, 4, 0, 0]}
                  />
                  <defs>
                    <linearGradient id="gradient" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="0%" stopColor="#8B5CF6" />
                      <stop offset="100%" stopColor="#3B82F6" />
                    </linearGradient>
                  </defs>
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>
        </div>

        <div className="space-y-6">
          {/* Quick Actions */}
          <div className="card">
            <h3 className="text-lg font-semibold text-dark-text-primary mb-4">
              Quick Actions
            </h3>
            <div className="space-y-3">
              <button className="w-full p-3 bg-accent/10 hover:bg-accent/20 border border-accent/30 text-accent rounded-lg text-left transition-colors">
                <div className="flex items-center gap-3">
                  <TrendingUp className="w-5 h-5" />
                  <div>
                    <p className="font-medium">Optimize All Pricing</p>
                    <p className="text-xs opacity-75">Apply AI recommendations</p>
                  </div>
                </div>
              </button>
              
              <button className="w-full p-3 bg-blue-500/10 hover:bg-blue-500/20 border border-blue-500/30 text-blue-400 rounded-lg text-left transition-colors">
                <div className="flex items-center gap-3">
                  <Users className="w-5 h-5" />
                  <div>
                    <p className="font-medium">Send Guest Messages</p>
                    <p className="text-xs opacity-75">Automated communication</p>
                  </div>
                </div>
              </button>
              
              <button className="w-full p-3 bg-orange-500/10 hover:bg-orange-500/20 border border-orange-500/30 text-orange-400 rounded-lg text-left transition-colors">
                <div className="flex items-center gap-3">
                  <AlertTriangle className="w-5 h-5" />
                  <div>
                    <p className="font-medium">Review Maintenance</p>
                    <p className="text-xs opacity-75">{urgentMaintenanceCount} urgent items</p>
                  </div>
                </div>
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Properties Overview */}
      <div>
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-xl font-semibold text-dark-text-primary">
            Your Properties
          </h2>
          <button className="btn-primary">
            Add New Property
          </button>
        </div>
        
        <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-6">
          {properties.map((property) => (
            <PropertyCard
              key={property.propertyId}
              property={property}
              variant="detailed"
              onClick={() => onPropertySelect(property)}
            />
          ))}
        </div>
      </div>

      {/* Recent Maintenance Alerts */}
      {maintenanceAlerts.length > 0 && (
        <div>
          <h2 className="text-xl font-semibold text-dark-text-primary mb-6">
            Maintenance Alerts
          </h2>
          
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {maintenanceAlerts.slice(0, 4).map((alert, index) => {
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
        </div>
      )}
    </div>
  );
}