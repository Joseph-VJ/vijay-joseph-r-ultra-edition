import { proxy, useSnapshot } from 'valtio';

// Real-time reactive state for animations and 3D scenes
export const animationState = proxy({
  // Mouse position for parallax effects
  mouseX: 0,
  mouseY: 0,
  normalizedMouseX: 0,
  normalizedMouseY: 0,
  
  // Scroll position
  scrollY: 0,
  scrollProgress: 0,
  
  // Time-based animations
  time: 0,
  deltaTime: 0,
  
  // Performance metrics
  fps: 60,
  isLowPerformance: false,
  
  // 3D Scene state
  cameraRotation: { x: 0, y: 0, z: 0 },
  sceneIntensity: 1,
  
  // Matrix rain state
  matrixRainActive: true,
  matrixRainDensity: 0.5,
  
  // Orb states
  orbsVisible: true,
  orbCount: 5,
  
  // Glitch effects
  glitchActive: false,
  glitchIntensity: 0,
});

// Actions for updating animation state
export const animationActions = {
  updateMousePosition: (x: number, y: number) => {
    animationState.mouseX = x;
    animationState.mouseY = y;
    animationState.normalizedMouseX = (x / window.innerWidth) * 2 - 1;
    animationState.normalizedMouseY = -(y / window.innerHeight) * 2 + 1;
  },
  
  updateTime: (time: number, deltaTime: number) => {
    animationState.time = time;
    animationState.deltaTime = deltaTime;
  },
  
  updateFPS: (fps: number) => {
    animationState.fps = fps;
    animationState.isLowPerformance = fps < 30;
  },
  
  triggerGlitch: (duration = 300) => {
    animationState.glitchActive = true;
    animationState.glitchIntensity = 1;
    
    setTimeout(() => {
      animationState.glitchActive = false;
      animationState.glitchIntensity = 0;
    }, duration);
  },
  
  setMatrixRain: (active: boolean, density = 0.5) => {
    animationState.matrixRainActive = active;
    animationState.matrixRainDensity = density;
  },
  
  setSceneIntensity: (intensity: number) => {
    animationState.sceneIntensity = Math.max(0, Math.min(1, intensity));
  },
};

// Hook for using animation state
export const useAnimationState = () => useSnapshot(animationState);
