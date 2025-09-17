import { Bell, User, Search } from 'lucide-react';

export function Header({ user, notifications = 3 }) {
  return (
    <header className="h-16 bg-dark-surface border-b border-dark-border flex items-center justify-between px-6">
      <div className="flex items-center gap-4 flex-1">
        <div className="relative max-w-md flex-1">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-dark-text-secondary w-4 h-4" />
          <input
            type="text"
            placeholder="Search properties, guests, or messages..."
            className="w-full pl-10 pr-4 py-2 bg-dark-card border border-dark-border rounded-lg text-dark-text-primary placeholder-dark-text-secondary focus:outline-none focus:ring-2 focus:ring-accent/50"
          />
        </div>
      </div>
      
      <div className="flex items-center gap-4">
        <button className="relative p-2 hover:bg-dark-card rounded-lg transition-colors">
          <Bell className="w-5 h-5 text-dark-text-secondary" />
          {notifications > 0 && (
            <span className="absolute -top-1 -right-1 w-5 h-5 bg-accent text-white text-xs rounded-full flex items-center justify-center">
              {notifications}
            </span>
          )}
        </button>
        
        <div className="flex items-center gap-3 pl-4 border-l border-dark-border">
          <div className="text-right">
            <p className="text-sm font-medium text-dark-text-primary">{user.email}</p>
            <p className="text-xs text-dark-text-secondary">{user.subscriptionTier} Plan</p>
          </div>
          <div className="w-8 h-8 bg-gradient-to-br from-accent to-primary rounded-full flex items-center justify-center">
            <User className="w-4 h-4 text-white" />
          </div>
        </div>
      </div>
    </header>
  );
}