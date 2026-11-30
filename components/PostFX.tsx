import React from 'react';
import {
  Bloom,
  BrightnessContrast,
  ChromaticAberration,
  EffectComposer,
  N8AO,
  SMAA,
  ToneMapping,
  Vignette,
} from '@react-three/postprocessing';
import { BlendFunction, ToneMappingMode } from 'postprocessing';
import * as THREE from 'three';

/** Cinematic post stack — bloom, AO, vignette, subtle chroma, SMAA */
export const PostFX = React.memo(() => (
  <EffectComposer multisampling={0}>
    <N8AO quality="medium" aoRadius={0.5} intensity={1.2} distanceFalloff={0.9} halfRes />
    <Bloom
      luminanceThreshold={0.7}
      luminanceSmoothing={0.4}
      intensity={0.5}
      mipmapBlur
      radius={0.6}
    />
    <BrightnessContrast brightness={0.015} contrast={0.07} />
    <ChromaticAberration
      blendFunction={BlendFunction.NORMAL}
      offset={new THREE.Vector2(0.0003, 0.0003)}
    />
    <Vignette offset={0.3} darkness={0.68} />
    <ToneMapping mode={ToneMappingMode.ACES_FILMIC} />
    <SMAA />
  </EffectComposer>
));

PostFX.displayName = 'PostFX';
