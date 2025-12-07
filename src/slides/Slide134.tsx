import { motion } from 'framer-motion';
import { useState, useEffect } from 'react';
import { SlideLayout, SlideTitle, GlassCard, CodeBlock } from '@/components/ui';
import { MessageSquare, Zap, ArrowRight, Cloud, Database, Clock } from 'lucide-react';

const kafkaCode = `// Apache Kafka - Distributed Event Streaming

// Producer: Publishing messages
import { Kafka, Partitioners } from 'kafkajs';

const kafka = new Kafka({
  clientId: 'order-service',
  brokers: ['kafka1:9092', 'kafka2:9092', 'kafka3:9092'],
  ssl: true,
  sasl: {
    mechanism: 'scram-sha-512',
    username: process.env.KAFKA_USER!,
    password: process.env.KAFKA_PASS!,
  },
});

const producer = kafka.producer({
  createPartitioner: Partitioners.DefaultPartitioner,
  idempotent: true, // Exactly-once semantics
});

async function publishOrderEvent(order: Order) {
  await producer.send({
    topic: 'orders',
    messages: [{
      key: order.customerId, // Partition key
      value: JSON.stringify({
        type: 'OrderCreated',
        data: order,
        timestamp: Date.now(),
      }),
      headers: {
        'correlation-id': order.correlationId,
        'event-version': '1.0',
      },
    }],
  });
}

// Consumer: Processing messages
const consumer = kafka.consumer({
  groupId: 'inventory-service',
  sessionTimeout: 30000,
  heartbeatInterval: 3000,
});

await consumer.subscribe({ 
  topics: ['orders'],
  fromBeginning: false,
});

await consumer.run({
  eachMessage: async ({ topic, partition, message }) => {
    const event = JSON.parse(message.value!.toString());
    
    try {
      await processEvent(event);
      // Auto-commit on success
    } catch (error) {
      // Handle failure - DLQ or retry
      await sendToDeadLetterQueue(message, error);
    }
  },
});`;

const rabbitmqCode = `// RabbitMQ - Message Broker

import amqp from 'amqplib';

// Connection with retry
async function connect(): Promise<amqp.Connection> {
  const connection = await amqp.connect({
    hostname: 'rabbitmq.example.com',
    port: 5672,
    username: process.env.RABBITMQ_USER,
    password: process.env.RABBITMQ_PASS,
    vhost: '/production',
    heartbeat: 30,
  });
  
  connection.on('error', handleConnectionError);
  return connection;
}

// Publisher with exchange patterns
class MessagePublisher {
  async publishDirect(queue: string, message: any) {
    await this.channel.assertQueue(queue, { durable: true });
    this.channel.sendToQueue(queue, Buffer.from(JSON.stringify(message)), {
      persistent: true,
      contentType: 'application/json',
      messageId: uuid(),
    });
  }
  
  // Fan-out: broadcast to all queues
  async publishFanout(exchange: string, message: any) {
    await this.channel.assertExchange(exchange, 'fanout', { durable: true });
    this.channel.publish(exchange, '', Buffer.from(JSON.stringify(message)));
  }
  
  // Topic: route by pattern
  async publishTopic(exchange: string, routingKey: string, message: any) {
    await this.channel.assertExchange(exchange, 'topic', { durable: true });
    this.channel.publish(exchange, routingKey, Buffer.from(JSON.stringify(message)));
  }
}

// Consumer with acknowledgments
class MessageConsumer {
  async consume(queue: string, handler: (msg: any) => Promise<void>) {
    await this.channel.assertQueue(queue, { durable: true });
    await this.channel.prefetch(10); // Limit concurrent processing
    
    this.channel.consume(queue, async (msg) => {
      if (!msg) return;
      
      try {
        const content = JSON.parse(msg.content.toString());
        await handler(content);
        this.channel.ack(msg); // Acknowledge success
      } catch (error) {
        // Reject and requeue or send to DLQ
        this.channel.nack(msg, false, false);
        await this.sendToDeadLetter(msg, error);
      }
    });
  }
}`;

export default function Slide134({ isActive }: { isActive: boolean }) {
  const [messages, setMessages] = useState<Array<{ id: number; status: 'queued' | 'processing' | 'done' }>>([]);
  const [throughput, setThroughput] = useState(0);

  useEffect(() => {
    if (!isActive) {
      setMessages([]);
      setThroughput(0);
      return;
    }

    let messageId = 0;
    const interval = setInterval(() => {
      // Add new message
      setMessages(prev => {
        const newMessages = [...prev, { id: messageId++, status: 'queued' as const }];
        
        // Process messages
        return newMessages.map((msg, i) => {
          if (msg.status === 'queued' && i < newMessages.length - 2) {
            return { ...msg, status: 'processing' as const };
          }
          if (msg.status === 'processing' && i < newMessages.length - 4) {
            return { ...msg, status: 'done' as const };
          }
          return msg;
        }).filter(msg => msg.status !== 'done' || Math.random() > 0.3).slice(-8);
      });

      setThroughput(prev => Math.min(10000, prev + Math.random() * 500));
    }, 500);

    return () => clearInterval(interval);
  }, [isActive]);

  const exchangeTypes = [
    { name: 'Direct', desc: 'Route by exact key', pattern: 'order.created → order.created' },
    { name: 'Topic', desc: 'Route by pattern', pattern: 'order.* → order.created, order.shipped' },
    { name: 'Fanout', desc: 'Broadcast to all', pattern: '* → all bound queues' },
    { name: 'Headers', desc: 'Route by headers', pattern: 'x-type: important → priority queue' },
  ];

  return (
    <SlideLayout>
      <SlideTitle subtitle="Kafka, RabbitMQ & Async Communication">
        Message Queues
      </SlideTitle>

      <div className="grid grid-cols-2 gap-4 flex-1">
        {/* Kafka */}
        <GlassCard className="p-4">
          <h4 className="text-sm font-semibold mb-3 flex items-center gap-2">
            <Zap className="w-4 h-4 text-orange-400" />
            Apache Kafka
          </h4>
          <CodeBlock code={kafkaCode} language="typescript" showLineNumbers={false} />
        </GlassCard>

        {/* RabbitMQ */}
        <GlassCard className="p-4">
          <h4 className="text-sm font-semibold mb-3 flex items-center gap-2">
            <MessageSquare className="w-4 h-4 text-orange-400" />
            RabbitMQ
          </h4>
          <CodeBlock code={rabbitmqCode} language="typescript" showLineNumbers={false} />
        </GlassCard>
      </div>

      {/* Visualization */}
      <motion.div
        className="mt-4"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3 }}
      >
        <GlassCard className="p-4">
          <div className="grid grid-cols-3 gap-6">
            {/* Message queue animation */}
            <div className="col-span-2">
              <h5 className="text-xs font-semibold mb-3 flex items-center gap-2">
                <Database className="w-4 h-4 text-matrix-400" />
                Message Queue Visualization
              </h5>

              <svg width="100%" height="140" viewBox="0 0 450 140">
                {/* Producer */}
                <rect x="10" y="50" width="60" height="40" rx="6" fill="rgba(139, 92, 246, 0.3)" stroke="#8B5CF6" strokeWidth="2" />
                <text x="40" y="75" textAnchor="middle" className="text-[10px] fill-purple-400">Producer</text>

                {/* Queue */}
                <rect x="120" y="40" width="180" height="60" rx="6" fill="rgba(249, 115, 22, 0.2)" stroke="#F97316" strokeWidth="2" />
                <text x="210" y="30" textAnchor="middle" className="text-[10px] fill-orange-400">Message Queue</text>

                {/* Messages in queue */}
                {messages.map((msg, i) => {
                  const x = 130 + i * 20;
                  return (
                    <motion.rect
                      key={msg.id}
                      x={x}
                      y={55}
                      width="16"
                      height="30"
                      rx="2"
                      fill={
                        msg.status === 'queued' ? '#8B5CF6' :
                        msg.status === 'processing' ? '#F59E0B' : '#10b981'
                      }
                      initial={{ x: 70, opacity: 0 }}
                      animate={{ x, opacity: 1 }}
                      transition={{ duration: 0.3 }}
                    />
                  );
                })}

                {/* Consumers */}
                {[0, 1, 2].map(i => (
                  <g key={i}>
                    <rect x="350" y={30 + i * 40} width="60" height="30" rx="4" fill="rgba(16, 185, 129, 0.3)" stroke="#10b981" />
                    <text x="380" y={50 + i * 40} textAnchor="middle" className="text-[9px] fill-green-400">Consumer {i + 1}</text>
                  </g>
                ))}

                {/* Arrows */}
                <path d="M 70 70 L 120 70" stroke="#8B5CF6" strokeWidth="2" markerEnd="url(#arrowPurple)" />
                <path d="M 300 60 L 350 45" stroke="#10b981" strokeWidth="1.5" markerEnd="url(#arrowGreen)" />
                <path d="M 300 70 L 350 70" stroke="#10b981" strokeWidth="1.5" markerEnd="url(#arrowGreen)" />
                <path d="M 300 80 L 350 95" stroke="#10b981" strokeWidth="1.5" markerEnd="url(#arrowGreen)" />

                <defs>
                  <marker id="arrowPurple" markerWidth="8" markerHeight="6" refX="7" refY="3" orient="auto">
                    <polygon points="0 0, 8 3, 0 6" fill="#8B5CF6" />
                  </marker>
                  <marker id="arrowGreen" markerWidth="8" markerHeight="6" refX="7" refY="3" orient="auto">
                    <polygon points="0 0, 8 3, 0 6" fill="#10b981" />
                  </marker>
                </defs>
              </svg>

              {/* Metrics */}
              <div className="grid grid-cols-4 gap-3 mt-2">
                <div className="p-2 rounded bg-white/5 text-center">
                  <div className="text-[10px] text-white/50">Queue Depth</div>
                  <div className="text-lg font-bold text-orange-400">{messages.filter(m => m.status === 'queued').length}</div>
                </div>
                <div className="p-2 rounded bg-white/5 text-center">
                  <div className="text-[10px] text-white/50">Processing</div>
                  <div className="text-lg font-bold text-yellow-400">{messages.filter(m => m.status === 'processing').length}</div>
                </div>
                <div className="p-2 rounded bg-white/5 text-center">
                  <div className="text-[10px] text-white/50">Throughput</div>
                  <div className="text-lg font-bold text-green-400">{Math.round(throughput)}/s</div>
                </div>
                <div className="p-2 rounded bg-white/5 text-center">
                  <div className="text-[10px] text-white/50">Consumers</div>
                  <div className="text-lg font-bold text-blue-400">3</div>
                </div>
              </div>
            </div>

            {/* Exchange types */}
            <div>
              <h5 className="text-xs font-semibold mb-3 flex items-center gap-2">
                <ArrowRight className="w-4 h-4 text-blue-400" />
                Exchange Types
              </h5>

              <div className="space-y-2">
                {exchangeTypes.map((type, i) => (
                  <motion.div
                    key={type.name}
                    className="p-2 rounded-lg bg-white/5 border-l-2 border-blue-500"
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.5 + i * 0.1 }}
                  >
                    <div className="text-xs font-semibold text-blue-400">{type.name}</div>
                    <div className="text-[9px] text-white/50">{type.desc}</div>
                    <div className="text-[8px] text-white/30 font-mono mt-1">{type.pattern}</div>
                  </motion.div>
                ))}
              </div>

              {/* Comparison */}
              <div className="mt-3 pt-3 border-t border-white/10">
                <div className="text-[10px] text-white/50 mb-2">Kafka vs RabbitMQ</div>
                <div className="grid grid-cols-2 gap-2 text-[9px]">
                  <div className="text-orange-400">
                    <div className="font-semibold">Kafka</div>
                    <div className="text-white/40">Log-based, replay, high throughput</div>
                  </div>
                  <div className="text-orange-400">
                    <div className="font-semibold">RabbitMQ</div>
                    <div className="text-white/40">Queue-based, routing, low latency</div>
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
