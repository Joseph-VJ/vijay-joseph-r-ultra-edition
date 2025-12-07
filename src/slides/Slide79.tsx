import { motion } from 'framer-motion';
import { useState, useEffect } from 'react';
import { SlideLayout, SlideTitle, GlassCard, CodeBlock } from '@/components/ui';
import { Code, Database, RefreshCw, GitBranch, Shield, Zap } from 'lucide-react';

const prismaCode = `// Prisma ORM - Type-safe Database Access
// schema.prisma
datasource db {
  provider = "postgresql"
  url      = env("DATABASE_URL")
}

generator client {
  provider = "prisma-client-js"
}

model User {
  id        String   @id @default(cuid())
  email     String   @unique
  name      String?
  posts     Post[]   @relation("UserPosts")
  profile   Profile?
  createdAt DateTime @default(now())
  updatedAt DateTime @updatedAt
}

model Post {
  id        String   @id @default(cuid())
  title     String
  content   String?
  published Boolean  @default(false)
  author    User     @relation("UserPosts", fields: [authorId], references: [id])
  authorId  String
  tags      Tag[]    @relation("PostTags")
  @@index([authorId])
}

// Type-safe queries
const user = await prisma.user.findUnique({
  where: { email: 'alice@example.com' },
  include: { 
    posts: { where: { published: true } },
    profile: true
  }
});

// Transactions
await prisma.$transaction([
  prisma.user.update({ where: { id }, data: { balance: { decrement: 100 } } }),
  prisma.order.create({ data: { userId: id, total: 100 } })
]);`;

const drizzleCode = `// Drizzle ORM - SQL-like Type Safety
import { pgTable, serial, text, timestamp, boolean, integer } from 'drizzle-orm/pg-core';
import { drizzle } from 'drizzle-orm/node-postgres';
import { eq, and, desc, sql } from 'drizzle-orm';

// Schema definition
export const users = pgTable('users', {
  id: serial('id').primaryKey(),
  email: text('email').unique().notNull(),
  name: text('name'),
  createdAt: timestamp('created_at').defaultNow()
});

export const posts = pgTable('posts', {
  id: serial('id').primaryKey(),
  title: text('title').notNull(),
  content: text('content'),
  published: boolean('published').default(false),
  authorId: integer('author_id').references(() => users.id)
});

// Type-safe queries (feels like SQL!)
const db = drizzle(pool);

const result = await db
  .select({
    userName: users.name,
    postCount: sql\`count(\${posts.id})\`
  })
  .from(users)
  .leftJoin(posts, eq(posts.authorId, users.id))
  .where(eq(users.email, 'alice@example.com'))
  .groupBy(users.id)
  .orderBy(desc(sql\`count(\${posts.id})\`))
  .limit(10);

// Prepared statements
const getUser = db.query.users.findFirst({
  where: eq(users.id, sql.placeholder('id')),
  with: { posts: true }
}).prepare('get_user');

await getUser.execute({ id: 1 });`;

const migrationsCode = `// Database Migrations

// 1. Prisma Migrations
// Generate migration
npx prisma migrate dev --name add_user_role

// Apply in production
npx prisma migrate deploy

// Generated SQL:
-- migration.sql
ALTER TABLE "User" ADD COLUMN "role" TEXT NOT NULL DEFAULT 'user';
CREATE INDEX "User_role_idx" ON "User"("role");

// 2. Drizzle Kit Migrations
npx drizzle-kit generate:pg --schema=./src/schema.ts

// 3. Raw Migration (Node.js)
import { migrate } from 'postgres-migrations';

await migrate({
  database: process.env.DATABASE_URL,
  dir: 'migrations/',
  direction: 'up'
});

// 4. Migration Best Practices
const migration = {
  // Always reversible
  up: async (db) => {
    await db.query(\`
      ALTER TABLE users ADD COLUMN role VARCHAR(50);
      UPDATE users SET role = 'user' WHERE role IS NULL;
      ALTER TABLE users ALTER COLUMN role SET NOT NULL;
    \`);
  },
  down: async (db) => {
    await db.query('ALTER TABLE users DROP COLUMN role');
  }
};

// 5. Zero-Downtime Migrations
// Step 1: Add nullable column
// Step 2: Backfill data (in batches)
// Step 3: Add NOT NULL constraint
// Step 4: Deploy new code
// Step 5: Remove old column (if any)`;

const orms = [
  { name: 'Prisma', type: 'Full ORM', typeSafety: 100, dx: 95, perf: 80, learning: 'Easy' },
  { name: 'Drizzle', type: 'SQL Builder', typeSafety: 100, dx: 90, perf: 95, learning: 'Medium' },
  { name: 'TypeORM', type: 'Full ORM', typeSafety: 85, dx: 80, perf: 75, learning: 'Medium' },
  { name: 'Knex.js', type: 'Query Builder', typeSafety: 60, dx: 85, perf: 90, learning: 'Easy' },
  { name: 'Sequelize', type: 'Full ORM', typeSafety: 70, dx: 75, perf: 70, learning: 'Medium' },
];

export default function Slide79({ isActive }: { isActive: boolean }) {
  const [selectedOrm, setSelectedOrm] = useState(0);

  useEffect(() => {
    if (!isActive) {
      setSelectedOrm(0);
      return;
    }

    const interval = setInterval(() => {
      setSelectedOrm(prev => (prev + 1) % orms.length);
    }, 2500);

    return () => clearInterval(interval);
  }, [isActive]);

  return (
    <SlideLayout>
      <SlideTitle
        subtitle="Type-Safe Database Access & Schema Evolution"
      >
        ORMs & Migrations
      </SlideTitle>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 flex-1">
        {/* Prisma */}
        <GlassCard className="p-4">
          <h4 className="text-sm font-semibold mb-3 flex items-center gap-2">
            <Code className="w-4 h-4 text-cyber-violet-400" />
            Prisma ORM
          </h4>
          <CodeBlock 
            code={prismaCode} 
            language="typescript" 
            showLineNumbers={false}
          />
        </GlassCard>

        {/* Drizzle */}
        <GlassCard className="p-4">
          <h4 className="text-sm font-semibold mb-3 flex items-center gap-2">
            <Database className="w-4 h-4 text-matrix-green-400" />
            Drizzle ORM
          </h4>
          <CodeBlock 
            code={drizzleCode} 
            language="typescript" 
            showLineNumbers={false}
          />
        </GlassCard>

        {/* Migrations */}
        <GlassCard className="p-4">
          <h4 className="text-sm font-semibold mb-3 flex items-center gap-2">
            <RefreshCw className="w-4 h-4 text-amber-400" />
            Migrations
          </h4>
          <CodeBlock 
            code={migrationsCode} 
            language="typescript" 
            showLineNumbers={false}
          />
        </GlassCard>
      </div>

      {/* ORM Comparison */}
      <motion.div
        className="mt-4"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.4 }}
      >
        <GlassCard className="p-4">
          <h4 className="text-sm font-semibold mb-4 flex items-center gap-2">
            <GitBranch className="w-4 h-4 text-neon-pink-400" />
            ORM Comparison Matrix
          </h4>

          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-white/10">
                  <th className="text-left py-2 px-3">ORM</th>
                  <th className="text-left py-2 px-3">Type</th>
                  <th className="text-center py-2 px-3">Type Safety</th>
                  <th className="text-center py-2 px-3">DX</th>
                  <th className="text-center py-2 px-3">Performance</th>
                  <th className="text-center py-2 px-3">Learning</th>
                </tr>
              </thead>
              <tbody>
                {orms.map((orm, i) => (
                  <motion.tr
                    key={orm.name}
                    className={`border-b border-white/5 transition-all cursor-pointer ${
                      i === selectedOrm ? 'bg-cyber-violet-500/20' : 'hover:bg-white/5'
                    }`}
                    onClick={() => setSelectedOrm(i)}
                    initial={{ opacity: 0, x: -10 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.5 + i * 0.1 }}
                  >
                    <td className={`py-2 px-3 font-semibold ${
                      i === selectedOrm ? 'text-cyber-violet-400' : 'text-white/80'
                    }`}>
                      {orm.name}
                    </td>
                    <td className="py-2 px-3 text-white/60">{orm.type}</td>
                    <td className="py-2 px-3">
                      <div className="flex items-center justify-center gap-2">
                        <div className="w-16 h-1.5 bg-white/10 rounded-full overflow-hidden">
                          <motion.div
                            className="h-full bg-matrix-green-400 rounded-full"
                            initial={{ width: 0 }}
                            animate={{ width: `${orm.typeSafety}%` }}
                            transition={{ delay: 0.6 + i * 0.1, duration: 0.5 }}
                          />
                        </div>
                        <span className="text-xs text-white/50 w-8">{orm.typeSafety}%</span>
                      </div>
                    </td>
                    <td className="py-2 px-3">
                      <div className="flex items-center justify-center gap-2">
                        <div className="w-16 h-1.5 bg-white/10 rounded-full overflow-hidden">
                          <motion.div
                            className="h-full bg-cyber-violet-400 rounded-full"
                            initial={{ width: 0 }}
                            animate={{ width: `${orm.dx}%` }}
                            transition={{ delay: 0.6 + i * 0.1, duration: 0.5 }}
                          />
                        </div>
                        <span className="text-xs text-white/50 w-8">{orm.dx}%</span>
                      </div>
                    </td>
                    <td className="py-2 px-3">
                      <div className="flex items-center justify-center gap-2">
                        <div className="w-16 h-1.5 bg-white/10 rounded-full overflow-hidden">
                          <motion.div
                            className="h-full bg-amber-400 rounded-full"
                            initial={{ width: 0 }}
                            animate={{ width: `${orm.perf}%` }}
                            transition={{ delay: 0.6 + i * 0.1, duration: 0.5 }}
                          />
                        </div>
                        <span className="text-xs text-white/50 w-8">{orm.perf}%</span>
                      </div>
                    </td>
                    <td className={`py-2 px-3 text-center text-xs ${
                      orm.learning === 'Easy' ? 'text-matrix-green-400' :
                      orm.learning === 'Medium' ? 'text-amber-400' : 'text-red-400'
                    }`}>
                      {orm.learning}
                    </td>
                  </motion.tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* Migration best practices */}
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 mt-4 pt-4 border-t border-white/10">
            {[
              { icon: Shield, label: 'Version Control', desc: 'Track all migrations in git' },
              { icon: RefreshCw, label: 'Reversible', desc: 'Always have down migration' },
              { icon: Zap, label: 'Idempotent', desc: 'Safe to run multiple times' },
              { icon: Database, label: 'Test First', desc: 'Run on staging before prod' },
            ].map((practice, i) => {
              const Icon = practice.icon;
              return (
                <motion.div
                  key={practice.label}
                  className="flex items-center gap-3 p-2 rounded-lg bg-white/5"
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.8 + i * 0.1 }}
                >
                  <Icon className="w-5 h-5 text-cyber-violet-400" />
                  <div>
                    <div className="text-xs font-semibold">{practice.label}</div>
                    <div className="text-[10px] text-white/50">{practice.desc}</div>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </GlassCard>
      </motion.div>
    </SlideLayout>
  );
}
