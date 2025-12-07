import { motion } from 'framer-motion';
import { useState, useEffect } from 'react';
import { SlideLayout, SlideTitle, GlassCard, CodeBlock } from '@/components/ui';
import { Database, Network, Layers, ArrowUpDown, Zap, Box } from 'lucide-react';

const streamsCode = `// Node.js Streams - Memory-Efficient Data Processing

const fs = require('fs');
const zlib = require('zlib');
const { pipeline } = require('stream/promises');

// Read 10GB file with only ~64KB memory!
async function compressFile() {
  await pipeline(
    fs.createReadStream('huge-file.txt'),
    zlib.createGzip(),
    fs.createWriteStream('huge-file.txt.gz')
  );
}

// Transform stream
const { Transform } = require('stream');

const upperCaseTransform = new Transform({
  transform(chunk, encoding, callback) {
    this.push(chunk.toString().toUpperCase());
    callback();
  }
});

// Duplex stream (read + write)
const { Duplex } = require('stream');

class MyDuplex extends Duplex {
  _read(size) { /* produce data */ }
  _write(chunk, enc, cb) { /* consume data */ }
}`;

const backpressureCode = `// Backpressure Handling

const readable = fs.createReadStream('big-file.txt');
const writable = fs.createWriteStream('output.txt');

readable.on('data', (chunk) => {
  // write() returns false when internal buffer is full
  const canContinue = writable.write(chunk);
  
  if (!canContinue) {
    // PAUSE reading until drain
    readable.pause();
    console.log('Backpressure! Pausing...');
  }
});

writable.on('drain', () => {
  // Buffer drained, resume reading
  readable.resume();
  console.log('Drained! Resuming...');
});

// Better: Use pipeline() - handles backpressure automatically!
await pipeline(readable, writable);`;

const webStreamsCode = `// Web Streams API (WHATWG Streams)
// Node.js 16+ compatible

const readable = new ReadableStream({
  start(controller) {
    controller.enqueue('Hello');
    controller.enqueue('World');
    controller.close();
  }
});

const transform = new TransformStream({
  transform(chunk, controller) {
    controller.enqueue(chunk.toUpperCase());
  }
});

const writable = new WritableStream({
  write(chunk) {
    console.log('Received:', chunk);
  }
});

// Pipe through
await readable
  .pipeThrough(transform)
  .pipeTo(writable);

// Output: "HELLO", "WORLD"`;

const streamTypes = [
  { type: 'Readable', desc: 'Source of data', example: 'fs.createReadStream()', color: '#8b5cf6' },
  { type: 'Writable', desc: 'Destination', example: 'fs.createWriteStream()', color: '#10b981' },
  { type: 'Duplex', desc: 'Both read & write', example: 'net.Socket', color: '#f59e0b' },
  { type: 'Transform', desc: 'Modify data', example: 'zlib.createGzip()', color: '#ec4899' },
];

export default function Slide54({ isActive }: { isActive: boolean }) {
  const [bufferLevel, setBufferLevel] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  useEffect(() => {
    if (!isActive) return;

    const interval = setInterval(() => {
      setBufferLevel(prev => {
        if (prev >= 100) {
          setIsPaused(true);
          return 100;
        }
        if (isPaused && prev <= 20) {
          setIsPaused(false);
        }
        return isPaused ? Math.max(0, prev - 15) : prev + 8;
      });
    }, 200);

    return () => clearInterval(interval);
  }, [isActive, isPaused]);

  return (
    <SlideLayout>
      <SlideTitle
        subtitle="Memory-Efficient Data Processing"
      >
        Node.js Streams
      </SlideTitle>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 flex-1">
        {/* Streams basics */}
        <GlassCard className="p-4">
          <h4 className="text-sm font-semibold mb-3 flex items-center gap-2">
            <Database className="w-4 h-4 text-cyber-violet-400" />
            Stream Types
          </h4>
          <CodeBlock 
            code={streamsCode} 
            language="javascript" 
            showLineNumbers={false}
          />
        </GlassCard>

        {/* Backpressure */}
        <GlassCard className="p-4">
          <h4 className="text-sm font-semibold mb-3 flex items-center gap-2">
            <ArrowUpDown className="w-4 h-4 text-matrix-green-400" />
            Backpressure
          </h4>
          <CodeBlock 
            code={backpressureCode} 
            language="javascript" 
            showLineNumbers={false}
          />
        </GlassCard>

        {/* Web Streams */}
        <GlassCard className="p-4">
          <h4 className="text-sm font-semibold mb-3 flex items-center gap-2">
            <Network className="w-4 h-4 text-amber-400" />
            Web Streams API
          </h4>
          <CodeBlock 
            code={webStreamsCode} 
            language="javascript" 
            showLineNumbers={false}
          />
        </GlassCard>
      </div>

      {/* Stream visualization */}
      <motion.div
        className="mt-4 grid grid-cols-1 lg:grid-cols-2 gap-4"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.4 }}
      >
        <GlassCard className="p-4">
          <h4 className="text-sm font-semibold mb-4 flex items-center gap-2">
            <Zap className="w-4 h-4 text-neon-pink-400" />
            Backpressure Visualization
          </h4>

          <div className="flex items-center gap-4 justify-center">
            {/* Producer */}
            <div className="text-center">
              <Box className={`w-12 h-12 mx-auto ${isPaused ? 'text-red-500' : 'text-matrix-green-400'}`} />
              <div className="text-xs mt-1">{isPaused ? 'PAUSED' : 'Reading'}</div>
            </div>

            {/* Arrow */}
            <motion.div
              animate={{ x: isPaused ? 0 : [0, 10, 0] }}
              transition={{ duration: 0.5, repeat: isPaused ? 0 : Infinity }}
            >
              <ArrowUpDown className="w-6 h-6 text-white/30 rotate-90" />
            </motion.div>

            {/* Buffer */}
            <div className="relative w-32 h-20 border-2 border-white/30 rounded-lg overflow-hidden">
              <motion.div
                className="absolute bottom-0 left-0 right-0 rounded-b"
                style={{
                  backgroundColor: bufferLevel > 80 ? '#ef4444' : bufferLevel > 50 ? '#f59e0b' : '#10b981',
                }}
                animate={{ height: `${bufferLevel}%` }}
              />
              <div className="absolute inset-0 flex items-center justify-center text-sm font-mono">
                Buffer: {bufferLevel}%
              </div>
            </div>

            {/* Arrow */}
            <motion.div
              animate={{ x: [0, 10, 0] }}
              transition={{ duration: 0.5, repeat: Infinity }}
            >
              <ArrowUpDown className="w-6 h-6 text-white/30 rotate-90" />
            </motion.div>

            {/* Consumer */}
            <div className="text-center">
              <Database className="w-12 h-12 mx-auto text-cyber-violet-400" />
              <div className="text-xs mt-1">Writing</div>
            </div>
          </div>

          <div className="mt-4 text-xs text-center text-white/50">
            {isPaused ? '⚠️ Buffer full! Producer paused until drain.' : '✓ Data flowing normally'}
          </div>
        </GlassCard>

        {/* Stream types */}
        <GlassCard className="p-4">
          <h4 className="text-sm font-semibold mb-4 flex items-center gap-2">
            <Layers className="w-4 h-4 text-matrix-green-400" />
            Stream Types
          </h4>

          <div className="space-y-2">
            {streamTypes.map((stream, i) => (
              <motion.div
                key={stream.type}
                className="flex items-center gap-3 p-2 rounded-lg border"
                style={{
                  borderColor: `${stream.color}40`,
                  backgroundColor: `${stream.color}10`,
                }}
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.5 + i * 0.1 }}
              >
                <div className="w-24 font-mono font-bold" style={{ color: stream.color }}>
                  {stream.type}
                </div>
                <div className="flex-1 text-xs text-white/60">{stream.desc}</div>
                <code className="text-[10px] text-white/40">{stream.example}</code>
              </motion.div>
            ))}
          </div>
        </GlassCard>
      </motion.div>
    </SlideLayout>
  );
}
