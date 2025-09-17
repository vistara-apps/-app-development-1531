import { MessageThread } from './MessageThread';
import { Bot, Users, Send, Clock } from 'lucide-react';
import { useState } from 'react';

export function MessagesView({ 
  messages, 
  properties,
  onSendAutomatedMessage 
}) {
  const [selectedProperty, setSelectedProperty] = useState(properties[0]);
  
  const automatedCount = messages.filter(m => m.type === 'automated').length;
  const pendingCount = messages.filter(m => m.status === 'pending').length;
  const todayCount = messages.filter(m => {
    const today = new Date().toDateString();
    return new Date(m.timestamp).toDateString() === today;
  }).length;

  const handleSendMessage = (content) => {
    const messageTypes = {
      'check-in': 'Check-in Instructions',
      'booking': 'Booking Confirmation', 
      'follow-up': 'Post-Stay Follow-up'
    };
    
    let type = 'Custom Message';
    if (content.includes('check-in') || content.includes('code')) type = messageTypes['check-in'];
    else if (content.includes('booking') || content.includes('confirmation')) type = messageTypes['booking'];
    else if (content.includes('review') || content.includes('stay')) type = messageTypes['follow-up'];
    
    onSendAutomatedMessage(selectedProperty.propertyId, 'Guest', type, content);
  };

  return (
    <div className="space-y-6 animate-fade-in">
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-dark-text-primary mb-2">
          Guest Communication Hub
        </h1>
        <p className="text-dark-text-secondary">
          AI-powered automated messaging and guest support
        </p>
      </div>

      {/* Message Stats */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        <div className="metric-card">
          <div className="flex items-center gap-3 mb-4">
            <div className="w-10 h-10 bg-blue-500/20 rounded-lg flex items-center justify-center">
              <Send className="w-5 h-5 text-blue-400" />
            </div>
            <div>
              <p className="text-sm text-dark-text-secondary font-medium">Today's Messages</p>
            </div>
          </div>
          <p className="text-2xl font-bold text-blue-400">{todayCount}</p>
        </div>

        <div className="metric-card">
          <div className="flex items-center gap-3 mb-4">
            <div className="w-10 h-10 bg-accent/20 rounded-lg flex items-center justify-center">
              <Bot className="w-5 h-5 text-accent" />
            </div>
            <div>
              <p className="text-sm text-dark-text-secondary font-medium">AI Automated</p>
            </div>
          </div>
          <p className="text-2xl font-bold text-accent">{automatedCount}</p>
        </div>

        <div className="metric-card">
          <div className="flex items-center gap-3 mb-4">
            <div className="w-10 h-10 bg-orange-500/20 rounded-lg flex items-center justify-center">
              <Clock className="w-5 h-5 text-orange-400" />
            </div>
            <div>
              <p className="text-sm text-dark-text-secondary font-medium">Pending Response</p>
            </div>
          </div>
          <p className="text-2xl font-bold text-orange-400">{pendingCount}</p>
        </div>

        <div className="metric-card">
          <div className="flex items-center gap-3 mb-4">
            <div className="w-10 h-10 bg-green-500/20 rounded-lg flex items-center justify-center">
              <Users className="w-5 h-5 text-green-400" />
            </div>
            <div>
              <p className="text-sm text-dark-text-secondary font-medium">Total Threads</p>
            </div>
          </div>
          <p className="text-2xl font-bold text-green-400">{messages.length}</p>
        </div>
      </div>

      {/* AI Automation Settings */}
      <div className="card">
        <h3 className="text-lg font-semibold text-dark-text-primary mb-6">
          AI Automation Rules
        </h3>
        
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <span className="text-sm font-medium text-dark-text-primary">Booking Confirmations</span>
              <label className="relative inline-flex items-center cursor-pointer">
                <input type="checkbox" className="sr-only peer" defaultChecked />
                <div className="w-11 h-6 bg-dark-border peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-accent"></div>
              </label>
            </div>
            
            <div className="flex items-center justify-between">
              <span className="text-sm font-medium text-dark-text-primary">Check-in Instructions</span>
              <label className="relative inline-flex items-center cursor-pointer">
                <input type="checkbox" className="sr-only peer" defaultChecked />
                <div className="w-11 h-6 bg-dark-border peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-accent"></div>
              </label>
            </div>
            
            <div className="flex items-center justify-between">
              <span className="text-sm font-medium text-dark-text-primary">Post-stay Follow-ups</span>
              <label className="relative inline-flex items-center cursor-pointer">
                <input type="checkbox" className="sr-only peer" defaultChecked />
                <div className="w-11 h-6 bg-dark-border peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-accent"></div>
              </label>
            </div>
          </div>
          
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <span className="text-sm font-medium text-dark-text-primary">Emergency Responses</span>
              <label className="relative inline-flex items-center cursor-pointer">
                <input type="checkbox" className="sr-only peer" />
                <div className="w-11 h-6 bg-dark-border peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-accent"></div>
              </label>
            </div>
            
            <div className="flex items-center justify-between">
              <span className="text-sm font-medium text-dark-text-primary">Review Requests</span>
              <label className="relative inline-flex items-center cursor-pointer">
                <input type="checkbox" className="sr-only peer" defaultChecked />
                <div className="w-11 h-6 bg-dark-border peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-accent"></div>
              </label>
            </div>
            
            <div className="flex items-center justify-between">
              <span className="text-sm font-medium text-dark-text-primary">Local Recommendations</span>
              <label className="relative inline-flex items-center cursor-pointer">
                <input type="checkbox" className="sr-only peer" defaultChecked />
                <div className="w-11 h-6 bg-dark-border peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-accent"></div>
              </label>
            </div>
          </div>
          
          <div className="bg-accent/10 border border-accent/20 rounded-lg p-4">
            <div className="flex items-center gap-2 mb-2">
              <Bot className="w-5 h-5 text-accent" />
              <span className="font-medium text-accent">AI Status</span>
            </div>
            <p className="text-sm text-dark-text-secondary mb-3">
              Processing 95% of guest inquiries automatically with 4.8/5 satisfaction rating.
            </p>
            <div className="text-xs space-y-1">
              <div className="flex justify-between">
                <span className="text-dark-text-secondary">Response Time</span>
                <span className="text-accent font-medium">&lt; 30 seconds</span>
              </div>
              <div className="flex justify-between">
                <span className="text-dark-text-secondary">Accuracy</span>
                <span className="text-accent font-medium">95%</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Property Selection & Message Thread */}
      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
        <div className="space-y-4">
          <h3 className="text-lg font-semibold text-dark-text-primary">Properties</h3>
          {properties.map((property) => (
            <button
              key={property.propertyId}
              onClick={() => setSelectedProperty(property)}
              className={`w-full p-3 text-left rounded-lg transition-all ${
                selectedProperty?.propertyId === property.propertyId
                  ? 'bg-accent/20 border border-accent/30 text-accent'
                  : 'bg-dark-card hover:bg-dark-border text-dark-text-primary border border-dark-border'
              }`}
            >
              <p className="font-medium text-sm mb-1">{property.type}</p>
              <p className="text-xs opacity-75 line-clamp-2">{property.address}</p>
            </button>
          ))}
        </div>
        
        <div className="lg:col-span-3">
          {selectedProperty && (
            <MessageThread
              messages={messages.filter(m => m.propertyId === selectedProperty.propertyId)}
              onSendMessage={handleSendMessage}
            />
          )}
        </div>
      </div>
    </div>
  );
}