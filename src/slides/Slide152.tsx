import { motion } from 'framer-motion';
import { useState, useEffect } from 'react';
import { SlideLayout, SlideTitle, GlassCard, CodeBlock } from '@/components/ui';
import { FileCode, Handshake, ArrowRightLeft, CheckCircle, Server, Database } from 'lucide-react';

const consumerContractCode = `// Consumer-Driven Contract Testing with Pact

// Consumer Side - Defining expectations
import { Pact } from '@pact-foundation/pact';

describe('User Service Contract', () => {
  const provider = new Pact({
    consumer: 'frontend-app',
    provider: 'user-service',
    port: 1234,
  });
  
  beforeAll(() => provider.setup());
  afterEach(() => provider.verify());
  afterAll(() => provider.finalize());
  
  it('expects user details from API', async () => {
    // Define the expected interaction
    await provider.addInteraction({
      state: 'user with ID 1 exists',
      uponReceiving: 'a request for user 1',
      withRequest: {
        method: 'GET',
        path: '/api/users/1',
        headers: {
          Accept: 'application/json',
        },
      },
      willRespondWith: {
        status: 200,
        headers: {
          'Content-Type': 'application/json',
        },
        body: {
          id: Matchers.like(1),
          name: Matchers.like('John Doe'),
          email: Matchers.email(),
          role: Matchers.term({
            generate: 'admin',
            matcher: 'admin|user|guest',
          }),
        },
      },
    });
    
    // Test your consumer code
    const user = await userService.getUser(1);
    expect(user.name).toBe('John Doe');
  });
});`;

const providerVerificationCode = `// Provider Side - Verifying contracts

import { Verifier } from '@pact-foundation/pact';

describe('User Service Provider', () => {
  it('validates all consumer contracts', async () => {
    const verifier = new Verifier({
      provider: 'user-service',
      providerBaseUrl: 'http://localhost:3000',
      
      // Fetch contracts from Pact Broker
      pactBrokerUrl: 'https://pact.company.com',
      pactBrokerToken: process.env.PACT_TOKEN,
      
      // Or use local files
      // pactUrls: ['./pacts/frontend-user.json'],
      
      // State handlers for provider states
      stateHandlers: {
        'user with ID 1 exists': async () => {
          await db.users.create({
            id: 1,
            name: 'John Doe',
            email: 'john@example.com',
            role: 'admin',
          });
        },
        'no users exist': async () => {
          await db.users.deleteAll();
        },
      },
      
      // Verify pending pacts (WIP)
      enablePending: true,
      
      // Consumer version selectors
      consumerVersionSelectors: [
        { tag: 'main', latest: true },
        { tag: 'production', latest: true },
        { deployed: true },
      ],
    });
    
    await verifier.verifyProvider();
  });
});

// CI Integration - can-i-deploy check
// pact-broker can-i-deploy \\
//   --pacticipant user-service \\
//   --version \${GIT_SHA} \\
//   --to production`;

interface ContractStep {
  consumer: string;
  provider: string;
  step: 'define' | 'generate' | 'share' | 'verify' | 'deploy';
  status: 'pending' | 'active' | 'complete';
}

export default function Slide152({ isActive }: { isActive: boolean }) {
  const [steps, setSteps] = useState<ContractStep[]>([
    { consumer: 'Frontend', provider: 'User API', step: 'define', status: 'pending' },
    { consumer: 'Frontend', provider: 'User API', step: 'generate', status: 'pending' },
    { consumer: 'Frontend', provider: 'User API', step: 'share', status: 'pending' },
    { consumer: 'Frontend', provider: 'User API', step: 'verify', status: 'pending' },
    { consumer: 'Frontend', provider: 'User API', step: 'deploy', status: 'pending' },
  ]);
  const [currentStep, setCurrentStep] = useState(0);

  useEffect(() => {
    if (!isActive) {
      setSteps(s => s.map(step => ({ ...step, status: 'pending' as const })));
      setCurrentStep(0);
      return;
    }

    const interval = setInterval(() => {
      setCurrentStep(prev => {
        const next = prev < steps.length ? prev + 1 : prev;
        
        setSteps(prevSteps => {
          const updated = [...prevSteps];
          if (prev < updated.length) {
            if (prev > 0) updated[prev - 1].status = 'complete';
            if (prev < updated.length) updated[prev].status = 'active';
          }
          if (next >= updated.length && prev < updated.length) {
            updated[prev].status = 'complete';
          }
          return updated;
        });
        
        return next;
      });
    }, 800);

    return () => clearInterval(interval);
  }, [isActive, steps.length]);

  const stepDescriptions = {
    define: 'Consumer defines expected API contract',
    generate: 'Generate contract file from tests',
    share: 'Publish contract to Pact Broker',
    verify: 'Provider verifies against contract',
    deploy: 'Can-I-Deploy check passes',
  };

  return (
    <SlideLayout>
      <SlideTitle subtitle="Consumer-Driven Contracts for API Compatibility">
        Contract Testing
      </SlideTitle>

      <div className="grid grid-cols-2 gap-4 flex-1">
        {/* Consumer Contract */}
        <GlassCard className="p-4">
          <h4 className="text-sm font-semibold mb-3 flex items-center gap-2">
            <FileCode className="w-4 h-4 text-blue-400" />
            Consumer Contract (Pact)
          </h4>
          <CodeBlock code={consumerContractCode} language="typescript" showLineNumbers={false} />
        </GlassCard>

        {/* Provider Verification */}
        <GlassCard className="p-4">
          <h4 className="text-sm font-semibold mb-3 flex items-center gap-2">
            <Server className="w-4 h-4 text-green-400" />
            Provider Verification
          </h4>
          <CodeBlock code={providerVerificationCode} language="typescript" showLineNumbers={false} />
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
            {/* Contract Flow */}
            <div className="col-span-2">
              <h5 className="text-xs font-semibold mb-4 flex items-center gap-2">
                <Handshake className="w-4 h-4 text-matrix-400" />
                Consumer-Driven Contract Flow
              </h5>

              <div className="relative">
                {/* Consumer / Broker / Provider */}
                <div className="flex justify-between mb-6">
                  <div className="text-center">
                    <motion.div
                      className="w-16 h-16 rounded-xl bg-gradient-to-br from-blue-500 to-blue-600 flex items-center justify-center mx-auto"
                      animate={{
                        boxShadow: currentStep < 3 
                          ? ['0 0 20px rgba(59, 130, 246, 0.5)', '0 0 40px rgba(59, 130, 246, 0.3)']
                          : '0 0 20px rgba(59, 130, 246, 0.3)'
                      }}
                      transition={{ duration: 1, repeat: currentStep < 3 ? Infinity : 0 }}
                    >
                      <FileCode className="w-8 h-8 text-white" />
                    </motion.div>
                    <div className="text-sm font-semibold mt-2">Consumer</div>
                    <div className="text-[10px] text-white/40">Frontend App</div>
                  </div>

                  <div className="text-center">
                    <motion.div
                      className="w-16 h-16 rounded-xl bg-gradient-to-br from-violet-500 to-violet-600 flex items-center justify-center mx-auto"
                      animate={{
                        boxShadow: currentStep === 2
                          ? ['0 0 20px rgba(139, 92, 246, 0.5)', '0 0 40px rgba(139, 92, 246, 0.3)']
                          : '0 0 20px rgba(139, 92, 246, 0.3)'
                      }}
                      transition={{ duration: 1, repeat: currentStep === 2 ? Infinity : 0 }}
                    >
                      <Database className="w-8 h-8 text-white" />
                    </motion.div>
                    <div className="text-sm font-semibold mt-2">Pact Broker</div>
                    <div className="text-[10px] text-white/40">Contract Store</div>
                  </div>

                  <div className="text-center">
                    <motion.div
                      className="w-16 h-16 rounded-xl bg-gradient-to-br from-green-500 to-green-600 flex items-center justify-center mx-auto"
                      animate={{
                        boxShadow: currentStep >= 3
                          ? ['0 0 20px rgba(34, 197, 94, 0.5)', '0 0 40px rgba(34, 197, 94, 0.3)']
                          : '0 0 20px rgba(34, 197, 94, 0.3)'
                      }}
                      transition={{ duration: 1, repeat: currentStep >= 3 && currentStep < 5 ? Infinity : 0 }}
                    >
                      <Server className="w-8 h-8 text-white" />
                    </motion.div>
                    <div className="text-sm font-semibold mt-2">Provider</div>
                    <div className="text-[10px] text-white/40">User Service</div>
                  </div>
                </div>

                {/* Flow arrows */}
                <svg className="absolute top-8 left-20 right-20 h-8 overflow-visible" preserveAspectRatio="none">
                  {/* Consumer to Broker */}
                  <motion.path
                    d="M 0 15 C 80 15, 80 15, 160 15"
                    stroke={currentStep >= 2 ? '#8B5CF6' : '#ffffff20'}
                    strokeWidth="2"
                    fill="none"
                    initial={{ pathLength: 0 }}
                    animate={{ pathLength: currentStep >= 2 ? 1 : 0 }}
                    transition={{ duration: 0.5 }}
                  />
                  <motion.polygon
                    points="155,10 165,15 155,20"
                    fill={currentStep >= 2 ? '#8B5CF6' : '#ffffff20'}
                    initial={{ opacity: 0 }}
                    animate={{ opacity: currentStep >= 2 ? 1 : 0 }}
                  />

                  {/* Broker to Provider */}
                  <motion.path
                    d="M 170 15 C 250 15, 250 15, 330 15"
                    stroke={currentStep >= 3 ? '#22c55e' : '#ffffff20'}
                    strokeWidth="2"
                    fill="none"
                    initial={{ pathLength: 0 }}
                    animate={{ pathLength: currentStep >= 3 ? 1 : 0 }}
                    transition={{ duration: 0.5 }}
                  />
                  <motion.polygon
                    points="325,10 335,15 325,20"
                    fill={currentStep >= 3 ? '#22c55e' : '#ffffff20'}
                    initial={{ opacity: 0 }}
                    animate={{ opacity: currentStep >= 3 ? 1 : 0 }}
                  />
                </svg>

                {/* Steps Timeline */}
                <div className="flex justify-between mt-8">
                  {steps.map((step, i) => (
                    <motion.div
                      key={step.step}
                      className="flex flex-col items-center"
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: i * 0.1 }}
                    >
                      <motion.div
                        className={`w-10 h-10 rounded-full flex items-center justify-center border-2 ${
                          step.status === 'complete'
                            ? 'bg-green-500/20 border-green-500'
                            : step.status === 'active'
                            ? 'bg-violet-500/20 border-violet-500'
                            : 'bg-white/5 border-white/20'
                        }`}
                        animate={step.status === 'active' ? { scale: [1, 1.1, 1] } : {}}
                        transition={{ duration: 0.5, repeat: Infinity }}
                      >
                        {step.status === 'complete' ? (
                          <CheckCircle className="w-5 h-5 text-green-400" />
                        ) : (
                          <span className={`text-sm font-bold ${
                            step.status === 'active' ? 'text-violet-400' : 'text-white/40'
                          }`}>
                            {i + 1}
                          </span>
                        )}
                      </motion.div>
                      <div className={`text-[10px] mt-1 capitalize ${
                        step.status === 'active' ? 'text-violet-400' : 'text-white/40'
                      }`}>
                        {step.step}
                      </div>
                    </motion.div>
                  ))}
                </div>

                {/* Current Step Description */}
                <motion.div
                  className="mt-4 p-2 rounded-lg bg-violet-500/10 border border-violet-500/30 text-center"
                  key={currentStep}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                >
                  <ArrowRightLeft className="w-4 h-4 text-violet-400 inline mr-2" />
                  <span className="text-sm text-white/80">
                    {currentStep < steps.length 
                      ? stepDescriptions[steps[currentStep]?.step as keyof typeof stepDescriptions]
                      : '✅ Deployment approved!'}
                  </span>
                </motion.div>
              </div>
            </div>

            {/* Benefits & Comparison */}
            <div>
              <h5 className="text-xs font-semibold mb-3 flex items-center gap-2">
                <CheckCircle className="w-4 h-4 text-green-400" />
                Contract Testing Benefits
              </h5>

              <div className="space-y-2 mb-4">
                {[
                  'Catch breaking changes early',
                  'No need for integration env',
                  'Fast feedback loop',
                  'Consumer-driven design',
                  'Independent deployments',
                ].map((benefit, i) => (
                  <motion.div
                    key={benefit}
                    className="flex items-center gap-2 p-2 rounded bg-green-500/10"
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.5 + i * 0.1 }}
                  >
                    <CheckCircle className="w-3 h-3 text-green-400" />
                    <span className="text-[10px] text-white/70">{benefit}</span>
                  </motion.div>
                ))}
              </div>

              <h5 className="text-xs font-semibold mb-2">Contract vs Integration</h5>
              <div className="grid grid-cols-2 gap-2 text-[9px]">
                <div className="p-2 rounded bg-blue-500/10">
                  <div className="text-blue-400 font-semibold mb-1">Contract</div>
                  <ul className="text-white/50 space-y-0.5">
                    <li>• Fast (ms)</li>
                    <li>• Isolated</li>
                    <li>• API schema focus</li>
                    <li>• CI-friendly</li>
                  </ul>
                </div>
                <div className="p-2 rounded bg-orange-500/10">
                  <div className="text-orange-400 font-semibold mb-1">Integration</div>
                  <ul className="text-white/50 space-y-0.5">
                    <li>• Slow (s/m)</li>
                    <li>• Coupled</li>
                    <li>• Behavior focus</li>
                    <li>• Env required</li>
                  </ul>
                </div>
              </div>

              <motion.div
                className="mt-3 p-2 rounded bg-violet-500/10 text-center"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 1.5 }}
              >
                <div className="text-[10px] text-violet-400 font-semibold">
                  🤝 "The Consumer Sets the Contract"
                </div>
              </motion.div>
            </div>
          </div>
        </GlassCard>
      </motion.div>
    </SlideLayout>
  );
}
