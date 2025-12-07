import { motion, AnimatePresence } from 'framer-motion';
import { useState, useEffect, useCallback } from 'react';
import { SlideLayout, SlideTitle, GlassCard } from '@/components/ui';
import { Play, Pause, RotateCcw, MessageSquare, ArrowDown, Clock, Zap } from 'lucide-react';

interface WebSocketMessage {
  id: number;
  direction: 'client' | 'server';
  type: string;
  payload: string;
  timestamp: number;
}

const messageSequence: Omit<WebSocketMessage, 'id' | 'timestamp'>[] = [
  { direction: 'client', type: 'HTTP Upgrade', payload: 'GET /ws HTTP/1.1\nUpgrade: websocket\nConnection: Upgrade\nSec-WebSocket-Key: dGhlIHNhbXBsZS...' },
  { direction: 'server', type: 'Upgrade Accept', payload: 'HTTP/1.1 101 Switching Protocols\nUpgrade: websocket\nConnection: Upgrade\nSec-WebSocket-Accept: s3pPL...' },
  { direction: 'client', type: 'Text Frame', payload: '{"type": "subscribe", "channel": "trades"}' },
  { direction: 'server', type: 'Text Frame', payload: '{"type": "subscribed", "channel": "trades"}' },
  { direction: 'server', type: 'Text Frame', payload: '{"type": "trade", "price": 45234.50, "qty": 0.5}' },
  { direction: 'server', type: 'Text Frame', payload: '{"type": "trade", "price": 45235.00, "qty": 1.2}' },
  { direction: 'client', type: 'Ping', payload: '(heartbeat)' },
  { direction: 'server', type: 'Pong', payload: '(heartbeat response)' },
  { direction: 'client', type: 'Close Frame', payload: 'status: 1000, reason: "done"' },
  { direction: 'server', type: 'Close Frame', payload: 'connection closed cleanly' },
];

const httpPollingCode = `// HTTP Polling - The Old Way
setInterval(async () => {
  const res = await fetch('/api/updates');
  const data = await res.json();
  updateUI(data);
}, 1000); // Request every second!

// Problems:
// - Wasted requests when no updates
// - Server load (N clients × requests/sec)
// - Latency = up to polling interval`;

const websocketCode = `// WebSocket - The Right Way
const ws = new WebSocket('wss://api.example.com');

ws.onopen = () => {
  ws.send(JSON.stringify({ subscribe: 'trades' }));
};

ws.onmessage = (event) => {
  const data = JSON.parse(event.data);
  updateUI(data); // Instant updates!
};

ws.onclose = () => console.log('Disconnected');
ws.onerror = (err) => console.error(err);`;

export default function Slide19({ isActive }: { isActive: boolean }) {
  const [messages, setMessages] = useState<WebSocketMessage[]>([]);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [connectionState, setConnectionState] = useState<'connecting' | 'open' | 'closed'>('connecting');

  const reset = useCallback(() => {
    setMessages([]);
    setCurrentIndex(0);
    setIsPlaying(false);
    setConnectionState('connecting');
  }, []);

  useEffect(() => {
    if (!isActive) reset();
  }, [isActive, reset]);

  useEffect(() => {
    if (isPlaying && currentIndex < messageSequence.length) {
      const timer = setTimeout(() => {
        const newMessage: WebSocketMessage = {
          ...messageSequence[currentIndex],
          id: currentIndex,
          timestamp: Date.now(),
        };
        
        setMessages(prev => [...prev, newMessage]);
        
        // Update connection state
        if (currentIndex === 1) setConnectionState('open');
        if (currentIndex === messageSequence.length - 1) setConnectionState('closed');
        
        setCurrentIndex(i => i + 1);
      }, 1000);
      return () => clearTimeout(timer);
    } else if (currentIndex >= messageSequence.length) {
      setIsPlaying(false);
    }
  }, [isPlaying, currentIndex]);

  return (
    <SlideLayout>
      <SlideTitle
        subtitle="Full-duplex communication over a single TCP connection"
      >
        WebSocket Protocol Deep Dive
      </SlideTitle>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 flex-1">
        {/* Message visualization */}
        <div className="lg:col-span-2">
          <GlassCard className="p-4 h-full">
            <div className="flex items-center justify-between mb-4">
              <h4 className="text-sm font-semibold flex items-center gap-2">
                <MessageSquare className="w-4 h-4 text-cyber-violet-400" />
                WebSocket Handshake & Communication
              </h4>
              
              <div className={`px-3 py-1 rounded-full text-xs font-medium ${
                connectionState === 'open' 
                  ? 'bg-matrix-green-500/20 text-matrix-green-400'
                  : connectionState === 'closed'
                  ? 'bg-red-500/20 text-red-400'
                  : 'bg-amber-500/20 text-amber-400'
              }`}>
                {connectionState.toUpperCase()}
              </div>
            </div>

            {/* Connection diagram */}
            <div className="relative">
              {/* Client/Server labels */}
              <div className="flex justify-between mb-2 px-8">
                <div className="text-sm font-semibold text-cyber-violet-400">Client</div>
                <div className="text-sm font-semibold text-matrix-green-400">Server</div>
              </div>
              
              {/* Vertical lines */}
              <div className="absolute left-8 top-8 bottom-0 w-0.5 bg-cyber-violet-400/30" />
              <div className="absolute right-8 top-8 bottom-0 w-0.5 bg-matrix-green-400/30" />
              
              {/* Messages */}
              <div className="space-y-2 min-h-[220px] max-h-[220px] overflow-y-auto px-4">
                <AnimatePresence>
                  {messages.map((msg, i) => (
                    <motion.div
                      key={msg.id}
                      initial={{ opacity: 0, y: -10 }}
                      animate={{ opacity: 1, y: 0 }}
                      className="flex items-center gap-2"
                    >
                      {msg.direction === 'client' ? (
                        <>
                          <div className="w-6 flex justify-center">
                            <div className="w-2 h-2 rounded-full bg-cyber-violet-400" />
                          </div>
                          <div className="flex-1 flex items-center">
                            <div className="flex-1 h-0.5 bg-gradient-to-r from-cyber-violet-400 to-matrix-green-400" />
                            <ArrowDown className="w-4 h-4 text-matrix-green-400 rotate-[-90deg]" />
                          </div>
                          <div className="w-6" />
                        </>
                      ) : (
                        <>
                          <div className="w-6" />
                          <div className="flex-1 flex items-center">
                            <ArrowDown className="w-4 h-4 text-cyber-violet-400 rotate-90" />
                            <div className="flex-1 h-0.5 bg-gradient-to-r from-matrix-green-400 to-cyber-violet-400" />
                          </div>
                          <div className="w-6 flex justify-center">
                            <div className="w-2 h-2 rounded-full bg-matrix-green-400" />
                          </div>
                        </>
                      )}
                    </motion.div>
                  ))}
                  {messages.length > 0 && (
                    <motion.div
                      key={`payload-${messages.length}`}
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      className="p-2 rounded-lg bg-black/30 text-xs font-mono overflow-hidden"
                    >
                      <div className="text-white/40 mb-1">
                        {messages[messages.length - 1].type}
                      </div>
                      <div className="text-matrix-green-400 truncate">
                        {messages[messages.length - 1].payload.split('\n')[0]}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            </div>

            {/* Controls */}
            <div className="flex gap-2 mt-4">
              <button
                onClick={() => setIsPlaying(!isPlaying)}
                disabled={currentIndex >= messageSequence.length}
                className="flex-1 py-2 rounded-lg bg-cyber-violet-500/20 hover:bg-cyber-violet-500/30 transition-colors flex items-center justify-center gap-2 disabled:opacity-50"
              >
                {isPlaying ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4" />}
                {isPlaying ? 'Pause' : 'Simulate'}
              </button>
              <button
                onClick={reset}
                className="px-4 py-2 rounded-lg bg-white/10 hover:bg-white/20 transition-colors"
              >
                <RotateCcw className="w-4 h-4" />
              </button>
            </div>
          </GlassCard>
        </div>

        {/* Comparison */}
        <GlassCard className="p-4">
          <h4 className="text-sm font-semibold mb-3">HTTP Polling vs WebSocket</h4>
          
          <div className="space-y-4">
            <div>
              <div className="flex items-center gap-2 text-xs text-red-400 mb-1">
                <Clock className="w-4 h-4" />
                HTTP Polling (Old)
              </div>
              <pre className="text-[9px] bg-black/30 p-2 rounded overflow-x-auto">
                <code className="text-white/70">{httpPollingCode}</code>
              </pre>
            </div>

            <div>
              <div className="flex items-center gap-2 text-xs text-matrix-green-400 mb-1">
                <Zap className="w-4 h-4" />
                WebSocket (Modern)
              </div>
              <pre className="text-[9px] bg-black/30 p-2 rounded overflow-x-auto">
                <code className="text-matrix-green-400">{websocketCode}</code>
              </pre>
            </div>
          </div>

          <div className="mt-4 p-2 rounded-lg bg-matrix-green-500/10 border border-matrix-green-500/30">
            <p className="text-xs text-white/70">
              <strong className="text-matrix-green-400">Latency:</strong> Polling ~500ms avg, 
              WebSocket ~10ms. That's <strong>50x faster</strong>!
            </p>
          </div>
        </GlassCard>
      </div>

      {/* Bottom insight */}
      <motion.div
        className="mt-4 p-3 rounded-xl bg-gradient-to-r from-cyber-violet-500/10 to-matrix-green-500/10 border border-white/10"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.5 }}
      >
        <p className="text-center text-sm">
          <span className="text-cyber-violet-400 font-semibold">Use WebSockets for:</span>{' '}
          Real-time apps, chat, live feeds, collaborative editing, gaming, notifications.
        </p>
      </motion.div>
    </SlideLayout>
  );
}
