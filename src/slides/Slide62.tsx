import { motion } from 'framer-motion';
import { useState, useEffect } from 'react';
import { SlideLayout, SlideTitle, GlassCard, CodeBlock } from '@/components/ui';
import { Layers, Box, Shield, Network, Zap, FileCode } from 'lucide-react';

const nestModuleCode = `// NestJS Module Structure
import { Module } from '@nestjs/common';
import { UsersController } from './users.controller';
import { UsersService } from './users.service';
import { PrismaModule } from '../prisma/prisma.module';

@Module({
  imports: [PrismaModule],       // Import other modules
  controllers: [UsersController], // HTTP layer
  providers: [UsersService],      // Business logic
  exports: [UsersService],        // Expose to other modules
})
export class UsersModule {}

// app.module.ts (Root module)
@Module({
  imports: [
    ConfigModule.forRoot({ isGlobal: true }),
    UsersModule,
    AuthModule,
    DatabaseModule,
  ],
})
export class AppModule {}`;

const nestControllerCode = `// NestJS Controller with Decorators
import { Controller, Get, Post, Body, Param, UseGuards } from '@nestjs/common';
import { UsersService } from './users.service';
import { CreateUserDto } from './dto/create-user.dto';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';

@Controller('users')
@UseGuards(JwtAuthGuard)  // Protect all routes
export class UsersController {
  constructor(private readonly usersService: UsersService) {}

  @Get()
  findAll() {
    return this.usersService.findAll();
  }

  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.usersService.findOne(+id);
  }

  @Post()
  create(@Body() createUserDto: CreateUserDto) {
    return this.usersService.create(createUserDto);
  }
}`;

const nestServiceCode = `// NestJS Service with Dependency Injection
import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { CreateUserDto } from './dto/create-user.dto';

@Injectable()
export class UsersService {
  constructor(private prisma: PrismaService) {}

  async findAll() {
    return this.prisma.user.findMany({
      include: { posts: true }
    });
  }

  async findOne(id: number) {
    const user = await this.prisma.user.findUnique({
      where: { id }
    });
    
    if (!user) {
      throw new NotFoundException(\`User #\${id} not found\`);
    }
    
    return user;
  }

  async create(dto: CreateUserDto) {
    return this.prisma.user.create({ data: dto });
  }
}`;

const nestFeatures = [
  { feature: 'Modules', desc: 'Organize code into cohesive blocks', icon: Box },
  { feature: 'DI Container', desc: 'Automatic dependency injection', icon: Layers },
  { feature: 'Decorators', desc: 'Declarative programming model', icon: FileCode },
  { feature: 'Guards', desc: 'Authentication & authorization', icon: Shield },
  { feature: 'Pipes', desc: 'Validation & transformation', icon: Network },
  { feature: 'Interceptors', desc: 'Pre/post request handling', icon: Zap },
];

export default function Slide62({ isActive }: { isActive: boolean }) {
  const [activeLayer, setActiveLayer] = useState(0);
  const layers = ['Module', 'Controller', 'Service', 'Repository'];

  useEffect(() => {
    if (!isActive) return;

    const interval = setInterval(() => {
      setActiveLayer(prev => (prev + 1) % layers.length);
    }, 1500);

    return () => clearInterval(interval);
  }, [isActive]);

  return (
    <SlideLayout>
      <SlideTitle
        subtitle="Enterprise-Grade Node.js Framework"
      >
        NestJS Architecture
      </SlideTitle>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 flex-1">
        {/* Module */}
        <GlassCard className="p-4">
          <h4 className="text-sm font-semibold mb-3 flex items-center gap-2">
            <Box className="w-4 h-4 text-rose-400" />
            Module Structure
          </h4>
          <CodeBlock 
            code={nestModuleCode} 
            language="typescript" 
            showLineNumbers={false}
          />
        </GlassCard>

        {/* Controller */}
        <GlassCard className="p-4">
          <h4 className="text-sm font-semibold mb-3 flex items-center gap-2">
            <Network className="w-4 h-4 text-matrix-green-400" />
            Controller
          </h4>
          <CodeBlock 
            code={nestControllerCode} 
            language="typescript" 
            showLineNumbers={false}
          />
        </GlassCard>

        {/* Service */}
        <GlassCard className="p-4">
          <h4 className="text-sm font-semibold mb-3 flex items-center gap-2">
            <Layers className="w-4 h-4 text-cyber-violet-400" />
            Service
          </h4>
          <CodeBlock 
            code={nestServiceCode} 
            language="typescript" 
            showLineNumbers={false}
          />
        </GlassCard>
      </div>

      {/* Architecture visualization */}
      <motion.div
        className="mt-4 grid grid-cols-1 lg:grid-cols-2 gap-4"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.4 }}
      >
        <GlassCard className="p-4">
          <h4 className="text-sm font-semibold mb-4 flex items-center gap-2">
            <Zap className="w-4 h-4 text-neon-pink-400" />
            Layered Architecture
          </h4>

          <div className="space-y-2">
            {layers.map((layer, i) => (
              <motion.div
                key={layer}
                className={`p-3 rounded-lg border transition-all ${
                  i === activeLayer 
                    ? 'border-rose-500 bg-rose-500/20' 
                    : 'border-white/10 bg-white/5'
                }`}
                animate={{
                  scale: i === activeLayer ? 1.02 : 1,
                  boxShadow: i === activeLayer ? '0 0 20px rgba(225, 29, 72, 0.3)' : 'none',
                }}
              >
                <div className="flex items-center justify-between">
                  <span className="font-mono font-semibold">{layer}</span>
                  <span className="text-xs text-white/50">
                    {layer === 'Module' && 'Organizes components'}
                    {layer === 'Controller' && 'Handles HTTP requests'}
                    {layer === 'Service' && 'Business logic'}
                    {layer === 'Repository' && 'Data access'}
                  </span>
                </div>
              </motion.div>
            ))}
          </div>
        </GlassCard>

        <GlassCard className="p-4">
          <h4 className="text-sm font-semibold mb-4 flex items-center gap-2">
            <Shield className="w-4 h-4 text-matrix-green-400" />
            NestJS Features
          </h4>

          <div className="grid grid-cols-2 gap-2">
            {nestFeatures.map((feat, i) => {
              const Icon = feat.icon;
              return (
                <motion.div
                  key={feat.feature}
                  className="p-2 rounded-lg bg-white/5 border border-white/10"
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: 0.5 + i * 0.1 }}
                >
                  <div className="flex items-center gap-2">
                    <Icon className="w-4 h-4 text-rose-400" />
                    <span className="text-sm font-semibold">{feat.feature}</span>
                  </div>
                  <div className="text-xs text-white/50 mt-1">{feat.desc}</div>
                </motion.div>
              );
            })}
          </div>
        </GlassCard>
      </motion.div>
    </SlideLayout>
  );
}
