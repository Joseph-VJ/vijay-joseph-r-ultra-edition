import { motion } from 'framer-motion';
import { useState, useEffect } from 'react';
import { SlideLayout, SlideTitle, GlassCard, CodeBlock } from '@/components/ui';
import { Shield, Code, Box, Repeat, Zap, Settings } from 'lucide-react';

const angularComponentCode = `// Angular: Decorator-Based Components
import { Component, signal, computed, effect } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-counter',
  standalone: true,  // Angular 17+ standalone
  imports: [CommonModule],
  template: \`
    <button (click)="increment()">
      Count: {{ count() }}
    </button>
    <p>Doubled: {{ doubled() }}</p>
    
    @if (count() > 5) {
      <p>High count!</p>
    } @else {
      <p>Keep clicking...</p>
    }
    
    @for (item of items(); track item.id) {
      <div>{{ item.name }}</div>
    }
  \`,
  styles: [\`
    button { background: #dd0031; }
  \`]
})
export class CounterComponent {
  // Signals - Angular 16+ reactive primitives
  count = signal(0);
  items = signal([{ id: 1, name: 'Angular' }]);
  
  // Computed signals (derived state)
  doubled = computed(() => this.count() * 2);
  
  constructor() {
    // Effects (side effects)
    effect(() => {
      console.log(\`Count changed: \${this.count()}\`);
    });
  }
  
  increment() {
    this.count.update(c => c + 1);
  }
}`;

const angularDICode = `// Angular: Dependency Injection System
import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, BehaviorSubject } from 'rxjs';
import { map, tap, catchError } from 'rxjs/operators';

// Service with @Injectable decorator
@Injectable({ providedIn: 'root' })
export class UserService {
  // inject() function - new way
  private http = inject(HttpClient);
  
  // RxJS for async state
  private usersSubject = new BehaviorSubject<User[]>([]);
  users$ = this.usersSubject.asObservable();
  
  getUsers(): Observable<User[]> {
    return this.http.get<User[]>('/api/users').pipe(
      map(users => users.filter(u => u.active)),
      tap(users => this.usersSubject.next(users)),
      catchError(this.handleError)
    );
  }
}

// Component using the service
@Component({...})
export class UsersComponent {
  // Constructor injection (old way)
  constructor(private userService: UserService) {}
  
  // Or inject() (new way)
  private userService = inject(UserService);
  
  ngOnInit() {
    this.userService.getUsers().subscribe();
  }
}`;

const angularSignalsCode = `// Angular Signals Deep Dive
import { 
  signal, 
  computed, 
  effect, 
  untracked,
  WritableSignal,
  Signal
} from '@angular/core';

// Signal types
const count: WritableSignal<number> = signal(0);
const doubled: Signal<number> = computed(() => count() * 2);

// Signal operations
count.set(5);           // Set directly
count.update(c => c+1); // Update with function
count.mutate(c => c);   // Mutate (deprecated)

// Computed with multiple dependencies
const total = computed(() => {
  const a = signalA();
  const b = signalB();
  return a + b;
});

// Effect with cleanup
effect((onCleanup) => {
  const subscription = observable$.subscribe(
    value => count.set(value)
  );
  
  onCleanup(() => subscription.unsubscribe());
});

// Untracked access (don't create dependency)
effect(() => {
  console.log(count());           // Tracked
  console.log(untracked(other));  // Not tracked
});

// Signal-based inputs (Angular 17.1+)
@Component({...})
class MyComponent {
  name = input<string>();          // Optional
  id = input.required<number>();   // Required
  
  // Transform input
  upper = computed(() => this.name()?.toUpperCase());
}`;

export default function Slide89({ isActive }: { isActive: boolean }) {
  const [diStep, setDiStep] = useState(0);

  useEffect(() => {
    if (!isActive) {
      setDiStep(0);
      return;
    }

    const interval = setInterval(() => {
      setDiStep(prev => (prev + 1) % 4);
    }, 1200);

    return () => clearInterval(interval);
  }, [isActive]);

  const diFlow = [
    { label: 'Request', desc: 'Component needs service', icon: '📥' },
    { label: 'Lookup', desc: 'Check injector tree', icon: '🔍' },
    { label: 'Resolve', desc: 'Create or reuse instance', icon: '⚙️' },
    { label: 'Inject', desc: 'Provide to component', icon: '💉' },
  ];

  const angularConcepts = [
    { name: 'Components', desc: 'UI building blocks', color: 'bg-red-500' },
    { name: 'Services', desc: 'Business logic', color: 'bg-blue-500' },
    { name: 'Directives', desc: 'DOM manipulation', color: 'bg-green-500' },
    { name: 'Pipes', desc: 'Data transformation', color: 'bg-purple-500' },
    { name: 'Modules', desc: 'Code organization', color: 'bg-amber-500' },
    { name: 'Guards', desc: 'Route protection', color: 'bg-cyan-500' },
  ];

  return (
    <SlideLayout>
      <SlideTitle
        subtitle="Signals, DI, and Enterprise Patterns"
      >
        Angular: The Enterprise Framework
      </SlideTitle>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 flex-1">
        {/* Component Architecture */}
        <GlassCard className="p-4">
          <h4 className="text-sm font-semibold mb-3 flex items-center gap-2">
            <Box className="w-4 h-4 text-red-400" />
            Standalone Components
          </h4>
          <CodeBlock 
            code={angularComponentCode} 
            language="typescript" 
            showLineNumbers={false}
          />
        </GlassCard>

        {/* Dependency Injection */}
        <GlassCard className="p-4">
          <h4 className="text-sm font-semibold mb-3 flex items-center gap-2">
            <Shield className="w-4 h-4 text-blue-400" />
            Dependency Injection
          </h4>
          <CodeBlock 
            code={angularDICode} 
            language="typescript" 
            showLineNumbers={false}
          />
        </GlassCard>

        {/* Signals */}
        <GlassCard className="p-4">
          <h4 className="text-sm font-semibold mb-3 flex items-center gap-2">
            <Repeat className="w-4 h-4 text-purple-400" />
            Signals (Modern Reactivity)
          </h4>
          <CodeBlock 
            code={angularSignalsCode} 
            language="typescript" 
            showLineNumbers={false}
          />
        </GlassCard>
      </div>

      {/* DI Flow & Architecture */}
      <motion.div
        className="mt-4"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.4 }}
      >
        <GlassCard className="p-4">
          <h4 className="text-sm font-semibold mb-4 flex items-center gap-2">
            <Settings className="w-4 h-4 text-neon-pink-400" />
            Angular Architecture & DI Flow
          </h4>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {/* DI Flow */}
            <div className="space-y-4">
              <div className="text-xs text-white/50 mb-2">Dependency Injection Flow</div>
              <div className="flex items-center justify-between">
                {diFlow.map((step, i) => (
                  <motion.div
                    key={step.label}
                    className="flex-1 relative"
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.5 + i * 0.1 }}
                  >
                    <div className="flex flex-col items-center">
                      <motion.div
                        className={`w-14 h-14 rounded-xl flex items-center justify-center transition-all ${
                          i === diStep
                            ? 'bg-red-500/30 border-2 border-red-400 shadow-lg shadow-red-500/30'
                            : i < diStep
                            ? 'bg-matrix-green-500/20 border-2 border-matrix-green-400/50'
                            : 'bg-white/5 border-2 border-white/20'
                        }`}
                        animate={{ scale: i === diStep ? 1.1 : 1 }}
                      >
                        <span className="text-2xl">{step.icon}</span>
                      </motion.div>
                      <span className={`mt-2 text-xs font-semibold ${
                        i === diStep ? 'text-red-400' : 'text-white/50'
                      }`}>
                        {step.label}
                      </span>
                      <span className="text-[10px] text-white/40">{step.desc}</span>
                    </div>
                    
                    {i < diFlow.length - 1 && (
                      <motion.div
                        className="absolute top-7 right-0 translate-x-1/2 text-white/30"
                        animate={{
                          x: i < diStep ? [0, 5, 0] : 0,
                          opacity: i <= diStep ? 1 : 0.3,
                        }}
                        transition={{ duration: 0.5, repeat: i < diStep ? Infinity : 0 }}
                      >
                        →
                      </motion.div>
                    )}
                  </motion.div>
                ))}
              </div>
              
              {/* Injector Hierarchy */}
              <div className="mt-4 p-3 rounded-lg bg-white/5 border border-white/10">
                <div className="text-xs text-white/50 mb-2">Injector Hierarchy</div>
                <div className="space-y-1">
                  {[
                    { level: 'Platform Injector', scope: 'Browser APIs', indent: 0 },
                    { level: 'Root Injector', scope: 'App-wide services', indent: 1 },
                    { level: 'Module Injector', scope: 'Feature modules', indent: 2 },
                    { level: 'Element Injector', scope: 'Component tree', indent: 3 },
                  ].map((item, i) => (
                    <motion.div
                      key={item.level}
                      className="flex items-center gap-2"
                      style={{ paddingLeft: item.indent * 16 }}
                      initial={{ opacity: 0, x: -10 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: 0.7 + i * 0.1 }}
                    >
                      <div className="w-2 h-2 rounded-full bg-red-400" />
                      <span className="text-xs text-white/70">{item.level}</span>
                      <span className="text-xs text-white/40">({item.scope})</span>
                    </motion.div>
                  ))}
                </div>
              </div>
            </div>

            {/* Core Concepts */}
            <div className="space-y-4">
              <div className="text-xs text-white/50 mb-2">Core Angular Concepts</div>
              <div className="grid grid-cols-3 gap-2">
                {angularConcepts.map((concept, i) => (
                  <motion.div
                    key={concept.name}
                    className="p-3 rounded-lg bg-white/5 border border-white/10"
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ delay: 0.6 + i * 0.08 }}
                  >
                    <div className={`w-3 h-3 rounded-full ${concept.color} mb-2`} />
                    <div className="text-sm font-semibold text-white/80">{concept.name}</div>
                    <div className="text-[10px] text-white/40">{concept.desc}</div>
                  </motion.div>
                ))}
              </div>

              {/* Angular vs React/Vue */}
              <div className="p-3 rounded-lg bg-red-500/10 border border-red-400/30 mt-2">
                <div className="text-xs font-semibold text-red-400 mb-2">Angular Advantages</div>
                <div className="grid grid-cols-2 gap-2 text-xs">
                  {[
                    'Full framework (routing, forms, HTTP)',
                    'TypeScript-first by design',
                    'Powerful CLI (ng generate)',
                    'Enterprise-grade testing',
                    'Consistent project structure',
                    'AOT compilation by default',
                  ].map((item, i) => (
                    <div key={i} className="flex items-center gap-1 text-white/60">
                      <Zap className="w-3 h-3 text-red-400" />
                      {item}
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Version timeline */}
          <div className="grid grid-cols-5 gap-2 mt-4 pt-4 border-t border-white/10">
            {[
              { version: 'v14', feature: 'Standalone Components' },
              { version: 'v15', feature: 'Directive Composition' },
              { version: 'v16', feature: 'Signals (Developer Preview)' },
              { version: 'v17', feature: 'Built-in Control Flow' },
              { version: 'v18', feature: 'Zoneless (Experimental)' },
            ].map((v, i) => (
              <motion.div
                key={v.version}
                className="text-center p-2 rounded-lg bg-white/5"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.9 + i * 0.1 }}
              >
                <div className="text-sm font-bold text-red-400">{v.version}</div>
                <div className="text-[10px] text-white/50">{v.feature}</div>
              </motion.div>
            ))}
          </div>
        </GlassCard>
      </motion.div>
    </SlideLayout>
  );
}
