import { motion } from 'framer-motion';
import { useState, useEffect } from 'react';
import { SlideLayout, SlideTitle, GlassCard, CodeBlock } from '@/components/ui';
import { Radio, Zap, MessageSquare, ArrowRight, Clock, Users } from 'lucide-react';

const websocketCode = `// WebSocket Real-Time Communication

// Server: Node.js with ws library
import { WebSocketServer, WebSocket } from 'ws';

const wss = new WebSocketServer({ port: 8080 });

// Connection management
const clients = new Map<string, WebSocket>();
const rooms = new Map<string, Set<string>>();

wss.on('connection', (ws, req) => {
  const userId = authenticateFromHeaders(req.headers);
  clients.set(userId, ws);
  
  ws.on('message', (data) => {
    const message = JSON.parse(data.toString());
    
    switch (message.type) {
      case 'join_room':
        joinRoom(userId, message.roomId);
        break;
      
      case 'chat_message':
        broadcastToRoom(message.roomId, {
          type: 'new_message',
          userId,
          content: message.content,
          timestamp: Date.now(),
        });
        break;
      
      case 'typing':
        broadcastToRoom(message.roomId, {
          type: 'user_typing',
          userId,
        }, [userId]); // Exclude sender
        break;
    }
  });
  
  ws.on('close', () => {
    clients.delete(userId);
    leaveAllRooms(userId);
    broadcastPresence(userId, 'offline');
  });
  
  // Heartbeat for connection health
  ws.isAlive = true;
  ws.on('pong', () => { ws.isAlive = true; });
});

// Heartbeat interval
setInterval(() => {
  wss.clients.forEach((ws) => {
    if (!ws.isAlive) return ws.terminate();
    ws.isAlive = false;
    ws.ping();
  });
}, 30000);

// Client: React Hook
function useWebSocket(url: string) {
  const [socket, setSocket] = useState<WebSocket | null>(null);
  const [messages, setMessages] = useState<Message[]>([]);
  const [isConnected, setIsConnected] = useState(false);
  
  useEffect(() => {
    const ws = new WebSocket(url);
    
    ws.onopen = () => setIsConnected(true);
    ws.onclose = () => {
      setIsConnected(false);
      // Auto-reconnect with backoff
      setTimeout(() => reconnect(), 1000);
    };
    ws.onmessage = (event) => {
      const msg = JSON.parse(event.data);
      setMessages(prev => [...prev, msg]);
    };
    
    setSocket(ws);
    return () => ws.close();
  }, [url]);
  
  const send = useCallback((data: any) => {
    socket?.send(JSON.stringify(data));
  }, [socket]);
  
  return { isConnected, messages, send };
}`;

const sseCode = `// Server-Sent Events (SSE)

// Server: Express SSE endpoint
app.get('/events', (req, res) => {
  // Set SSE headers
  res.setHeader('Content-Type', 'text/event-stream');
  res.setHeader('Cache-Control', 'no-cache');
  res.setHeader('Connection', 'keep-alive');
  res.setHeader('X-Accel-Buffering', 'no');
  
  // Send initial connection event
  res.write(\`event: connected\\ndata: {"status": "ok"}\\n\\n\`);
  
  // Subscribe to updates
  const userId = req.user.id;
  const subscription = eventBus.subscribe(userId, (event) => {
    res.write(\`event: \${event.type}\\n\`);
    res.write(\`data: \${JSON.stringify(event.data)}\\n\`);
    res.write(\`id: \${event.id}\\n\\n\`);
  });
  
  // Heartbeat to keep connection alive
  const heartbeat = setInterval(() => {
    res.write(\`: heartbeat\\n\\n\`);
  }, 15000);
  
  // Cleanup on disconnect
  req.on('close', () => {
    clearInterval(heartbeat);
    subscription.unsubscribe();
  });
});

// Client: EventSource API
function useSSE<T>(url: string) {
  const [data, setData] = useState<T | null>(null);
  const [error, setError] = useState<Error | null>(null);
  
  useEffect(() => {
    const eventSource = new EventSource(url, {
      withCredentials: true,
    });
    
    eventSource.onmessage = (event) => {
      setData(JSON.parse(event.data));
    };
    
    eventSource.onerror = (error) => {
      setError(new Error('SSE connection failed'));
      eventSource.close();
    };
    
    // Custom event types
    eventSource.addEventListener('notification', (event) => {
      showNotification(JSON.parse(event.data));
    });
    
    eventSource.addEventListener('order_update', (event) => {
      updateOrder(JSON.parse(event.data));
    });
    
    return () => eventSource.close();
  }, [url]);
  
  return { data, error };
}

// React component usage
function OrderTracker({ orderId }: { orderId: string }) {
  const { data: order } = useSSE<Order>(
    \`/api/orders/\${orderId}/events\`
  );
  
  return (
    <OrderStatus 
      status={order?.status} 
      location={order?.currentLocation}
    />
  );
}`;

export default function Slide129({ isActive }: { isActive: boolean }) {
  const [messages, setMessages] = useState<Array<{ from: string; text: string; time: number }>>([]);
  const [activeUsers, setActiveUsers] = useState(['Alice', 'Bob', 'Charlie']);
  const [typingUser, setTypingUser] = useState<string | null>(null);

  useEffect(() => {
    if (!isActive) {
      setMessages([]);
      return;
    }

    const chatMessages = [
      { from: 'Alice', text: 'Hey everyone! 👋' },
      { from: 'Bob', text: 'Hi Alice! How\'s the project going?' },
      { from: 'Charlie', text: 'I just pushed the latest changes' },
      { from: 'Alice', text: 'Great! I\'ll review them now' },
      { from: 'Bob', text: 'The real-time updates are working perfectly!' },
    ];

    let index = 0;
    const interval = setInterval(() => {
      if (index < chatMessages.length) {
        setTypingUser(chatMessages[index].from);
        setTimeout(() => {
          setMessages(prev => [...prev, { ...chatMessages[index], time: Date.now() }]);
          setTypingUser(null);
          index++;
        }, 800);
      } else {
        index = 0;
        setMessages([]);
      }
    }, 2500);

    return () => clearInterval(interval);
  }, [isActive]);

  return (
    <SlideLayout>
      <SlideTitle subtitle="WebSockets, Server-Sent Events & Live Updates">
        Real-Time Systems
      </SlideTitle>

      <div className="grid grid-cols-2 gap-4 flex-1">
        {/* WebSocket */}
        <GlassCard className="p-4">
          <h4 className="text-sm font-semibold mb-3 flex items-center gap-2">
            <Radio className="w-4 h-4 text-purple-400" />
            WebSocket (Bidirectional)
          </h4>
          <CodeBlock code={websocketCode} language="typescript" showLineNumbers={false} />
        </GlassCard>

        {/* SSE */}
        <GlassCard className="p-4">
          <h4 className="text-sm font-semibold mb-3 flex items-center gap-2">
            <Zap className="w-4 h-4 text-yellow-400" />
            Server-Sent Events (Unidirectional)
          </h4>
          <CodeBlock code={sseCode} language="typescript" showLineNumbers={false} />
        </GlassCard>
      </div>

      {/* Real-time Demo */}
      <motion.div
        className="mt-4"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3 }}
      >
        <GlassCard className="p-4">
          <div className="grid grid-cols-3 gap-6">
            {/* Live chat demo */}
            <div className="col-span-2">
              <h5 className="text-xs font-semibold mb-3 flex items-center gap-2">
                <MessageSquare className="w-4 h-4 text-matrix-400" />
                Live Chat Demo (WebSocket Simulation)
              </h5>

              <div className="bg-black/30 rounded-lg p-4 h-[180px] flex flex-col">
                {/* Messages */}
                <div className="flex-1 overflow-auto space-y-2">
                  {messages.map((msg, i) => (
                    <motion.div
                      key={i}
                      className="flex items-start gap-2"
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                    >
                      <div 
                        className="w-6 h-6 rounded-full flex items-center justify-center text-[10px] font-bold"
                        style={{ 
                          backgroundColor: msg.from === 'Alice' ? '#8B5CF6' : 
                                          msg.from === 'Bob' ? '#3B82F6' : '#10b981' 
                        }}
                      >
                        {msg.from[0]}
                      </div>
                      <div className="flex-1">
                        <div className="flex items-center gap-2">
                          <span className="text-xs font-semibold" style={{
                            color: msg.from === 'Alice' ? '#8B5CF6' : 
                                   msg.from === 'Bob' ? '#3B82F6' : '#10b981'
                          }}>
                            {msg.from}
                          </span>
                          <span className="text-[9px] text-white/30">
                            {new Date(msg.time).toLocaleTimeString()}
                          </span>
                        </div>
                        <div className="text-xs text-white/80">{msg.text}</div>
                      </div>
                    </motion.div>
                  ))}

                  {/* Typing indicator */}
                  {typingUser && (
                    <motion.div
                      className="flex items-center gap-2 text-xs text-white/50"
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                    >
                      <span>{typingUser} is typing</span>
                      <motion.span
                        animate={{ opacity: [0, 1, 0] }}
                        transition={{ duration: 1, repeat: Infinity }}
                      >
                        ...
                      </motion.span>
                    </motion.div>
                  )}
                </div>

                {/* Input */}
                <div className="mt-2 pt-2 border-t border-white/10 flex gap-2">
                  <div className="flex-1 bg-white/5 rounded px-3 py-1.5 text-xs text-white/30">
                    Type a message...
                  </div>
                  <button className="px-3 py-1.5 bg-primary-500 rounded text-xs font-medium">
                    Send
                  </button>
                </div>
              </div>
            </div>

            {/* Comparison & users */}
            <div>
              <h5 className="text-xs font-semibold mb-3 flex items-center gap-2">
                <Users className="w-4 h-4 text-blue-400" />
                Online Users
              </h5>

              <div className="space-y-2 mb-4">
                {activeUsers.map((user, i) => (
                  <motion.div
                    key={user}
                    className="flex items-center gap-2 p-2 rounded-lg bg-white/5"
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: i * 0.1 }}
                  >
                    <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
                    <span className="text-xs">{user}</span>
                    {typingUser === user && (
                      <span className="text-[9px] text-white/40 ml-auto">typing...</span>
                    )}
                  </motion.div>
                ))}
              </div>

              {/* Protocol comparison */}
              <div className="text-xs">
                <div className="font-semibold mb-2 flex items-center gap-2">
                  <ArrowRight className="w-3 h-3 text-yellow-400" />
                  Protocol Comparison
                </div>
                <div className="space-y-2">
                  <div className="p-2 rounded bg-purple-500/10 border border-purple-500/30">
                    <div className="font-semibold text-purple-400">WebSocket</div>
                    <div className="text-[9px] text-white/50">
                      Full-duplex, low latency, chat, gaming
                    </div>
                  </div>
                  <div className="p-2 rounded bg-yellow-500/10 border border-yellow-500/30">
                    <div className="font-semibold text-yellow-400">SSE</div>
                    <div className="text-[9px] text-white/50">
                      Server→Client only, auto-reconnect, notifications
                    </div>
                  </div>
                  <div className="p-2 rounded bg-blue-500/10 border border-blue-500/30">
                    <div className="font-semibold text-blue-400">Long Polling</div>
                    <div className="text-[9px] text-white/50">
                      Fallback, higher latency, broad compatibility
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </GlassCard>
      </motion.div>
    </SlideLayout>
  );
}
