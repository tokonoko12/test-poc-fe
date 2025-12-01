import React, { useState, useRef, useEffect } from 'react';
import { X, Send, Sparkles, Loader2, PlayCircle } from 'lucide-react';
import { getAIRecommendations } from '../services/geminiService';
import { Movie } from '../types';

interface AIChatProps {
  isOpen: boolean;
  onClose: () => void;
  onMovieSelect: (movie: Movie) => void;
}

interface Message {
  role: 'user' | 'model';
  content: string;
  recommendations?: Partial<Movie>[];
}

export const AIChat: React.FC<AIChatProps> = ({ isOpen, onClose, onMovieSelect }) => {
  const [query, setQuery] = useState('');
  const [messages, setMessages] = useState<Message[]>([
    { role: 'model', content: "Hi! I'm your AI concierge. Tell me what you're in the mood for (e.g., 'Cyberpunk thrillers from the 90s' or 'Something like Interstellar')." }
  ]);
  const [isLoading, setIsLoading] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!query.trim()) return;

    const userMsg: Message = { role: 'user', content: query };
    setMessages(prev => [...prev, userMsg]);
    setQuery('');
    setIsLoading(true);

    const recs = await getAIRecommendations(userMsg.content);
    
    const aiMsg: Message = {
      role: 'model',
      content: recs.length > 0 ? "Here are some top picks for you:" : "I couldn't find exact matches, but try searching for a different genre.",
      recommendations: recs
    };

    setIsLoading(false);
    setMessages(prev => [...prev, aiMsg]);
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-[60] flex justify-end">
      {/* Backdrop */}
      <div className="absolute inset-0 bg-black/60 backdrop-blur-sm transition-opacity" onClick={onClose} />

      {/* Sidebar */}
      <div className="relative w-full max-w-md bg-surface h-full shadow-2xl flex flex-col border-l border-gray-800 animate-slide-in-right">
        {/* Header */}
        <div className="p-4 border-b border-gray-800 flex items-center justify-between bg-black/50">
          <div className="flex items-center gap-2">
            <Sparkles className="w-5 h-5 text-accent" />
            <h2 className="font-bold text-white tracking-wide">Mux AI</h2>
          </div>
          <button onClick={onClose} className="p-2 hover:bg-gray-800 rounded-full transition-colors">
            <X className="w-5 h-5 text-gray-400" />
          </button>
        </div>

        {/* Messages */}
        <div className="flex-1 overflow-y-auto p-4 space-y-4 custom-scrollbar">
          {messages.map((msg, idx) => (
            <div key={idx} className={`flex flex-col ${msg.role === 'user' ? 'items-end' : 'items-start'}`}>
              <div className={`max-w-[85%] rounded-2xl px-4 py-3 ${
                msg.role === 'user' 
                  ? 'bg-accent text-white rounded-br-none' 
                  : 'bg-gray-800 text-gray-200 rounded-bl-none'
              }`}>
                <p className="text-sm leading-relaxed">{msg.content}</p>
              </div>

              {/* Recommendations List */}
              {msg.recommendations && (
                <div className="mt-3 w-full space-y-2">
                  {msg.recommendations.map((rec) => (
                    <div 
                      key={rec.id}
                      onClick={() => onMovieSelect(rec as Movie)}
                      className="flex gap-3 p-2 bg-black/40 rounded-lg hover:bg-gray-800 border border-gray-800 transition-colors cursor-pointer group"
                    >
                      <img src={rec.thumbnailUrl} className="w-12 h-16 object-cover rounded bg-gray-700" alt={rec.title} />
                      <div className="flex-1 min-w-0">
                        <h4 className="font-bold text-sm text-white truncate group-hover:text-accent">{rec.title}</h4>
                        <p className="text-xs text-gray-400 mt-0.5 line-clamp-2">{rec.description}</p>
                        <div className="flex items-center mt-1 text-xs text-yellow-500">
                           <StarRating rating={rec.rating || 0} />
                        </div>
                      </div>
                      <div className="flex items-center px-2">
                          <PlayCircle className="w-5 h-5 text-gray-500 group-hover:text-white" />
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          ))}
          {isLoading && (
            <div className="flex items-start">
              <div className="bg-gray-800 rounded-2xl rounded-bl-none px-4 py-3 flex items-center gap-2">
                <Loader2 className="w-4 h-4 animate-spin text-accent" />
                <span className="text-sm text-gray-400">Thinking...</span>
              </div>
            </div>
          )}
          <div ref={messagesEndRef} />
        </div>

        {/* Input */}
        <form onSubmit={handleSubmit} className="p-4 border-t border-gray-800 bg-black/50">
          <div className="relative">
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Ask for recommendations..."
              className="w-full bg-gray-900 text-white pl-4 pr-12 py-3 rounded-xl border border-gray-700 focus:outline-none focus:border-accent focus:ring-1 focus:ring-accent placeholder-gray-500 transition-all"
            />
            <button 
              type="submit" 
              disabled={isLoading || !query.trim()}
              className="absolute right-2 top-1/2 -translate-y-1/2 p-2 bg-accent text-white rounded-lg hover:bg-purple-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
            >
              <Send className="w-4 h-4" />
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

const StarRating = ({ rating }: { rating: number }) => (
    <div className="flex gap-0.5">
        {[...Array(5)].map((_, i) => (
            <span key={i} className={i < Math.round(rating / 2) ? "opacity-100" : "opacity-30"}>★</span>
        ))}
    </div>
)