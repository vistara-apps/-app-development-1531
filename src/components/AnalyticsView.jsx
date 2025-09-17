import { BarChart, Bar, LineChart, Line, PieChart, Pie, Cell, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Area, AreaChart } from 'recharts';
import { TrendingUp, Users, DollarSign, Star, Calendar } from 'lucide-react';

const COLORS = ['#8B5CF6', '#3B82F6', '#10B981', '#F59E0B', '#EF4444'];

export function AnalyticsView({ 
  properties, 
  marketData, 
  stats 
}) {
  // Generate additional analytics data
  const propertyPerformance = properties.map(property => ({
    name: property.address.split(',')[0],
    revenue: property.monthlyRevenue,
    occupancy: property.occupancyRate,
    rating: property.avgRating,
    bookings: property.recentBookings
  }));

  const typeDistribution = properties.reduce((acc, property) => {
    acc[property.type] = (acc[property.type] || 0) + 1;
    return acc;
  }, {});

  const pieData = Object.entries(typeDistribution).map(([type, count]) => ({
    name: type,
    value: count
  }));

  const monthlyTrends = [
    { month: 'Sep', occupancy: 78, avgPrice: 175, satisfaction: 4.6 },
    { month: 'Oct', occupancy: 85, avgPrice: 185, satisfaction: 4.7 },
    { month: 'Nov', occupancy: 92, avgPrice: 195, satisfaction: 4.8 },
    { month: 'Dec', occupancy: 88, avgPrice: 205, satisfaction: 4.9 },
    { month: 'Jan', occupancy: 90, avgPrice: 217, satisfaction: 4.8 }
  ];

  return (
    <div className="space-y-6 animate-fade-in">
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-dark-text-primary mb-2">
          Portfolio Analytics
        </h1>
        <p className="text-dark-text-secondary">
          Comprehensive insights and performance metrics for your properties
        </p>
      </div>

      {/* KPI Summary */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-6">
        <div className="metric-card">
          <div className="flex items-center gap-3 mb-4">
            <div className="w-10 h-10 bg-green-500/20 rounded-lg flex items-center justify-center">
              <DollarSign className="w-5 h-5 text-green-400" />
            </div>
            <div>
              <p className="text-sm text-dark-text-secondary font-medium">Total Revenue</p>
            </div>
          </div>
          <p className="text-2xl font-bold text-green-400">${stats.totalRevenue.toLocaleString()}</p>
          <p className="text-xs text-dark-text-secondary">Monthly</p>
        </div>

        <div className="metric-card">
          <div className="flex items-center gap-3 mb-4">
            <div className="w-10 h-10 bg-blue-500/20 rounded-lg flex items-center justify-center">
              <TrendingUp className="w-5 h-5 text-blue-400" />
            </div>
            <div>
              <p className="text-sm text-dark-text-secondary font-medium">Avg Occupancy</p>
            </div>
          </div>
          <p className="text-2xl font-bold text-blue-400">{stats.avgOccupancy.toFixed(1)}%</p>
          <p className="text-xs text-green-400">+5.2% vs last month</p>
        </div>

        <div className="metric-card">
          <div className="flex items-center gap-3 mb-4">
            <div className="w-10 h-10 bg-purple-500/20 rounded-lg flex items-center justify-center">
              <Calendar className="w-5 h-5 text-purple-400" />
            </div>
            <div>
              <p className="text-sm text-dark-text-secondary font-medium">Total Bookings</p>
            </div>
          </div>
          <p className="text-2xl font-bold text-purple-400">{stats.totalBookings}</p>
          <p className="text-xs text-green-400">+18 vs last month</p>
        </div>

        <div className="metric-card">
          <div className="flex items-center gap-3 mb-4">
            <div className="w-10 h-10 bg-yellow-500/20 rounded-lg flex items-center justify-center">
              <Star className="w-5 h-5 text-yellow-400" />
            </div>
            <div>
              <p className="text-sm text-dark-text-secondary font-medium">Avg Rating</p>
            </div>
          </div>
          <p className="text-2xl font-bold text-yellow-400">{stats.avgRating.toFixed(1)}</p>
          <p className="text-xs text-green-400">+0.2 vs last month</p>
        </div>

        <div className="metric-card">
          <div className="flex items-center gap-3 mb-4">
            <div className="w-10 h-10 bg-orange-500/20 rounded-lg flex items-center justify-center">
              <Users className="w-5 h-5 text-orange-400" />
            </div>
            <div>
              <p className="text-sm text-dark-text-secondary font-medium">Properties</p>
            </div>
          </div>
          <p className="text-2xl font-bold text-orange-400">{properties.length}</p>
          <p className="text-xs text-dark-text-secondary">Active listings</p>
        </div>
      </div>

      {/* Revenue & Occupancy Trends */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="card">
          <h3 className="text-lg font-semibold text-dark-text-primary mb-6">
            Revenue Trends
          </h3>
          
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={marketData}>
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
                <Area 
                  type="monotone" 
                  dataKey="revenue" 
                  stroke="#8B5CF6"
                  fill="url(#revenueGradient)"
                  strokeWidth={2}
                />
                <defs>
                  <linearGradient id="revenueGradient" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#8B5CF6" stopOpacity={0.3}/>
                    <stop offset="95%" stopColor="#8B5CF6" stopOpacity={0}/>
                  </linearGradient>
                </defs>
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="card">
          <h3 className="text-lg font-semibold text-dark-text-primary mb-6">
            Occupancy & Pricing Correlation
          </h3>
          
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={monthlyTrends}>
                <CartesianGrid strokeDasharray="3 3" stroke="#374151" />
                <XAxis 
                  dataKey="month" 
                  stroke="#9CA3AF"
                  fontSize={12}
                />
                <YAxis 
                  yAxisId="left"
                  stroke="#9CA3AF"
                  fontSize={12}
                  tickFormatter={(value) => `${value}%`}
                />
                <YAxis 
                  yAxisId="right"
                  orientation="right"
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
                />
                <Line 
                  yAxisId="left"
                  type="monotone" 
                  dataKey="occupancy" 
                  stroke="#3B82F6"
                  strokeWidth={3}
                  dot={{ fill: '#3B82F6', strokeWidth: 2, r: 5 }}
                  name="Occupancy %"
                />
                <Line 
                  yAxisId="right"
                  type="monotone" 
                  dataKey="avgPrice" 
                  stroke="#10B981"
                  strokeWidth={3}
                  dot={{ fill: '#10B981', strokeWidth: 2, r: 5 }}
                  name="Avg Price $"
                />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      {/* Property Performance & Distribution */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 card">
          <h3 className="text-lg font-semibold text-dark-text-primary mb-6">
            Property Performance Comparison
          </h3>
          
          <div className="h-80">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={propertyPerformance}>
                <CartesianGrid strokeDasharray="3 3" stroke="#374151" />
                <XAxis 
                  dataKey="name" 
                  stroke="#9CA3AF"
                  fontSize={11}
                  angle={-45}
                  textAnchor="end"
                  height={80}
                />
                <YAxis 
                  stroke="#9CA3AF"
                  fontSize={12}
                />
                <Tooltip 
                  contentStyle={{ 
                    backgroundColor: '#1F2937', 
                    border: '1px solid #374151',
                    borderRadius: '8px',
                    color: '#F9FAFB'
                  }}
                />
                <Bar 
                  dataKey="revenue" 
                  fill="#8B5CF6"
                  radius={[4, 4, 0, 0]}
                  name="Monthly Revenue ($)"
                />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="card">
          <h3 className="text-lg font-semibold text-dark-text-primary mb-6">
            Property Type Distribution
          </h3>
          
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={pieData}
                  cx="50%"
                  cy="50%"
                  innerRadius={40}
                  outerRadius={80}
                  paddingAngle={5}
                  dataKey="value"
                >
                  {pieData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip 
                  contentStyle={{ 
                    backgroundColor: '#1F2937', 
                    border: '1px solid #374151',
                    borderRadius: '8px',
                    color: '#F9FAFB'
                  }}
                />
              </PieChart>
            </ResponsiveContainer>
          </div>
          
          <div className="space-y-2">
            {pieData.map((entry, index) => (
              <div key={entry.name} className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <div 
                    className="w-3 h-3 rounded-full"
                    style={{ backgroundColor: COLORS[index % COLORS.length] }}
                  />
                  <span className="text-sm text-dark-text-primary">{entry.name}</span>
                </div>
                <span className="text-sm font-medium text-dark-text-secondary">
                  {entry.value} {entry.value === 1 ? 'property' : 'properties'}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Detailed Performance Table */}
      <div className="card">
        <h3 className="text-lg font-semibold text-dark-text-primary mb-6">
          Detailed Performance Metrics
        </h3>
        
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-dark-border">
                <th className="text-left py-3 px-4 font-medium text-dark-text-secondary">Property</th>
                <th className="text-left py-3 px-4 font-medium text-dark-text-secondary">Type</th>
                <th className="text-right py-3 px-4 font-medium text-dark-text-secondary">Monthly Revenue</th>
                <th className="text-right py-3 px-4 font-medium text-dark-text-secondary">Occupancy</th>
                <th className="text-right py-3 px-4 font-medium text-dark-text-secondary">Avg Rating</th>
                <th className="text-right py-3 px-4 font-medium text-dark-text-secondary">Bookings</th>
                <th className="text-right py-3 px-4 font-medium text-dark-text-secondary">Revenue/Night</th>
              </tr>
            </thead>
            <tbody>
              {properties.map((property) => (
                <tr key={property.propertyId} className="border-b border-dark-border/50 hover:bg-dark-card/50">
                  <td className="py-3 px-4">
                    <div>
                      <p className="font-medium text-dark-text-primary">{property.address.split(',')[0]}</p>
                      <p className="text-xs text-dark-text-secondary">{property.address.split(',').slice(1).join(',')}</p>
                    </div>
                  </td>
                  <td className="py-3 px-4 text-dark-text-secondary">{property.type}</td>
                  <td className="py-3 px-4 text-right font-medium text-green-400">
                    ${property.monthlyRevenue.toLocaleString()}
                  </td>
                  <td className="py-3 px-4 text-right">
                    <span className={`font-medium ${
                      property.occupancyRate >= 90 ? 'text-green-400' : 
                      property.occupancyRate >= 80 ? 'text-yellow-400' : 'text-red-400'
                    }`}>
                      {property.occupancyRate}%
                    </span>
                  </td>
                  <td className="py-3 px-4 text-right">
                    <div className="flex items-center justify-end gap-1">
                      <Star className="w-3 h-3 text-yellow-400 fill-current" />
                      <span className="font-medium text-dark-text-primary">{property.avgRating}</span>
                    </div>
                  </td>
                  <td className="py-3 px-4 text-right font-medium text-dark-text-primary">
                    {property.recentBookings}
                  </td>
                  <td className="py-3 px-4 text-right font-medium text-blue-400">
                    ${property.currentPrice}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}