import React, { useEffect, useMemo, useRef, forwardRef, useImperativeHandle } from 'react';
import { useGLTF } from '@react-three/drei';
import * as THREE from 'three';
import { gsap } from 'gsap';
import { SCENE } from '../lib/sceneConfig';
import { paintStore } from '../lib/paintStore';

const CHROME_HINTS = ['cromatura', 'chrome'];
const GLASS_HINTS = ['vetro', 'glass', 'window'];
const TIRE_HINTS = ['gomme', 'tire', 'tyre'];
const LIGHT_HINTS = ['fanali'];
const BODY_HINTS = ['carozzaria', 'carrozzeria', 'body', 'paint'];

type PaintUniforms = {
  uPaintProgress: { value: number };
  uOldColor: { value: THREE.Color };
  uNewColor: { value: THREE.Color };
  uWipeMin: { value: number };
  uWipeMax: { value: number };
  uBand: { value: number };
};

function namesOf(mesh: THREE.Mesh): string {
  const mats = Array.isArray(mesh.material) ? mesh.material : [mesh.material];
  const matNames = mats.map((m) => (m?.name ?? '').toLowerCase()).join(' ');
  return `${matNames} ${mesh.name.toLowerCase()}`;
}

function matches(haystack: string, hints: string[]): boolean {
  return hints.some((hint) => haystack.includes(hint));
}

function paintFinish(color: string) {
  const isBlack = color.toLowerCase() === '#0a0a0a' || color.toLowerCase() === '#000000';
  return {
    metalness: isBlack ? 0.9 : 0.48,
    roughness: isBlack ? 0.16 : 0.28,
    envMapIntensity: isBlack ? 2.3 : 1.55,
  };
}

function createChromeMaterial(): THREE.MeshPhysicalMaterial {
  return new THREE.MeshPhysicalMaterial({
    name: 'BossChrome',
    color: '#ececec',
    metalness: 1,
    roughness: 0.04,
    envMapIntensity: 2.8,
    clearcoat: 0.5,
    clearcoatRoughness: 0.06,
    reflectivity: 1,
  });
}

function createGlassMaterial(): THREE.MeshPhysicalMaterial {
  return new THREE.MeshPhysicalMaterial({
    name: 'BossGlass',
    color: '#0a0c10',
    metalness: 0,
    roughness: 0.02,
    transmission: 0.94,
    transparent: true,
    opacity: 0.82,
    ior: 1.45,
    thickness: 0.35,
    envMapIntensity: 1.4,
    clearcoat: 1,
    clearcoatRoughness: 0.02,
  });
}

function createBodyPaint(color: string, wipeMin: number, wipeMax: number): THREE.MeshPhysicalMaterial {
  const finish = paintFinish(color);
  const mat = new THREE.MeshPhysicalMaterial({
    name: 'BossBodyPaint',
    color: new THREE.Color('#ffffff'),
    metalness: finish.metalness,
    roughness: finish.roughness,
    clearcoat: 1,
    clearcoatRoughness: 0.045,
    envMapIntensity: finish.envMapIntensity,
    reflectivity: 1,
    sheen: 0.18,
    sheenRoughness: 0.45,
    sheenColor: new THREE.Color('#ffffff'),
    iridescence: 0.12,
    iridescenceIOR: 1.3,
    iridescenceThicknessRange: [120, 380],
  });

  const uniforms: PaintUniforms = {
    uPaintProgress: { value: 1 },
    uOldColor: { value: new THREE.Color(color) },
    uNewColor: { value: new THREE.Color(color) },
    uWipeMin: { value: wipeMin },
    uWipeMax: { value: wipeMax },
    uBand: { value: 0.2 },
  };

  mat.userData.paintUniforms = uniforms;

  mat.onBeforeCompile = (shader) => {
    Object.assign(shader.uniforms, uniforms);
    shader.uniforms.uFlakeScale = { value: 42.0 };
    shader.uniforms.uFlakeIntensity = { value: 0.08 };
    shader.uniforms.uFresnelBoost = { value: 0.22 };

    shader.vertexShader = shader.vertexShader
      .replace(
        'void main() {',
        /* glsl */ `
        varying vec3 vPaintPos;
        varying vec3 vPaintNormal;
        varying vec3 vPaintView;
        void main() {
        `
      )
      .replace(
        '#include <begin_vertex>',
        /* glsl */ `
        #include <begin_vertex>
        vPaintPos = position;
        `
      )
      .replace(
        '#include <project_vertex>',
        /* glsl */ `
        #include <project_vertex>
        vPaintNormal = normalize(normalMatrix * normal);
        vPaintView = normalize(-mvPosition.xyz);
        `
      );

    shader.fragmentShader = shader.fragmentShader
      .replace(
        'void main() {',
        /* glsl */ `
        uniform float uPaintProgress;
        uniform vec3 uOldColor;
        uniform vec3 uNewColor;
        uniform float uWipeMin;
        uniform float uWipeMax;
        uniform float uBand;
        uniform float uFlakeScale;
        uniform float uFlakeIntensity;
        uniform float uFresnelBoost;
        varying vec3 vPaintPos;
        varying vec3 vPaintNormal;
        varying vec3 vPaintView;

        float paintHash(vec2 p) {
          return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453);
        }

        void main() {
        `
      )
      .replace(
        '#include <color_fragment>',
        /* glsl */ `
        #include <color_fragment>
        float zNorm = clamp((vPaintPos.z - uWipeMin) / max(uWipeMax - uWipeMin, 0.0001), 0.0, 1.0);
        float frontness = 1.0 - zNorm;
        float edge = mix(1.0 + uBand, 0.0 - uBand, clamp(uPaintProgress, 0.0, 1.0));
        float mask = smoothstep(edge - uBand, edge + uBand * 0.45, frontness);

        float rim = 1.0 - smoothstep(0.0, 0.1, abs(frontness - edge));
        vec3 wipeColor = mix(uOldColor, uNewColor, mask);
        wipeColor += vec3(0.4, 0.36, 0.32) * rim * 0.28 * (1.0 - abs(uPaintProgress * 2.0 - 1.0));

        // Micro flake sparkle in paint
        float flake = paintHash(floor(vPaintPos.xy * uFlakeScale));
        flake = smoothstep(0.82, 1.0, flake);

        // View fresnel for premium clearcoat response
        float fresnel = pow(1.0 - max(dot(normalize(vPaintNormal), normalize(vPaintView)), 0.0), 3.0);

        wipeColor += wipeColor * flake * uFlakeIntensity;
        wipeColor += vec3(0.55, 0.58, 0.62) * fresnel * uFresnelBoost;

        diffuseColor.rgb *= wipeColor;
        `
      );
  };

  mat.customProgramCacheKey = () => 'boss-body-paint-premium-v3';
  return mat;
}

function transitionPaint(mat: THREE.MeshPhysicalMaterial, nextColor: string, instant = false) {
  const uniforms = mat.userData.paintUniforms as PaintUniforms | undefined;
  if (!uniforms) {
    mat.color.set(nextColor);
    return;
  }

  const tween = mat.userData.paintTween as gsap.core.Tween | undefined;
  tween?.kill();

  if (instant) {
    uniforms.uOldColor.value.set(nextColor);
    uniforms.uNewColor.value.set(nextColor);
    uniforms.uPaintProgress.value = 1;
    Object.assign(mat, paintFinish(nextColor));
    mat.needsUpdate = true;
    return;
  }

  // Continue from whatever is currently shown at the wipe edge
  const progress = uniforms.uPaintProgress.value;
  const current = uniforms.uOldColor.value.clone().lerp(uniforms.uNewColor.value, progress);
  uniforms.uOldColor.value.copy(current);
  uniforms.uNewColor.value.set(nextColor);
  uniforms.uPaintProgress.value = 0;

  const finish = paintFinish(nextColor);
  mat.userData.paintTween = gsap.to(uniforms.uPaintProgress, {
    value: 1,
    duration: 1.35,
    ease: 'power2.inOut',
    onUpdate: () => {
      const t = uniforms.uPaintProgress.value;
      mat.metalness = THREE.MathUtils.lerp(mat.metalness, finish.metalness, 0.08);
      mat.roughness = THREE.MathUtils.lerp(mat.roughness, finish.roughness, 0.08);
      mat.envMapIntensity = THREE.MathUtils.lerp(mat.envMapIntensity, finish.envMapIntensity, 0.08);
      // Keep GPU program warm
      if (t > 0 && t < 1) mat.needsUpdate = false;
    },
    onComplete: () => {
      uniforms.uOldColor.value.set(nextColor);
      Object.assign(mat, finish);
    },
  });
}

export interface CarModelHandle {
  group: THREE.Group | null;
}

export const CarModel = forwardRef<CarModelHandle>((_, ref) => {
  const groupRef = useRef<THREE.Group>(null);
  const bodyPaintRef = useRef<THREE.MeshPhysicalMaterial | null>(null);
  const { scene } = useGLTF(SCENE.modelPath);

  useImperativeHandle(ref, () => ({ group: groupRef.current }));

  const { clone, scale, yOffset, bodyPaint } = useMemo(() => {
    const c = scene.clone(true);

    // Measure body length for wipe bounds before reassignment
    let wipeMin = -2.5;
    let wipeMax = 2.5;
    const bodyBox = new THREE.Box3();
    let hasBody = false;

    c.traverse((child) => {
      if (!(child instanceof THREE.Mesh)) return;
      if (!matches(namesOf(child), BODY_HINTS)) return;
      const geo = child.geometry;
      geo.computeBoundingBox();
      if (!geo.boundingBox) return;
      if (!hasBody) {
        bodyBox.copy(geo.boundingBox);
        hasBody = true;
      } else {
        bodyBox.union(geo.boundingBox);
      }
    });

    if (hasBody) {
      wipeMin = bodyBox.min.z;
      wipeMax = bodyBox.max.z;
    }

    const sharedBody = createBodyPaint(paintStore.get(), wipeMin, wipeMax);
    let bodyAssigned = 0;

    c.traverse((child) => {
      if (!(child instanceof THREE.Mesh)) return;

      child.castShadow = true;
      child.receiveShadow = true;

      const label = namesOf(child);

      if (matches(label, BODY_HINTS)) {
        child.material = sharedBody;
        bodyAssigned += 1;
        return;
      }

      if (matches(label, CHROME_HINTS)) {
        child.material = createChromeMaterial();
        return;
      }

      if (matches(label, GLASS_HINTS)) {
        child.material = createGlassMaterial();
        return;
      }

      if (matches(label, TIRE_HINTS)) {
        child.material = new THREE.MeshStandardMaterial({
          color: '#050505',
          metalness: 0.05,
          roughness: 0.92,
        });
        return;
      }

      if (matches(label, LIGHT_HINTS)) {
        const mats = Array.isArray(child.material) ? child.material : [child.material];
        const isRear = label.includes('posteriori');
        mats.forEach((m) => {
          if (!(m instanceof THREE.MeshStandardMaterial)) return;
          m.emissive.set(isRear ? '#ff1e1e' : '#fff6ea');
          m.emissiveIntensity = isRear ? 1.8 : 2.2;
          m.toneMapped = false;
        });
      }
    });

    if (bodyAssigned === 0) {
      c.traverse((child) => {
        if (!(child instanceof THREE.Mesh)) return;
        const label = namesOf(child);
        if (matches(label, [...CHROME_HINTS, ...GLASS_HINTS, ...TIRE_HINTS, ...LIGHT_HINTS])) return;
        const mat = Array.isArray(child.material) ? child.material[0] : child.material;
        if (!(mat instanceof THREE.MeshStandardMaterial)) return;
        if (mat.metalness > 0.2 || mat.name.toLowerCase().includes('carozz')) {
          child.material = sharedBody;
          bodyAssigned += 1;
        }
      });
    }

    const box = new THREE.Box3().setFromObject(c);
    const center = box.getCenter(new THREE.Vector3());
    const maxDim = Math.max(...box.getSize(new THREE.Vector3()).toArray());
    const s = SCENE.carSize / maxDim;
    c.position.set(-center.x * s, -center.y * s, -center.z * s);

    return { clone: c, scale: s, yOffset: -box.min.y * s, bodyPaint: sharedBody };
  }, [scene]);

  useEffect(() => {
    bodyPaintRef.current = bodyPaint;
    let first = true;

    return paintStore.subscribe((color) => {
      transitionPaint(bodyPaint, color, first);
      first = false;
    });
  }, [bodyPaint]);

  return (
    <group ref={groupRef} position={[0, yOffset, 0]}>
      <primitive object={clone} scale={scale} />
    </group>
  );
});

CarModel.displayName = 'CarModel';

useGLTF.preload(SCENE.modelPath);
