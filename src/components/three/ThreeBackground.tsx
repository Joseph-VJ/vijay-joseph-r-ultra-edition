import { useRef, useMemo } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Points, PointMaterial } from '@react-three/drei';
import * as THREE from 'three';
import { useAnimationState } from '@/store';

// Particle field component
function ParticleField() {
  const ref = useRef<THREE.Points>(null);
  const animState = useAnimationState();

  // Generate particles
  const particles = useMemo(() => {
    const count = 5000;
    const positions = new Float32Array(count * 3);
    const colors = new Float32Array(count * 3);

    const colorPalette = [
      new THREE.Color('#8b5cf6'), // Cyber violet
      new THREE.Color('#10b981'), // Matrix green
      new THREE.Color('#ec4899'), // Neon pink
    ];

    for (let i = 0; i < count; i++) {
      const i3 = i * 3;
      positions[i3] = (Math.random() - 0.5) * 50;
      positions[i3 + 1] = (Math.random() - 0.5) * 50;
      positions[i3 + 2] = (Math.random() - 0.5) * 50;

      const color = colorPalette[Math.floor(Math.random() * colorPalette.length)];
      colors[i3] = color.r;
      colors[i3 + 1] = color.g;
      colors[i3 + 2] = color.b;
    }

    return { positions, colors, count };
  }, []);

  useFrame((state) => {
    if (!ref.current) return;

    // Rotate based on time
    ref.current.rotation.x = state.clock.elapsedTime * 0.02;
    ref.current.rotation.y = state.clock.elapsedTime * 0.03;

    // React to mouse movement
    ref.current.rotation.x += animState.normalizedMouseY * 0.01;
    ref.current.rotation.y += animState.normalizedMouseX * 0.01;
  });

  return (
    <Points ref={ref} positions={particles.positions} stride={3} frustumCulled={false}>
      <PointMaterial
        transparent
        vertexColors
        size={0.05}
        sizeAttenuation={true}
        depthWrite={false}
        blending={THREE.AdditiveBlending}
      />
    </Points>
  );
}

// Floating orbs
function FloatingOrbs() {
  const groupRef = useRef<THREE.Group>(null);

  const orbs = useMemo(() => {
    return Array.from({ length: 5 }, (_, i) => ({
      position: [
        (Math.random() - 0.5) * 20,
        (Math.random() - 0.5) * 15,
        (Math.random() - 0.5) * 10 - 5,
      ] as [number, number, number],
      scale: 0.5 + Math.random() * 1.5,
      speed: 0.5 + Math.random() * 0.5,
      offset: Math.random() * Math.PI * 2,
      color: ['#8b5cf6', '#10b981', '#ec4899'][i % 3],
    }));
  }, []);

  useFrame((state) => {
    if (!groupRef.current) return;

    groupRef.current.children.forEach((child, i) => {
      const orb = orbs[i];
      const time = state.clock.elapsedTime;

      child.position.y = orb.position[1] + Math.sin(time * orb.speed + orb.offset) * 2;
      child.position.x = orb.position[0] + Math.cos(time * orb.speed * 0.5 + orb.offset) * 1;
      child.rotation.x = time * 0.2;
      child.rotation.y = time * 0.3;
    });
  });

  return (
    <group ref={groupRef}>
      {orbs.map((orb, i) => (
        <mesh key={i} position={orb.position}>
          <icosahedronGeometry args={[orb.scale, 1]} />
          <meshBasicMaterial
            color={orb.color}
            wireframe
            transparent
            opacity={0.3}
          />
        </mesh>
      ))}
    </group>
  );
}

// Grid floor
function CyberGrid() {
  const ref = useRef<THREE.Mesh>(null);

  useFrame((state) => {
    if (!ref.current) return;
    const material = ref.current.material as THREE.ShaderMaterial;
    if (material.uniforms) {
      material.uniforms.uTime.value = state.clock.elapsedTime;
    }
  });

  const gridShader = useMemo(
    () => ({
      uniforms: {
        uTime: { value: 0 },
        uColor1: { value: new THREE.Color('#8b5cf6') },
        uColor2: { value: new THREE.Color('#10b981') },
      },
      vertexShader: `
        varying vec2 vUv;
        void main() {
          vUv = uv;
          gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
        }
      `,
      fragmentShader: `
        uniform float uTime;
        uniform vec3 uColor1;
        uniform vec3 uColor2;
        varying vec2 vUv;
        
        void main() {
          vec2 grid = abs(fract(vUv * 20.0 - 0.5) - 0.5) / fwidth(vUv * 20.0);
          float line = min(grid.x, grid.y);
          float gridPattern = 1.0 - min(line, 1.0);
          
          vec3 color = mix(uColor1, uColor2, sin(uTime * 0.5 + vUv.x * 3.14) * 0.5 + 0.5);
          
          float alpha = gridPattern * 0.15 * (1.0 - vUv.y);
          
          gl_FragColor = vec4(color, alpha);
        }
      `,
    }),
    []
  );

  return (
    <mesh ref={ref} rotation={[-Math.PI / 2, 0, 0]} position={[0, -10, 0]}>
      <planeGeometry args={[100, 100, 1, 1]} />
      <shaderMaterial
        transparent
        {...gridShader}
        side={THREE.DoubleSide}
      />
    </mesh>
  );
}

// Main scene component
function Scene() {
  return (
    <>
      <color attach="background" args={['#0a0a0f']} />
      <fog attach="fog" args={['#0a0a0f', 10, 50]} />
      
      <ambientLight intensity={0.2} />
      <pointLight position={[10, 10, 10]} intensity={0.5} color="#8b5cf6" />
      <pointLight position={[-10, -10, -10]} intensity={0.3} color="#10b981" />
      
      <ParticleField />
      <FloatingOrbs />
      <CyberGrid />
    </>
  );
}

// Exported canvas component
export function ThreeBackground() {
  return (
    <div className="fixed inset-0 z-0">
      <Canvas
        camera={{ position: [0, 0, 15], fov: 60 }}
        dpr={[1, 2]}
        gl={{
          antialias: true,
          alpha: true,
          powerPreference: 'high-performance',
        }}
      >
        <Scene />
      </Canvas>
    </div>
  );
}
