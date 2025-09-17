import { MapPin, Star, Calendar, DollarSign, Users } from 'lucide-react';

export function PropertyCard({ 
  property, 
  onClick, 
  isSelected = false,
  variant = 'summary' 
}) {
  const {
    address,
    type,
    bedrooms,
    bathrooms,
    currentPrice,
    occupancyRate,
    monthlyRevenue,
    avgRating,
    recentBookings,
    nextMaintenance,
    maintenanceDue
  } = property;

  return (
    <div 
      className={`card cursor-pointer transition-all hover:border-accent/50 ${
        isSelected ? 'border-accent bg-accent/5' : ''
      }`}
      onClick={onClick}
    >
      <div className="flex items-start justify-between mb-4">
        <div className="flex-1">
          <div className="flex items-center gap-2 mb-2">
            <MapPin className="w-4 h-4 text-dark-text-secondary" />
            <h3 className="font-semibold text-dark-text-primary">{address}</h3>
          </div>
          <p className="text-sm text-dark-text-secondary">
            {type} • {bedrooms}BR/{bathrooms}BA
          </p>
        </div>
        
        <div className="flex items-center gap-1 text-sm">
          <Star className="w-4 h-4 text-yellow-400 fill-current" />
          <span className="text-dark-text-primary font-medium">{avgRating}</span>
        </div>
      </div>

      {variant === 'detailed' && (
        <div className="grid grid-cols-2 gap-4 mb-4">
          <div className="space-y-3">
            <div className="flex items-center gap-2">
              <DollarSign className="w-4 h-4 text-green-400" />
              <div>
                <p className="text-xs text-dark-text-secondary">Current Rate</p>
                <p className="font-semibold text-dark-text-primary">${currentPrice}/night</p>
              </div>
            </div>
            
            <div className="flex items-center gap-2">
              <Users className="w-4 h-4 text-blue-400" />
              <div>
                <p className="text-xs text-dark-text-secondary">Recent Bookings</p>
                <p className="font-semibold text-dark-text-primary">{recentBookings}</p>
              </div>
            </div>
          </div>
          
          <div className="space-y-3">
            <div>
              <p className="text-xs text-dark-text-secondary">Occupancy Rate</p>
              <div className="flex items-center gap-2">
                <div className="flex-1 bg-dark-bg rounded-full h-2">
                  <div 
                    className="h-2 bg-gradient-to-r from-accent to-primary rounded-full"
                    style={{ width: `${occupancyRate}%` }}
                  />
                </div>
                <span className="text-sm font-medium text-dark-text-primary">{occupancyRate}%</span>
              </div>
            </div>
            
            <div>
              <p className="text-xs text-dark-text-secondary">Monthly Revenue</p>
              <p className="font-semibold text-green-400">${monthlyRevenue.toLocaleString()}</p>
            </div>
          </div>
        </div>
      )}

      {nextMaintenance && (
        <div className="mt-4 p-3 bg-orange-500/10 border border-orange-500/20 rounded-lg">
          <div className="flex items-center gap-2">
            <Calendar className="w-4 h-4 text-orange-400" />
            <div>
              <p className="text-sm font-medium text-orange-400">Upcoming Maintenance</p>
              <p className="text-xs text-dark-text-secondary">{nextMaintenance} - Due {new Date(maintenanceDue).toLocaleDateString()}</p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}