import { motion } from 'framer-motion';
import { useState, useEffect } from 'react';
import { SlideLayout, SlideTitle, GlassCard, CodeBlock } from '@/components/ui';
import { Binary, Zap, Grid3x3, Box, ArrowRight } from 'lucide-react';

const typedArrayCode = `// TypedArrays - Fixed-type numeric arrays
const int8 = new Int8Array(4);       // -128 to 127
const uint8 = new Uint8Array(4);     // 0 to 255
const int16 = new Int16Array(4);     // -32768 to 32767
const float32 = new Float32Array(4); // 32-bit floats
const float64 = new Float64Array(4); // 64-bit floats

// Initialize with values
const pixels = new Uint8ClampedArray([255, 128, 64, 255]);

// From existing buffer
const buffer = new ArrayBuffer(16);  // 16 bytes
const view1 = new Float32Array(buffer); // 4 floats
const view2 = new Int32Array(buffer);   // 4 ints

// Same memory, different interpretations!
view1[0] = 1.5;
console.log(view2[0]); // Raw bits as integer`;

const dataViewCode = `// DataView - Fine-grained buffer access
const buffer = new ArrayBuffer(16);
const view = new DataView(buffer);

// Set values at specific byte offsets
view.setInt8(0, 42);           // 1 byte
view.setInt16(1, 1024, true);  // 2 bytes, little-endian
view.setFloat32(3, 3.14, true);// 4 bytes, little-endian
view.setBigInt64(7, 123456789n, true);

// Read values back
view.getInt8(0);              // 42
view.getInt16(1, true);       // 1024
view.getFloat32(3, true);     // 3.14

// Perfect for:
// - Binary file parsing
// - Network protocols
// - Custom data structures
// - Cross-platform compatibility`;

const useCasesCode = `// Real-World Use Cases

// 1. Image Processing
const imageData = ctx.getImageData(0, 0, width, height);
const pixels = imageData.data;  // Uint8ClampedArray
for (let i = 0; i < pixels.length; i += 4) {
  pixels[i] *= 0.5;     // Red
  pixels[i + 1] *= 0.5; // Green  
  pixels[i + 2] *= 0.5; // Blue
  // pixels[i + 3] is Alpha
}

// 2. Audio Processing
const audioBuffer = audioContext.createBuffer(2, 44100, 44100);
const samples = audioBuffer.getChannelData(0); // Float32Array

// 3. WebGL Buffers
const vertices = new Float32Array([
  0.0,  1.0, 0.0,  // Top
  -1.0, -1.0, 0.0, // Left
  1.0, -1.0, 0.0   // Right
]);
gl.bufferData(gl.ARRAY_BUFFER, vertices, gl.STATIC_DRAW);`;

const typedArrayTypes = [
  { name: 'Int8Array', bytes: 1, range: '-128 to 127', color: '#8b5cf6' },
  { name: 'Uint8Array', bytes: 1, range: '0 to 255', color: '#10b981' },
  { name: 'Int16Array', bytes: 2, range: '-32K to 32K', color: '#f59e0b' },
  { name: 'Uint16Array', bytes: 2, range: '0 to 65K', color: '#ec4899' },
  { name: 'Int32Array', bytes: 4, range: '-2B to 2B', color: '#06b6d4' },
  { name: 'Float32Array', bytes: 4, range: '32-bit float', color: '#84cc16' },
  { name: 'Float64Array', bytes: 8, range: '64-bit float', color: '#f97316' },
  { name: 'BigInt64Array', bytes: 8, range: '64-bit int', color: '#a855f7' },
];

export default function Slide46({ isActive }: { isActive: boolean }) {
  const [bufferBytes, setBufferBytes] = useState<number[]>([]);

  useEffect(() => {
    if (!isActive) return;

    // Simulate buffer visualization
    const bytes = Array.from({ length: 16 }, () => Math.floor(Math.random() * 256));
    setBufferBytes([]);

    let index = 0;
    const interval = setInterval(() => {
      if (index < bytes.length) {
        setBufferBytes(prev => [...prev, bytes[index]]);
        index++;
      } else {
        clearInterval(interval);
      }
    }, 100);

    return () => clearInterval(interval);
  }, [isActive]);

  return (
    <SlideLayout>
      <SlideTitle
        subtitle="Low-Level Data Manipulation"
      >
        Typed Arrays & ArrayBuffers
      </SlideTitle>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 flex-1">
        {/* TypedArray code */}
        <GlassCard className="p-4">
          <h4 className="text-sm font-semibold mb-3 flex items-center gap-2">
            <Binary className="w-4 h-4 text-cyber-violet-400" />
            TypedArrays
          </h4>
          <CodeBlock 
            code={typedArrayCode} 
            language="javascript" 
            showLineNumbers={false}
          />
        </GlassCard>

        {/* DataView code */}
        <GlassCard className="p-4">
          <h4 className="text-sm font-semibold mb-3 flex items-center gap-2">
            <Grid3x3 className="w-4 h-4 text-matrix-green-400" />
            DataView
          </h4>
          <CodeBlock 
            code={dataViewCode} 
            language="javascript" 
            showLineNumbers={false}
          />
        </GlassCard>

        {/* Use cases */}
        <GlassCard className="p-4">
          <h4 className="text-sm font-semibold mb-3 flex items-center gap-2">
            <Zap className="w-4 h-4 text-amber-400" />
            Use Cases
          </h4>
          <CodeBlock 
            code={useCasesCode} 
            language="javascript" 
            showLineNumbers={false}
          />
        </GlassCard>
      </div>

      {/* Buffer visualization */}
      <motion.div
        className="mt-4 grid grid-cols-1 lg:grid-cols-2 gap-4"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.4 }}
      >
        <GlassCard className="p-4">
          <h4 className="text-sm font-semibold mb-3 flex items-center gap-2">
            <Box className="w-4 h-4 text-neon-pink-400" />
            ArrayBuffer (16 bytes)
          </h4>

          <div className="flex flex-wrap gap-1">
            {bufferBytes.map((byte, i) => (
              <motion.div
                key={i}
                className="w-10 h-10 rounded flex items-center justify-center font-mono text-xs"
                style={{
                  backgroundColor: `rgba(139, 92, 246, ${byte / 255})`,
                  border: '1px solid rgba(139, 92, 246, 0.5)',
                }}
                initial={{ opacity: 0, scale: 0.5 }}
                animate={{ opacity: 1, scale: 1 }}
              >
                {byte.toString(16).padStart(2, '0').toUpperCase()}
              </motion.div>
            ))}
          </div>

          <div className="mt-3 text-xs text-white/50">
            Each cell = 1 byte (0x00 - 0xFF)
          </div>
        </GlassCard>

        {/* TypedArray types */}
        <GlassCard className="p-4">
          <h4 className="text-sm font-semibold mb-3">TypedArray Variants</h4>

          <div className="grid grid-cols-2 gap-2">
            {typedArrayTypes.map((type, i) => (
              <motion.div
                key={type.name}
                className="p-2 rounded-lg border text-xs"
                style={{
                  borderColor: `${type.color}40`,
                  backgroundColor: `${type.color}10`,
                }}
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.5 + i * 0.05 }}
              >
                <div className="flex justify-between items-center">
                  <code className="font-mono" style={{ color: type.color }}>
                    {type.name}
                  </code>
                  <span className="text-white/50">{type.bytes}B</span>
                </div>
                <div className="text-white/40 mt-0.5">{type.range}</div>
              </motion.div>
            ))}
          </div>
        </GlassCard>
      </motion.div>
    </SlideLayout>
  );
}
