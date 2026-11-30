export const SCENE = {
  exposure: 1.15,
  ambient: 0.045,
  envIntensity: 1.05,
  envResolution: 512,
  carSize: 4.6,
  modelPath: '/ford_mustang_boss_1969.glb',
  bodyColor: '#0a0a0a',
} as const;

export const STUDIO_LIGHTS = [
  // Soft overhead softbox — long roof highlight
  {
    form: 'rect' as const,
    intensity: 5.5,
    color: '#f7f3ec',
    position: [-1.5, 8.5, 1.5] as [number, number, number],
    rotation: [Math.PI / 2.15, 0.15, 0] as [number, number, number],
    scale: [16, 1.4, 1] as [number, number, number],
  },
  // Primary key panel
  {
    form: 'rect' as const,
    intensity: 4.2,
    color: '#fff7ef',
    position: [-5.5, 5, 5.5] as [number, number, number],
    rotation: [0.15, 0.75, 0] as [number, number, number],
    scale: [5.5, 4.5, 1] as [number, number, number],
  },
  // Secondary key strip
  {
    form: 'rect' as const,
    intensity: 2.4,
    color: '#ffe8d6',
    position: [-7, 3.2, 0] as [number, number, number],
    rotation: [0, Math.PI / 2, 0] as [number, number, number],
    scale: [8, 2.2, 1] as [number, number, number],
  },
  // Soft fill
  {
    form: 'rect' as const,
    intensity: 1.8,
    color: '#e9e5df',
    position: [6.5, 3.8, 3] as [number, number, number],
    rotation: [0, -0.85, 0] as [number, number, number],
    scale: [4.5, 5.5, 1] as [number, number, number],
  },
  // Bright rim — edge separation
  {
    form: 'rect' as const,
    intensity: 3.4,
    color: '#f0ece6',
    position: [1.5, 4, -7.5] as [number, number, number],
    rotation: [0, Math.PI, 0] as [number, number, number],
    scale: [14, 3.5, 1] as [number, number, number],
  },
  // Warm kicker
  {
    form: 'ring' as const,
    intensity: 1.1,
    color: '#ff7a55',
    position: [-3.5, 2.4, -4.5] as [number, number, number],
    rotation: [0, 0.45, 0] as [number, number, number],
    scale: [3.5, 3.5, 1] as [number, number, number],
  },
  // Cool accent
  {
    form: 'rect' as const,
    intensity: 0.7,
    color: '#9eb7ff',
    position: [4, 2.5, -3] as [number, number, number],
    rotation: [0, -2.2, 0] as [number, number, number],
    scale: [3, 2, 1] as [number, number, number],
  },
  // Floor bounce
  {
    form: 'rect' as const,
    intensity: 1.4,
    color: '#b0aaa4',
    position: [0, 0.04, 1.2] as [number, number, number],
    rotation: [-Math.PI / 2, 0, 0] as [number, number, number],
    scale: [12, 9, 1] as [number, number, number],
  },
];
