import { 
  Home, 
  Building2, 
  TrendingUp, 
  Wrench, 
  MessageSquare, 
  Settings,
  BarChart3
} from 'lucide-react';

const menuItems = [
  { id: 'dashboard', label: 'Dashboard', icon: Home },
  { id: 'properties', label: 'Properties', icon: Building2 },
  { id: 'pricing', label: 'AI Pricing', icon: TrendingUp },
  { id: 'maintenance', label: 'Maintenance', icon: Wrench },
  { id: 'messages', label: 'Messages', icon: MessageSquare },
  { id: 'analytics', label: 'Analytics', icon: BarChart3 },
  { id: 'settings', label: 'Settings', icon: Settings }
];

export function Sidebar({ activeView, onViewChange, className = '' }) {
  return (
    <div className={`w-64 bg-dark-surface border-r border-dark-border flex-shrink-0 ${className}`}>
      <div className="p-6">
        <div className="flex items-center gap-3 mb-8">
          <div className="w-8 h-8 bg-gradient-to-br from-accent to-primary rounded-lg flex items-center justify-center">
            <Home className="w-4 h-4 text-white" />
          </div>
          <div>
            <h1 className="text-lg font-bold text-dark-text-primary">RentAI Pro</h1>
            <p className="text-xs text-dark-text-secondary">AI Property Management</p>
          </div>
        </div>
        
        <nav className="space-y-2">
          {menuItems.map((item) => {
            const Icon = item.icon;
            const isActive = activeView === item.id;
            return (
              <button
                key={item.id}
                onClick={() => onViewChange(item.id)}
                className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg text-left transition-all ${
                  isActive 
                    ? 'bg-gradient-to-r from-accent/20 to-primary/20 text-dark-text-primary border border-accent/30' 
                    : 'text-dark-text-secondary hover:text-dark-text-primary hover:bg-dark-card'
                }`}
              >
                <Icon className="w-5 h-5" />
                <span className="font-medium">{item.label}</span>
              </button>
            );
          })}
        </nav>
      </div>
    </div>
  );
}