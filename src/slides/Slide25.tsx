import { motion } from 'framer-motion';
import { SlideLayout, SlideTitle, GlassCard, CodeBlock } from '@/components/ui';
import { Shield, Zap, AlertTriangle, Lock } from 'lucide-react';

const rustCode = `// Rust - Memory safety at compile time
fn main() {
    let s1 = String::from("hello");
    let s2 = s1;  // s1 is MOVED, not copied
    
    // println!("{}", s1); // ❌ Compile error!
    println!("{}", s2);    // ✅ Works
    
    // Borrowing
    let s3 = String::from("world");
    let len = calculate_length(&s3); // Borrow
    println!("{} is {} bytes", s3, len); // ✅ s3 still valid
}

fn calculate_length(s: &String) -> usize {
    s.len()
}`;

const cppCode = `// C++ - Manual memory management
#include <iostream>
#include <string>

int main() {
    std::string* s1 = new std::string("hello");
    std::string* s2 = s1;  // Pointer copy (danger!)
    
    std::cout << *s1 << std::endl;  // Works
    std::cout << *s2 << std::endl;  // Same memory!
    
    delete s1;  // Free memory
    // s2 is now dangling! 💥
    // std::cout << *s2; // Undefined behavior!
    
    return 0;
}

// No compile-time protection`;

const safetyComparison = [
  {
    issue: 'Null Pointer Dereference',
    rust: { status: 'prevented', note: 'Option<T> instead of null' },
    cpp: { status: 'possible', note: 'Runtime crash' },
    java: { status: 'possible', note: 'NullPointerException' },
  },
  {
    issue: 'Buffer Overflow',
    rust: { status: 'prevented', note: 'Bounds checking' },
    cpp: { status: 'possible', note: 'Security vulnerability' },
    java: { status: 'prevented', note: 'ArrayIndexOutOfBounds' },
  },
  {
    issue: 'Use After Free',
    rust: { status: 'prevented', note: 'Ownership system' },
    cpp: { status: 'possible', note: 'Undefined behavior' },
    java: { status: 'prevented', note: 'GC handles it' },
  },
  {
    issue: 'Data Races',
    rust: { status: 'prevented', note: 'Send + Sync traits' },
    cpp: { status: 'possible', note: 'Requires careful locking' },
    java: { status: 'possible', note: 'Requires synchronization' },
  },
  {
    issue: 'Memory Leaks',
    rust: { status: 'unlikely', note: 'RAII, but Rc cycles possible' },
    cpp: { status: 'possible', note: 'Smart pointers help' },
    java: { status: 'possible', note: 'GC, but references can leak' },
  },
];

export default function Slide25({ isActive }: { isActive: boolean }) {
  return (
    <SlideLayout>
      <SlideTitle
        subtitle="How Rust achieves C++ performance with memory safety"
      >
        Rust vs C++: The Memory Safety Battle
      </SlideTitle>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 flex-1">
        {/* Rust code */}
        <GlassCard className="p-4">
          <h4 className="text-sm font-semibold mb-3 flex items-center gap-2">
            <Shield className="w-4 h-4 text-orange-400" />
            Rust - Compile-time Safety
          </h4>
          <CodeBlock code={rustCode} language="rust" showLineNumbers={false} />
        </GlassCard>

        {/* C++ code */}
        <GlassCard className="p-4">
          <h4 className="text-sm font-semibold mb-3 flex items-center gap-2">
            <AlertTriangle className="w-4 h-4 text-blue-400" />
            C++ - Manual Management
          </h4>
          <CodeBlock code={cppCode} language="cpp" showLineNumbers={false} />
        </GlassCard>

        {/* Safety comparison table */}
        <GlassCard className="p-4 lg:col-span-2">
          <h4 className="text-sm font-semibold mb-4 flex items-center gap-2">
            <Lock className="w-4 h-4 text-matrix-green-400" />
            Memory Safety Comparison
          </h4>
          
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-white/10">
                  <th className="text-left py-2 px-3 text-white/60">Issue</th>
                  <th className="text-center py-2 px-3 text-orange-400">Rust</th>
                  <th className="text-center py-2 px-3 text-blue-400">C++</th>
                  <th className="text-center py-2 px-3 text-amber-400">Java</th>
                </tr>
              </thead>
              <tbody>
                {safetyComparison.map((row, i) => (
                  <motion.tr
                    key={row.issue}
                    className="border-b border-white/5"
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: i * 0.05 }}
                  >
                    <td className="py-2 px-3 font-medium">{row.issue}</td>
                    <td className="text-center py-2 px-3">
                      <span className={`text-xs px-2 py-0.5 rounded ${
                        row.rust.status === 'prevented' 
                          ? 'bg-matrix-green-500/20 text-matrix-green-400' 
                          : 'bg-amber-500/20 text-amber-400'
                      }`}>
                        {row.rust.status === 'prevented' ? '✓' : '~'} {row.rust.note}
                      </span>
                    </td>
                    <td className="text-center py-2 px-3">
                      <span className={`text-xs px-2 py-0.5 rounded ${
                        row.cpp.status === 'prevented' 
                          ? 'bg-matrix-green-500/20 text-matrix-green-400' 
                          : 'bg-red-500/20 text-red-400'
                      }`}>
                        {row.cpp.status === 'prevented' ? '✓' : '✗'} {row.cpp.note}
                      </span>
                    </td>
                    <td className="text-center py-2 px-3">
                      <span className={`text-xs px-2 py-0.5 rounded ${
                        row.java.status === 'prevented' 
                          ? 'bg-matrix-green-500/20 text-matrix-green-400' 
                          : 'bg-red-500/20 text-red-400'
                      }`}>
                        {row.java.status === 'prevented' ? '✓' : '✗'} {row.java.note}
                      </span>
                    </td>
                  </motion.tr>
                ))}
              </tbody>
            </table>
          </div>
        </GlassCard>
      </div>

      {/* Bottom insight */}
      <motion.div
        className="mt-4 p-3 rounded-xl bg-orange-500/10 border border-orange-500/30"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.5 }}
      >
        <p className="text-center text-sm">
          <span className="text-orange-400 font-semibold">🦀 Rust's Secret:</span>{' '}
          <span className="text-white/80">
            The borrow checker is like having a senior engineer review every line of your memory management at compile time. Annoying at first, invaluable in production.
          </span>
        </p>
      </motion.div>
    </SlideLayout>
  );
}
