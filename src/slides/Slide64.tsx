import { motion } from 'framer-motion';
import { useState, useEffect } from 'react';
import { SlideLayout, SlideTitle, GlassCard, CodeBlock } from '@/components/ui';
import { MessageSquare, RefreshCw, Radio, Zap, ArrowLeftRight, Network } from 'lucide-react';

const websocketCode = `// WebSocket Server (ws library)
import { WebSocketServer, WebSocket } from 'ws';

const wss = new WebSocketServer({ port: 8080 });

// Connection handling
wss.on('connection', (ws: WebSocket) => {
  console.log('Client connected');
  
  // Receive messages
  ws.on('message', (data: Buffer) => {
    const message = JSON.parse(data.toString());
    console.log('Received:', message);
    
    // Broadcast to all clients
    wss.clients.forEach((client) => {
      if (client.readyState === WebSocket.OPEN) {
        client.send(JSON.stringify({
          type: 'broadcast',
          data: message
        }));
      }
    });
  });
  
  ws.on('close', () => console.log('Client disconnected'));
  
  // Send initial message
  ws.send(JSON.stringify({ type: 'welcome', data: 'Connected!' }));
});`;

const socketioCode = `// Socket.IO - Real-time Engine
import { Server } from 'socket.io';
import { createServer } from 'http';

const httpServer = createServer();
const io = new Server(httpServer, {
  cors: { origin: '*' }
});

// Rooms & Namespaces
const chat = io.of('/chat');

chat.on('connection', (socket) => {
  console.log('User connected:', socket.id);
  
  // Join room
  socket.on('join-room', (roomId: string) => {
    socket.join(roomId);
    socket.to(roomId).emit('user-joined', socket.id);
  });
  
  // Broadcast to room
  socket.on('message', ({ roomId, text }) => {
    chat.to(roomId).emit('message', {
      userId: socket.id,
      text,
      timestamp: Date.now()
    });
  });
  
  // Acknowledgements
  socket.on('action', (data, callback) => {
    const result = processAction(data);
    callback({ success: true, result });
  });
});

httpServer.listen(3000);`;

const sseCode = `// Server-Sent Events (SSE)
import express from 'express';

const app = express();

app.get('/events', (req, res) => {
  // Set SSE headers
  res.setHeader('Content-Type', 'text/event-stream');
  res.setHeader('Cache-Control', 'no-cache');
  res.setHeader('Connection', 'keep-alive');
  
  // Send events
  const sendEvent = (data: any) => {
    res.write(\`data: \${JSON.stringify(data)}\\n\\n\`);
  };
  
  // Initial event
  sendEvent({ type: 'connected', timestamp: Date.now() });
  
  // Periodic updates
  const interval = setInterval(() => {
    sendEvent({ 
      type: 'update',
      data: getLatestData()
    });
  }, 1000);
  
  // Cleanup on disconnect
  req.on('close', () => {
    clearInterval(interval);
  });
});

// Client
const source = new EventSource('/events');
source.onmessage = (e) => console.log(JSON.parse(e.data));`;

const realtimeComparison = [
  { 
    tech: 'WebSocket',
    direction: 'Bi-directional',
    protocol: 'WS/WSS',
    useCase: 'Chat, games',
    color: '#8b5cf6'
  },
  { 
    tech: 'Socket.IO',
    direction: 'Bi-directional',
    protocol: 'WS + fallback',
    useCase: 'Enterprise real-time',
    color: '#000000'
  },
  { 
    tech: 'SSE',
    direction: 'Server → Client',
    protocol: 'HTTP',
    useCase: 'Notifications, feeds',
    color: '#10b981'
  },
  { 
    tech: 'Long Polling',
    direction: 'Simulated',
    protocol: 'HTTP',
    useCase: 'Legacy fallback',
    color: '#f59e0b'
  },
];

export default function Slide64({ isActive }: { isActive: boolean }) {
  const [messages, setMessages] = useState<{ id: number; text: string; from: string }[]>([]);

  useEffect(() => {
    if (!isActive) return;

    const sampleMessages = [
      { from: 'User1', text: 'Hello!' },
      { from: 'User2', text: 'Hey there!' },
      { from: 'User1', text: 'Real-time is awesome' },
      { from: 'Server', text: 'Broadcast to all' },
    ];

    setMessages([]);
    let index = 0;

    const interval = setInterval(() => {
      if (index < sampleMessages.length) {
        setMessages(prev => [...prev, { id: index, ...sampleMessages[index] }]);
        index++;
      } else {
        clearInterval(interval);
      }
    }, 800);

    return () => clearInterval(interval);
  }, [isActive]);

  return (
    <SlideLayout>
      <SlideTitle
        subtitle="WebSocket, Socket.IO & SSE"
      >
        Real-time Communication
      </SlideTitle>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 flex-1">
        {/* WebSocket */}
        <GlassCard className="p-4">
          <h4 className="text-sm font-semibold mb-3 flex items-center gap-2">
            <ArrowLeftRight className="w-4 h-4 text-cyber-violet-400" />
            WebSocket
          </h4>
          <CodeBlock 
            code={websocketCode} 
            language="typescript" 
            showLineNumbers={false}
          />
        </GlassCard>

        {/* Socket.IO */}
        <GlassCard className="p-4">
          <h4 className="text-sm font-semibold mb-3 flex items-center gap-2">
            <MessageSquare className="w-4 h-4 text-white" />
            Socket.IO
          </h4>
          <CodeBlock 
            code={socketioCode} 
            language="typescript" 
            showLineNumbers={false}
          />
        </GlassCard>

        {/* SSE */}
        <GlassCard className="p-4">
          <h4 className="text-sm font-semibold mb-3 flex items-center gap-2">
            <Radio className="w-4 h-4 text-matrix-green-400" />
            Server-Sent Events
          </h4>
          <CodeBlock 
            code={sseCode} 
            language="typescript" 
            showLineNumbers={false}
          />
        </GlassCard>
      </div>

      {/* Demo & comparison */}
      <motion.div
        className="mt-4 grid grid-cols-1 lg:grid-cols-2 gap-4"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.4 }}
      >
        <GlassCard className="p-4">
          <h4 className="text-sm font-semibold mb-4 flex items-center gap-2">
            <Zap className="w-4 h-4 text-neon-pink-400" />
            Real-time Demo
          </h4>

          <div className="space-y-2 max-h-32 overflow-y-auto">
            {messages.map((msg) => (
              <motion.div
                key={msg.id}
                className={`p-2 rounded-lg text-xs ${
                  msg.from === 'Server' 
                    ? 'bg-cyber-violet-500/20 border border-cyber-violet-500/40' 
                    : 'bg-white/5 border border-white/10'
                }`}
                initial={{ opacity: 0, x: msg.from === 'User1' ? -20 : 20 }}
                animate={{ opacity: 1, x: 0 }}
              >
                <span className="font-semibold text-white/70">{msg.from}:</span>
                <span className="ml-2 text-white/60">{msg.text}</span>
              </motion.div>
            ))}
          </div>

          <div className="mt-4 flex gap-2">
            <div className="flex-1 h-8 bg-white/5 rounded border border-white/10 flex items-center px-2 text-xs text-white/30">
              Type a message...
            </div>
            <button className="px-4 py-1 bg-cyber-violet-500/50 rounded text-xs">
              Send
            </button>
          </div>
        </GlassCard>

        <GlassCard className="p-4">
          <h4 className="text-sm font-semibold mb-4 flex items-center gap-2">
            <Network className="w-4 h-4 text-matrix-green-400" />
            Comparison
          </h4>

          <div className="space-y-2">
            {realtimeComparison.map((tech, i) => (
              <motion.div
                key={tech.tech}
                className="flex items-center gap-3 p-2 rounded-lg bg-white/5 border border-white/10"
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.5 + i * 0.1 }}
              >
                <div 
                  className="w-20 font-semibold text-sm"
                  style={{ color: tech.color === '#000000' ? '#9ca3af' : tech.color }}
                >
                  {tech.tech}
                </div>
                <div className="flex-1 text-xs text-white/60">{tech.direction}</div>
                <div className="text-xs text-white/40">{tech.protocol}</div>
                <div className="text-xs text-white/50">{tech.useCase}</div>
              </motion.div>
            ))}
          </div>
        </GlassCard>
      </motion.div>
    </SlideLayout>
  );
}
