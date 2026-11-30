
import React, { Suspense, useRef, useEffect, useCallback } from 'react';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import {
  ContactShadows,
  Environment,
  Lightformer,
  MeshReflectorMaterial,
  OrbitControls,
  PerspectiveCamera,
  Sparkles,
} from '@react-three/drei';
import type { OrbitControls as OrbitControlsImpl } from 'three-stdlib';
import * as THREE from 'three';
import { CarModel } from './CarModel';
import { PostFX } from './PostFX';
import { useCinematicState } from '../context/CinematicContext';
import { SCENE, STUDIO_LIGHTS } from '../lib/sceneConfig';

const _camPos = new THREE.Vector3();
const _lookAt = new THREE.Vector3();

const StudioFloor = React.memo(() => (
  <group>
    <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.001, 0]} receiveShadow>
      <planeGeometry args={[60, 60]} />
      <MeshReflectorMaterial
        blur={[500, 140]}
        resolution={1024}
        mixBlur={1.2}
        mixStrength={0.55}
        roughness={0.35}
        depthScale={0.85}
        minDepthThreshold={0.45}
        maxDepthThreshold={1.35}
        color="#060606"
        metalness={0.78}
        mirror={0.48}
      />
    </mesh>
    <ContactShadows
      position={[0, 0.01, 0]}
      opacity={0.78}
      scale={16}
      blur={2.6}
      far={5.5}
      resolution={1024}
      color="#000000"
    />
  </group>
));

StudioFloor.displayName = 'StudioFloor';

const ProfessionalStudio = React.memo(() => (
  <Environment resolution={SCENE.envResolution} background={false} environmentIntensity={SCENE.envIntensity}>
    {STUDIO_LIGHTS.map((l, i) => (
      <Lightformer
        key={i}
        form={l.form}
        intensity={l.intensity}
        color={l.color}
        position={l.position}
        rotation={l.rotation}
        scale={l.scale}
      />
    ))}
  </Environment>
));

ProfessionalStudio.displayName = 'ProfessionalStudio';

const PremiumLighting: React.FC<{
  carRef: React.RefObject<THREE.Group | null>;
  keyLightRef: React.RefObject<THREE.DirectionalLight | null>;
}> = ({ carRef, keyLightRef }) => {
  const rimRef = useRef<THREE.SpotLight>(null);
  const fillRef = useRef<THREE.SpotLight>(null);

  useFrame(() => {
    const target = carRef.current;
    if (!target) return;
    const pos = new THREE.Vector3();
    target.getWorldPosition(pos);
    pos.y += 0.45;

    if (keyLightRef.current) {
      keyLightRef.current.target.position.lerp(pos, 0.12);
      keyLightRef.current.target.updateMatrixWorld();
    }
    if (rimRef.current) {
      rimRef.current.target.position.lerp(pos, 0.12);
      rimRef.current.target.updateMatrixWorld();
    }
    if (fillRef.current) {
      fillRef.current.target.position.lerp(pos, 0.12);
      fillRef.current.target.updateMatrixWorld();
    }
  });

  return (
    <>
      <ambientLight intensity={SCENE.ambient} color="#1a1412" />
      <hemisphereLight intensity={0.22} color="#f4ebe3" groundColor="#0a0606" />

      <directionalLight
        ref={keyLightRef}
        position={[-4.5, 7.5, 5.5]}
        intensity={1.55}
        color="#fff3e6"
        castShadow
        shadow-mapSize={[2048, 2048]}
        shadow-bias={-0.00012}
        shadow-normalBias={0.02}
        shadow-camera-far={28}
        shadow-camera-left={-9}
        shadow-camera-right={9}
        shadow-camera-top={9}
        shadow-camera-bottom={-9}
      />

      <spotLight
        ref={fillRef}
        position={[6, 5, 4]}
        angle={0.42}
        penumbra={0.9}
        intensity={28}
        color="#e8e0d8"
        castShadow={false}
      />

      <spotLight
        ref={rimRef}
        position={[2, 4.5, -7]}
        angle={0.38}
        penumbra={0.75}
        intensity={42}
        color="#f2eee8"
        castShadow={false}
      />

      <spotLight
        position={[-5, 3.5, -3]}
        angle={0.5}
        penumbra={1}
        intensity={14}
        color="#ff6b45"
        castShadow={false}
      />

      <pointLight position={[0, 2.2, 3.5]} intensity={6} color="#ffb08a" distance={14} decay={2} />
      <pointLight position={[0, 1.5, -4]} intensity={4} color="#8ab4ff" distance={12} decay={2} />
    </>
  );
};

function CinematicCamera() {
  const cinematic = useCinematicState();
  const { camera } = useThree();

  useFrame(() => {
    const s = cinematic.current;
    camera.position.lerp(_camPos.set(s.cameraX, s.cameraY, s.cameraZ), 0.075);
    camera.lookAt(_lookAt.set(s.lookAtX, s.lookAtY, s.lookAtZ));
    const c = camera as THREE.PerspectiveCamera;
    c.fov = THREE.MathUtils.lerp(c.fov, s.fov, 0.05);
    c.updateProjectionMatrix();
  });

  return <PerspectiveCamera makeDefault position={[0.2, 1.15, 6.2]} fov={30} near={0.1} far={80} />;
}

function SceneContent() {
  const cinematic = useCinematicState();
  const carRef = useRef<THREE.Group>(null);
  const controlsRef = useRef<OrbitControlsImpl>(null);
  const keyLightRef = useRef<THREE.DirectionalLight>(null);

  useFrame(() => {
    const s = cinematic.current;
    if (controlsRef.current) {
      const enabled = s.enableOrbit > 0.5;
      controlsRef.current.enabled = enabled;
      controlsRef.current.enableZoom = enabled;
    }
    if (!carRef.current) return;
    carRef.current.position.x = THREE.MathUtils.lerp(carRef.current.position.x, s.carPosX, 0.06);
    carRef.current.position.z = THREE.MathUtils.lerp(carRef.current.position.z, s.carPosZ, 0.06);
    carRef.current.rotation.y = THREE.MathUtils.lerp(carRef.current.rotation.y, s.carRotY, 0.06);
  });

  return (
    <>
      <color attach="background" args={['#050505']} />
      <fog attach="fog" args={['#050505', 10, 24]} />
      <CinematicCamera />
      <OrbitControls
        ref={controlsRef}
        enablePan={false}
        enableDamping
        dampingFactor={0.08}
        minDistance={2.8}
        maxDistance={11}
        maxPolarAngle={Math.PI / 2 - 0.1}
        minPolarAngle={0.2}
      />

      <PremiumLighting carRef={carRef} keyLightRef={keyLightRef} />

      <Suspense fallback={null}>
        <ProfessionalStudio />
        <group ref={carRef}>
          <CarModel />
        </group>
        <StudioFloor />
        <Sparkles
          count={28}
          scale={[8, 3, 8]}
          size={1.2}
          speed={0.25}
          opacity={0.18}
          color="#ffd7c2"
          position={[0, 1.2, 0]}
        />
      </Suspense>

      <PostFX />
    </>
  );
}

export const Scene3D = React.memo(() => (
  <Canvas
    shadows
    gl={{
      antialias: false,
      alpha: false,
      powerPreference: 'high-performance',
      toneMapping: THREE.NoToneMapping,
      toneMappingExposure: SCENE.exposure,
    }}
    dpr={[1, 1.5]}
    style={{ background: '#050505' }}
  >
    <SceneContent />
  </Canvas>
));

Scene3D.displayName = 'Scene3D';

export const CinematicLayer: React.FC = () => {
  const cinematic = useCinematicState();
  const layerRef = useRef<HTMLDivElement>(null);
  const orbitRef = useRef(false);

  const syncPointer = useCallback(() => {
    const next = cinematic.current.enableOrbit > 0.5;
    if (next !== orbitRef.current && layerRef.current) {
      orbitRef.current = next;
      layerRef.current.style.pointerEvents = next ? 'auto' : 'none';
    }
  }, [cinematic]);

  useEffect(() => {
    let id = 0;
    const tick = () => {
      syncPointer();
      id = requestAnimationFrame(tick);
    };
    id = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(id);
  }, [syncPointer]);

  return (
    <div ref={layerRef} className="fixed inset-0 z-[1] pointer-events-none bg-[#050505]">
      <Scene3D />
      <div className="absolute inset-0 bg-gradient-to-b from-black/20 via-transparent to-black/40 pointer-events-none" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_40%,rgba(0,0,0,0.4)_100%)] pointer-events-none" />
    </div>
  );
};
