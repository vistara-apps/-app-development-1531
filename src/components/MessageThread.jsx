import { Send, Bot, User, Clock } from 'lucide-react';
import { useState } from 'react';
import { formatDistanceToNow } from 'date-fns';

export function MessageThread({ 
  messages, 
  onSendMessage,
  className = '' 
}) {
  const [newMessage, setNewMessage] = useState('');

  const handleSend = () => {
    if (newMessage.trim()) {
      onSendMessage(newMessage);
      setNewMessage('');
    }
  };

  const handleKeyPress = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  return (
    <div className={`card ${className}`}>
      <div className="flex items-center justify-between mb-6">
        <h3 className="text-lg font-semibold text-dark-text-primary">
          Guest Messages
        </h3>
        <div className="flex items-center gap-2">
          <span className="text-xs bg-accent/20 text-accent px-2 py-1 rounded-full font-medium">
            AI Automated
          </span>
        </div>
      </div>

      <div className="space-y-4 mb-6 max-h-96 overflow-y-auto">
        {messages.map((message) => (
          <div key={message.id} className="space-y-2">
            <div className="flex items-start gap-3">
              <div className={`w-8 h-8 rounded-full flex items-center justify-center ${
                message.type === 'automated' 
                  ? 'bg-accent/20 text-accent' 
                  : 'bg-blue-500/20 text-blue-400'
              }`}>
                {message.type === 'automated' ? <Bot className="w-4 h-4" /> : <User className="w-4 h-4" />}
              </div>
              
              <div className="flex-1">
                <div className="flex items-center gap-2 mb-1">
                  <span className="font-medium text-dark-text-primary">
                    {message.type === 'automated' ? 'RentAI Assistant' : message.guestName}
                  </span>
                  <div className="flex items-center gap-1 text-xs text-dark-text-secondary">
                    <Clock className="w-3 h-3" />
                    {formatDistanceToNow(new Date(message.timestamp), { addSuffix: true })}
                  </div>
                </div>
                
                <div className={`p-3 rounded-lg ${
                  message.type === 'automated'
                    ? 'bg-accent/10 border border-accent/20'
                    : 'bg-dark-card border border-dark-border'
                }`}>
                  <p className="text-sm font-medium text-dark-text-primary mb-1">
                    {message.subject}
                  </p>
                  <p className="text-sm text-dark-text-secondary">
                    {message.content}
                  </p>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>

      <div className="border-t border-dark-border pt-4">
        <div className="flex gap-3">
          <textarea
            value={newMessage}
            onChange={(e) => setNewMessage(e.target.value)}
            onKeyPress={handleKeyPress}
            placeholder="Type a message or let AI handle guest communications..."
            className="flex-1 p-3 bg-dark-card border border-dark-border rounded-lg text-dark-text-primary placeholder-dark-text-secondary resize-none focus:outline-none focus:ring-2 focus:ring-accent/50"
            rows={3}
          />
          <button
            onClick={handleSend}
            disabled={!newMessage.trim()}
            className="px-4 py-2 bg-accent hover:bg-accent/80 disabled:bg-dark-border disabled:text-dark-text-secondary text-white rounded-lg transition-colors"
          >
            <Send className="w-4 h-4" />
          </button>
        </div>
        
        <div className="mt-3 flex flex-wrap gap-2">
          <button 
            onClick={() => setNewMessage('Thank you for your booking! Check-in instructions will be sent 24 hours before arrival.')}
            className="text-xs px-3 py-1 bg-dark-card hover:bg-accent/20 text-dark-text-secondary hover:text-accent border border-dark-border hover:border-accent/30 rounded-full transition-colors"
          >
            Booking Confirmation
          </button>
          <button 
            onClick={() => setNewMessage('Your check-in code is ready! Please arrive after 3 PM. WiFi details included.')}
            className="text-xs px-3 py-1 bg-dark-card hover:bg-accent/20 text-dark-text-secondary hover:text-accent border border-dark-border hover:border-accent/30 rounded-full transition-colors"
          >
            Check-in Instructions
          </button>
          <button 
            onClick={() => setNewMessage('Hope you enjoyed your stay! Please leave a review and let us know how we can improve.')}
            className="text-xs px-3 py-1 bg-dark-card hover:bg-accent/20 text-dark-text-secondary hover:text-accent border border-dark-border hover:border-accent/30 rounded-full transition-colors"
          >
            Post-Stay Follow-up
          </button>
        </div>
      </div>
    </div>
  );
}