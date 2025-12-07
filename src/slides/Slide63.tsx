import { motion } from 'framer-motion';
import { useState, useEffect } from 'react';
import { SlideLayout, SlideTitle, GlassCard, CodeBlock } from '@/components/ui';
import { Network, ArrowLeftRight, MessageSquare, RefreshCw, Zap, Globe } from 'lucide-react';

const graphqlServerCode = `// GraphQL Server with Apollo
import { ApolloServer } from '@apollo/server';
import { startStandaloneServer } from '@apollo/server/standalone';

const typeDefs = \`#graphql
  type User {
    id: ID!
    name: String!
    email: String!
    posts: [Post!]!
  }
  
  type Post {
    id: ID!
    title: String!
    author: User!
  }
  
  type Query {
    users: [User!]!
    user(id: ID!): User
  }
  
  type Mutation {
    createUser(name: String!, email: String!): User!
  }
\`;

const resolvers = {
  Query: {
    users: () => db.users.findMany(),
    user: (_, { id }) => db.users.findUnique({ where: { id } }),
  },
  User: {
    posts: (parent) => db.posts.findMany({ where: { authorId: parent.id } }),
  },
};

const server = new ApolloServer({ typeDefs, resolvers });
await startStandaloneServer(server, { listen: { port: 4000 } });`;

const trpcCode = `// tRPC - End-to-End Type Safety
import { initTRPC } from '@trpc/server';
import { z } from 'zod';

const t = initTRPC.create();

const appRouter = t.router({
  user: t.router({
    list: t.procedure.query(async () => {
      return db.user.findMany();
    }),
    
    byId: t.procedure
      .input(z.string())
      .query(async ({ input }) => {
        return db.user.findUnique({ where: { id: input } });
      }),
    
    create: t.procedure
      .input(z.object({
        name: z.string().min(1),
        email: z.string().email(),
      }))
      .mutation(async ({ input }) => {
        return db.user.create({ data: input });
      }),
  }),
});

export type AppRouter = typeof appRouter;

// Client (full type inference!)
const user = await trpc.user.byId.query('123');
// user is typed as User | null`;

const grpcCode = `// gRPC Server (Protocol Buffers)
import * as grpc from '@grpc/grpc-js';
import * as protoLoader from '@grpc/proto-loader';

// user.proto
syntax = "proto3";

service UserService {
  rpc GetUser (GetUserRequest) returns (User);
  rpc ListUsers (Empty) returns (stream User);
  rpc CreateUser (CreateUserRequest) returns (User);
}

message User {
  string id = 1;
  string name = 2;
  string email = 3;
}

// Server implementation
const server = new grpc.Server();
server.addService(userProto.UserService.service, {
  getUser: async (call, callback) => {
    const user = await db.users.findUnique({
      where: { id: call.request.id }
    });
    callback(null, user);
  },
  listUsers: async (call) => {
    const users = await db.users.findMany();
    users.forEach(user => call.write(user));
    call.end();
  },
});`;

const protocols = [
  { 
    name: 'REST', 
    transport: 'HTTP', 
    format: 'JSON',
    typing: 'None/OpenAPI',
    streaming: '❌',
    color: '#10b981' 
  },
  { 
    name: 'GraphQL', 
    transport: 'HTTP', 
    format: 'JSON',
    typing: 'Schema',
    streaming: 'Subscriptions',
    color: '#e535ab' 
  },
  { 
    name: 'tRPC', 
    transport: 'HTTP', 
    format: 'JSON',
    typing: 'TypeScript',
    streaming: 'Subscriptions',
    color: '#398ccb' 
  },
  { 
    name: 'gRPC', 
    transport: 'HTTP/2', 
    format: 'Protobuf',
    typing: 'Protobuf',
    streaming: 'Bi-directional',
    color: '#244c5a' 
  },
];

export default function Slide63({ isActive }: { isActive: boolean }) {
  return (
    <SlideLayout>
      <SlideTitle
        subtitle="REST vs GraphQL vs tRPC vs gRPC"
      >
        API Protocols Comparison
      </SlideTitle>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 flex-1">
        {/* GraphQL */}
        <GlassCard className="p-4">
          <h4 className="text-sm font-semibold mb-3 flex items-center gap-2">
            <Network className="w-4 h-4" style={{ color: '#e535ab' }} />
            GraphQL
          </h4>
          <CodeBlock 
            code={graphqlServerCode} 
            language="typescript" 
            showLineNumbers={false}
          />
        </GlassCard>

        {/* tRPC */}
        <GlassCard className="p-4">
          <h4 className="text-sm font-semibold mb-3 flex items-center gap-2">
            <ArrowLeftRight className="w-4 h-4 text-cyan-400" />
            tRPC
          </h4>
          <CodeBlock 
            code={trpcCode} 
            language="typescript" 
            showLineNumbers={false}
          />
        </GlassCard>

        {/* gRPC */}
        <GlassCard className="p-4">
          <h4 className="text-sm font-semibold mb-3 flex items-center gap-2">
            <MessageSquare className="w-4 h-4 text-gray-400" />
            gRPC
          </h4>
          <CodeBlock 
            code={grpcCode} 
            language="typescript" 
            showLineNumbers={false}
          />
        </GlassCard>
      </div>

      {/* Comparison table */}
      <motion.div
        className="mt-4"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.4 }}
      >
        <GlassCard className="p-4">
          <h4 className="text-sm font-semibold mb-4 flex items-center gap-2">
            <Zap className="w-4 h-4 text-neon-pink-400" />
            Protocol Comparison
          </h4>

          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-white/10">
                  <th className="py-2 px-3 text-left text-white/50">Protocol</th>
                  <th className="py-2 px-3 text-left text-white/50">Transport</th>
                  <th className="py-2 px-3 text-left text-white/50">Format</th>
                  <th className="py-2 px-3 text-left text-white/50">Type Safety</th>
                  <th className="py-2 px-3 text-left text-white/50">Streaming</th>
                  <th className="py-2 px-3 text-left text-white/50">Best For</th>
                </tr>
              </thead>
              <tbody>
                {protocols.map((p, i) => (
                  <motion.tr
                    key={p.name}
                    className="border-b border-white/5"
                    initial={{ opacity: 0, x: -10 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.5 + i * 0.1 }}
                  >
                    <td className="py-2 px-3 font-semibold" style={{ color: p.color }}>
                      {p.name}
                    </td>
                    <td className="py-2 px-3 text-white/70">{p.transport}</td>
                    <td className="py-2 px-3 text-white/70">{p.format}</td>
                    <td className="py-2 px-3 text-white/70">{p.typing}</td>
                    <td className="py-2 px-3 text-white/70">{p.streaming}</td>
                    <td className="py-2 px-3 text-white/50 text-xs">
                      {p.name === 'REST' && 'Simple CRUD, public APIs'}
                      {p.name === 'GraphQL' && 'Complex data, multiple clients'}
                      {p.name === 'tRPC' && 'Full-stack TS, same team'}
                      {p.name === 'gRPC' && 'Microservices, high perf'}
                    </td>
                  </motion.tr>
                ))}
              </tbody>
            </table>
          </div>
        </GlassCard>
      </motion.div>
    </SlideLayout>
  );
}
