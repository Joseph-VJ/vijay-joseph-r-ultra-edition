import { motion } from 'framer-motion';
import { useState, useEffect } from 'react';
import { SlideLayout, SlideTitle, GlassCard, CodeBlock, AnimatedCodeComparison } from '@/components/ui';
import { Globe, Code, Zap, RefreshCw, Database, Shield } from 'lucide-react';

const restApiCode = `// RESTful API Design

// Express + TypeScript REST API
import express from 'express';
import { z } from 'zod';

const app = express();

// Resource: Users
// GET /users - List all users
// GET /users/:id - Get single user
// POST /users - Create user
// PUT /users/:id - Update user
// DELETE /users/:id - Delete user

// Validation schemas
const CreateUserSchema = z.object({
  email: z.string().email(),
  name: z.string().min(2).max(100),
  role: z.enum(['user', 'admin']).default('user'),
});

// HATEOAS - Hypermedia links
interface UserResource {
  id: string;
  email: string;
  name: string;
  _links: {
    self: { href: string };
    orders: { href: string };
    profile: { href: string };
  };
}

// Versioned endpoints
app.get('/api/v1/users', async (req, res) => {
  const { page = 1, limit = 20, sort = 'createdAt' } = req.query;
  
  const users = await db.users.findMany({
    skip: (page - 1) * limit,
    take: limit,
    orderBy: { [sort]: 'desc' },
  });
  
  res.json({
    data: users.map(toUserResource),
    meta: {
      page,
      limit,
      total: await db.users.count(),
    },
    _links: {
      self: { href: \`/api/v1/users?page=\${page}\` },
      next: { href: \`/api/v1/users?page=\${page + 1}\` },
    },
  });
});

// Proper status codes
app.post('/api/v1/users', async (req, res) => {
  const result = CreateUserSchema.safeParse(req.body);
  if (!result.success) {
    return res.status(400).json({ errors: result.error.issues });
  }
  
  const user = await db.users.create({ data: result.data });
  res.status(201).json(toUserResource(user));
});

// Idempotent updates
app.put('/api/v1/users/:id', async (req, res) => {
  const user = await db.users.update({
    where: { id: req.params.id },
    data: req.body,
  });
  res.json(toUserResource(user));
});`;

const graphqlCode = `# GraphQL API Design

# Schema Definition
type User {
  id: ID!
  email: String!
  name: String!
  role: Role!
  orders(first: Int, after: String): OrderConnection!
  profile: Profile
  createdAt: DateTime!
}

type Order {
  id: ID!
  status: OrderStatus!
  total: Float!
  items: [OrderItem!]!
  customer: User!
}

type Query {
  # Single resource
  user(id: ID!): User
  
  # Paginated list with filtering
  users(
    first: Int
    after: String
    filter: UserFilter
    orderBy: UserOrderBy
  ): UserConnection!
  
  # Viewer pattern for auth
  viewer: User
}

type Mutation {
  createUser(input: CreateUserInput!): CreateUserPayload!
  updateUser(id: ID!, input: UpdateUserInput!): UpdateUserPayload!
  deleteUser(id: ID!): DeleteUserPayload!
}

type Subscription {
  orderStatusChanged(orderId: ID!): Order!
  newOrder: Order!
}

# Resolver Implementation
const resolvers = {
  Query: {
    users: async (_, args, ctx) => {
      const { first = 20, after, filter } = args;
      
      return ctx.db.users.findMany({
        where: buildFilter(filter),
        take: first + 1,
        cursor: after ? { id: after } : undefined,
      });
    },
  },
  
  User: {
    // Field resolver - loaded on demand
    orders: async (user, args, ctx) => {
      return ctx.loaders.ordersByUser.load(user.id);
    },
  },
  
  Mutation: {
    createUser: async (_, { input }, ctx) => {
      const user = await ctx.db.users.create({ data: input });
      return { user, success: true };
    },
  },
};`;

const comparison = {
  left: {
    title: 'REST API',
    language: 'typescript' as const,
    code: `// Multiple requests needed
const user = await fetch('/api/users/1');
const orders = await fetch('/api/users/1/orders');
const profile = await fetch('/api/users/1/profile');

// Over-fetching: get all fields
// Under-fetching: need multiple requests

// Response
{
  "id": "1",
  "email": "john@example.com",
  "name": "John Doe",
  "role": "user",
  "address": "...",  // Not needed
  "phone": "...",    // Not needed
  "createdAt": "..."
}`,
  },
  right: {
    title: 'GraphQL',
    language: 'graphql' as const,
    code: `# Single request, exact data needed
query GetUserWithOrders {
  user(id: "1") {
    id
    name
    email
    orders(first: 5) {
      edges {
        node {
          id
          status
          total
        }
      }
    }
  }
}

# Response: exactly what you asked for
{
  "data": {
    "user": {
      "id": "1",
      "name": "John Doe",
      "email": "john@example.com",
      "orders": { ... }
    }
  }
}`,
  },
};

export default function Slide128({ isActive }: { isActive: boolean }) {
  const [activeTab, setActiveTab] = useState<'rest' | 'graphql'>('rest');

  useEffect(() => {
    if (!isActive) return;
    const interval = setInterval(() => {
      setActiveTab(prev => prev === 'rest' ? 'graphql' : 'rest');
    }, 6000);
    return () => clearInterval(interval);
  }, [isActive]);

  return (
    <SlideLayout>
      <SlideTitle subtitle="REST vs GraphQL - Design Principles & Trade-offs">
        API Design
      </SlideTitle>

      <div className="grid grid-cols-2 gap-4 flex-1">
        {/* REST */}
        <GlassCard className={`p-4 transition-all ${activeTab === 'rest' ? 'ring-2 ring-blue-500' : ''}`}>
          <h4 className="text-sm font-semibold mb-3 flex items-center gap-2">
            <Globe className="w-4 h-4 text-blue-400" />
            RESTful API
          </h4>
          <CodeBlock code={restApiCode} language="typescript" showLineNumbers={false} />
        </GlassCard>

        {/* GraphQL */}
        <GlassCard className={`p-4 transition-all ${activeTab === 'graphql' ? 'ring-2 ring-pink-500' : ''}`}>
          <h4 className="text-sm font-semibold mb-3 flex items-center gap-2">
            <Code className="w-4 h-4 text-pink-400" />
            GraphQL API
          </h4>
          <CodeBlock code={graphqlCode} language="graphql" showLineNumbers={false} />
        </GlassCard>
      </div>

      {/* Comparison */}
      <motion.div
        className="mt-4"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3 }}
      >
        <GlassCard className="p-4">
          <div className="grid grid-cols-2 gap-6">
            {/* Side by side comparison */}
            <div>
              <h5 className="text-xs font-semibold mb-3 flex items-center gap-2">
                <RefreshCw className="w-4 h-4 text-purple-400" />
                Request Comparison
              </h5>
              <AnimatedCodeComparison
                leftCode={comparison.left}
                rightCode={comparison.right}
              />
            </div>

            {/* Trade-offs */}
            <div>
              <h5 className="text-xs font-semibold mb-3 flex items-center gap-2">
                <Zap className="w-4 h-4 text-yellow-400" />
                When to Use
              </h5>

              <div className="grid grid-cols-2 gap-3">
                {/* REST pros/cons */}
                <div className="p-3 rounded-lg bg-blue-500/10 border border-blue-500/30">
                  <div className="text-xs font-semibold text-blue-400 mb-2 flex items-center gap-2">
                    <Globe className="w-3 h-3" /> REST
                  </div>
                  <div className="space-y-1 text-[10px]">
                    <div className="text-green-400">✓ Simple, well-understood</div>
                    <div className="text-green-400">✓ HTTP caching built-in</div>
                    <div className="text-green-400">✓ Stateless</div>
                    <div className="text-green-400">✓ Great tooling</div>
                    <div className="text-red-400">✗ Over/under-fetching</div>
                    <div className="text-red-400">✗ Multiple round trips</div>
                    <div className="text-red-400">✗ Versioning complexity</div>
                    <div className="text-white/50 mt-2 pt-2 border-t border-white/10">
                      Best for: Public APIs, simple CRUD
                    </div>
                  </div>
                </div>

                {/* GraphQL pros/cons */}
                <div className="p-3 rounded-lg bg-pink-500/10 border border-pink-500/30">
                  <div className="text-xs font-semibold text-pink-400 mb-2 flex items-center gap-2">
                    <Code className="w-3 h-3" /> GraphQL
                  </div>
                  <div className="space-y-1 text-[10px]">
                    <div className="text-green-400">✓ Single request</div>
                    <div className="text-green-400">✓ Exact data needed</div>
                    <div className="text-green-400">✓ Strong typing</div>
                    <div className="text-green-400">✓ Real-time subscriptions</div>
                    <div className="text-red-400">✗ Complex caching</div>
                    <div className="text-red-400">✗ N+1 query problem</div>
                    <div className="text-red-400">✗ Learning curve</div>
                    <div className="text-white/50 mt-2 pt-2 border-t border-white/10">
                      Best for: Mobile apps, complex UIs
                    </div>
                  </div>
                </div>
              </div>

              {/* Best practices */}
              <div className="mt-3 pt-3 border-t border-white/10">
                <div className="text-xs font-semibold mb-2 flex items-center gap-2">
                  <Shield className="w-3 h-3 text-green-400" />
                  API Best Practices
                </div>
                <div className="grid grid-cols-2 gap-2 text-[10px]">
                  {[
                    'Rate limiting',
                    'Authentication',
                    'Pagination',
                    'Error handling',
                    'Validation',
                    'Documentation',
                  ].map(practice => (
                    <div key={practice} className="flex items-center gap-1 text-white/60">
                      <Zap className="w-2 h-2 text-yellow-400" />
                      {practice}
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </GlassCard>
      </motion.div>
    </SlideLayout>
  );
}
