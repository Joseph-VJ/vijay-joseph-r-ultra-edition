import { motion } from 'framer-motion';
import { useState, useEffect } from 'react';
import { SlideLayout, SlideTitle, GlassCard, CodeBlock } from '@/components/ui';
import { Store, Zap, Box, Repeat, Layers, Globe } from 'lucide-react';

const zustandCode = `// Zustand: Simple & Performant State
import { create } from 'zustand';
import { persist, devtools } from 'zustand/middleware';

interface TodoStore {
  todos: Todo[];
  filter: 'all' | 'active' | 'done';
  // Actions
  addTodo: (text: string) => void;
  toggleTodo: (id: string) => void;
  setFilter: (filter: 'all' | 'active' | 'done') => void;
}

const useTodoStore = create<TodoStore>()(
  devtools(
    persist(
      (set, get) => ({
        todos: [],
        filter: 'all',
        
        addTodo: (text) => set((state) => ({
          todos: [...state.todos, { 
            id: crypto.randomUUID(), 
            text, 
            done: false 
          }]
        })),
        
        toggleTodo: (id) => set((state) => ({
          todos: state.todos.map(t =>
            t.id === id ? { ...t, done: !t.done } : t
          )
        })),
        
        setFilter: (filter) => set({ filter }),
      }),
      { name: 'todo-storage' }
    )
  )
);

// Usage - only re-renders when selected state changes!
function TodoList() {
  const todos = useTodoStore(state => state.todos);
  const filter = useTodoStore(state => state.filter);
  
  const filteredTodos = todos.filter(t => 
    filter === 'all' ? true :
    filter === 'active' ? !t.done : t.done
  );
  
  return <>{filteredTodos.map(...)}</>;
}`;

const jotaiCode = `// Jotai: Atomic State Management
import { atom, useAtom, useAtomValue, useSetAtom } from 'jotai';
import { atomWithStorage, atomWithQuery } from 'jotai/utils';

// Primitive atoms
const countAtom = atom(0);
const nameAtom = atom('');

// Derived atoms (like selectors)
const doubledAtom = atom((get) => get(countAtom) * 2);

// Read-Write derived atom
const decrementAtom = atom(
  (get) => get(countAtom),
  (get, set, diff: number) => {
    set(countAtom, get(countAtom) - diff);
  }
);

// Async atoms (auto-suspense!)
const userAtom = atom(async () => {
  const res = await fetch('/api/user');
  return res.json();
});

// Persistent atoms (localStorage)
const themeAtom = atomWithStorage('theme', 'dark');

// Atoms with query (TanStack Query integration)
const postsAtom = atomWithQuery(() => ({
  queryKey: ['posts'],
  queryFn: async () => {
    const res = await fetch('/api/posts');
    return res.json();
  },
}));

// Usage
function Counter() {
  const [count, setCount] = useAtom(countAtom);
  const doubled = useAtomValue(doubledAtom);
  
  return (
    <button onClick={() => setCount(c => c + 1)}>
      {count} × 2 = {doubled}
    </button>
  );
}`;

const reduxCode = `// Redux Toolkit: Modern Redux
import { createSlice, configureStore } from '@reduxjs/toolkit';
import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query';

// Slice = reducer + actions in one
const todosSlice = createSlice({
  name: 'todos',
  initialState: [] as Todo[],
  reducers: {
    // Immer lets us "mutate" immutably
    addTodo: (state, action: PayloadAction<string>) => {
      state.push({
        id: crypto.randomUUID(),
        text: action.payload,
        done: false,
      });
    },
    toggleTodo: (state, action: PayloadAction<string>) => {
      const todo = state.find(t => t.id === action.payload);
      if (todo) todo.done = !todo.done;
    },
  },
});

// RTK Query for data fetching
const api = createApi({
  baseQuery: fetchBaseQuery({ baseUrl: '/api' }),
  tagTypes: ['Post'],
  endpoints: (builder) => ({
    getPosts: builder.query<Post[], void>({
      query: () => 'posts',
      providesTags: ['Post'],
    }),
    addPost: builder.mutation<Post, Partial<Post>>({
      query: (body) => ({
        url: 'posts',
        method: 'POST',
        body,
      }),
      invalidatesTags: ['Post'],
    }),
  }),
});

export const { addTodo, toggleTodo } = todosSlice.actions;
export const { useGetPostsQuery, useAddPostMutation } = api;`;

const tanstackCode = `// TanStack Query: Server State Management
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';

// Query: Fetch + Cache + Refetch
function Posts() {
  const { data, isLoading, error, refetch } = useQuery({
    queryKey: ['posts'],
    queryFn: () => fetch('/api/posts').then(r => r.json()),
    staleTime: 1000 * 60 * 5, // 5 min fresh
    gcTime: 1000 * 60 * 30,   // 30 min cache
    refetchOnWindowFocus: true,
  });
  
  if (isLoading) return <Spinner />;
  if (error) return <Error error={error} />;
  return <PostList posts={data} />;
}

// Mutation with Optimistic Updates
function CreatePost() {
  const queryClient = useQueryClient();
  
  const mutation = useMutation({
    mutationFn: (newPost: Post) => 
      fetch('/api/posts', {
        method: 'POST',
        body: JSON.stringify(newPost),
      }),
    
    // Optimistic update
    onMutate: async (newPost) => {
      await queryClient.cancelQueries(['posts']);
      const prev = queryClient.getQueryData(['posts']);
      queryClient.setQueryData(['posts'], (old) => [...old, newPost]);
      return { prev };
    },
    
    onError: (err, _, context) => {
      queryClient.setQueryData(['posts'], context.prev);
    },
    
    onSettled: () => {
      queryClient.invalidateQueries(['posts']);
    },
  });
}`;

export default function Slide95({ isActive }: { isActive: boolean }) {
  const [activeLib, setActiveLib] = useState(0);

  useEffect(() => {
    if (!isActive) {
      setActiveLib(0);
      return;
    }

    const interval = setInterval(() => {
      setActiveLib(prev => (prev + 1) % 4);
    }, 3000);

    return () => clearInterval(interval);
  }, [isActive]);

  const libraries = [
    { 
      name: 'Zustand',
      icon: '🐻',
      type: 'Client State',
      size: '~1KB',
      boilerplate: 'Minimal',
      color: 'text-amber-400',
      useCase: 'Simple to medium apps'
    },
    { 
      name: 'Jotai',
      icon: '👻',
      type: 'Atomic State',
      size: '~2KB',
      boilerplate: 'Minimal',
      color: 'text-purple-400',
      useCase: 'Fine-grained updates'
    },
    { 
      name: 'Redux Toolkit',
      icon: '🔮',
      type: 'Flux Pattern',
      size: '~10KB',
      boilerplate: 'Medium',
      color: 'text-violet-400',
      useCase: 'Large enterprise apps'
    },
    { 
      name: 'TanStack Query',
      icon: '🔄',
      type: 'Server State',
      size: '~12KB',
      boilerplate: 'Low',
      color: 'text-red-400',
      useCase: 'Data fetching + cache'
    },
  ];

  return (
    <SlideLayout>
      <SlideTitle
        subtitle="Zustand, Jotai, Redux, TanStack Query"
      >
        State Management: Pick Your Weapon
      </SlideTitle>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 flex-1">
        {/* Zustand */}
        <GlassCard className="p-4">
          <h4 className="text-sm font-semibold mb-3 flex items-center gap-2">
            <Store className="w-4 h-4 text-amber-400" />
            Zustand (Simple & Fast)
          </h4>
          <CodeBlock 
            code={zustandCode} 
            language="typescript" 
            showLineNumbers={false}
          />
        </GlassCard>

        {/* Jotai */}
        <GlassCard className="p-4">
          <h4 className="text-sm font-semibold mb-3 flex items-center gap-2">
            <Box className="w-4 h-4 text-purple-400" />
            Jotai (Atomic)
          </h4>
          <CodeBlock 
            code={jotaiCode} 
            language="typescript" 
            showLineNumbers={false}
          />
        </GlassCard>

        {/* Redux Toolkit */}
        <GlassCard className="p-4">
          <h4 className="text-sm font-semibold mb-3 flex items-center gap-2">
            <Layers className="w-4 h-4 text-violet-400" />
            Redux Toolkit
          </h4>
          <CodeBlock 
            code={reduxCode} 
            language="typescript" 
            showLineNumbers={false}
          />
        </GlassCard>

        {/* TanStack Query */}
        <GlassCard className="p-4">
          <h4 className="text-sm font-semibold mb-3 flex items-center gap-2">
            <Repeat className="w-4 h-4 text-red-400" />
            TanStack Query (Server State)
          </h4>
          <CodeBlock 
            code={tanstackCode} 
            language="typescript" 
            showLineNumbers={false}
          />
        </GlassCard>
      </div>

      {/* Comparison */}
      <motion.div
        className="mt-4"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.4 }}
      >
        <GlassCard className="p-4">
          <h4 className="text-sm font-semibold mb-4 flex items-center gap-2">
            <Zap className="w-4 h-4 text-neon-pink-400" />
            State Management Comparison
          </h4>

          <div className="grid grid-cols-4 gap-4">
            {libraries.map((lib, i) => (
              <motion.div
                key={lib.name}
                className={`p-4 rounded-xl border-2 transition-all cursor-pointer ${
                  i === activeLib
                    ? 'bg-white/10 border-white/50 shadow-lg'
                    : 'bg-white/5 border-white/10 hover:border-white/30'
                }`}
                onClick={() => setActiveLib(i)}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.5 + i * 0.1 }}
                whileHover={{ scale: 1.02 }}
              >
                <div className="flex items-center gap-2 mb-3">
                  <span className="text-2xl">{lib.icon}</span>
                  <div className={`text-lg font-bold ${lib.color}`}>{lib.name}</div>
                </div>

                <div className="space-y-2 text-xs">
                  <div className="flex justify-between">
                    <span className="text-white/40">Type</span>
                    <span className="text-white/70">{lib.type}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-white/40">Size</span>
                    <span className="text-matrix-green-400">{lib.size}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-white/40">Boilerplate</span>
                    <span className="text-white/70">{lib.boilerplate}</span>
                  </div>
                </div>

                <div className="mt-3 pt-3 border-t border-white/10">
                  <div className="text-[10px] text-white/50">Best for</div>
                  <div className={`text-xs font-semibold ${lib.color}`}>{lib.useCase}</div>
                </div>
              </motion.div>
            ))}
          </div>

          {/* Decision matrix */}
          <div className="grid grid-cols-4 gap-3 mt-4 pt-4 border-t border-white/10">
            {[
              { 
                scenario: 'Small App',
                choice: 'Zustand',
                icon: '📱'
              },
              { 
                scenario: 'Recoil-like DX',
                choice: 'Jotai',
                icon: '⚛️'
              },
              { 
                scenario: 'Enterprise',
                choice: 'Redux Toolkit',
                icon: '🏢'
              },
              { 
                scenario: 'API Heavy',
                choice: 'TanStack Query',
                icon: '🌐'
              },
            ].map((item, i) => (
              <motion.div
                key={item.scenario}
                className="text-center p-3 rounded-lg bg-white/5"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.8 + i * 0.1 }}
              >
                <div className="text-xl mb-1">{item.icon}</div>
                <div className="text-xs text-white/50">{item.scenario}</div>
                <div className="text-sm font-bold text-violet-400">{item.choice}</div>
              </motion.div>
            ))}
          </div>
        </GlassCard>
      </motion.div>
    </SlideLayout>
  );
}
