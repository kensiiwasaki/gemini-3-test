import React, { useRef, useMemo } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Color, Vector2, ShaderMaterial } from 'three';
import { VERTEX_SHADER, FRAGMENT_SHADER } from '../constants';
import { ShaderConfig } from '../types';

// Workaround for R3F intrinsic elements missing in JSX.IntrinsicElements
const Mesh = 'mesh' as any;
const PlaneGeometry = 'planeGeometry' as any;
const ShaderMaterialComp = 'shaderMaterial' as any;

interface EffectSceneProps {
  config: ShaderConfig;
}

// Internal component to handle the mesh and frame loop
const FluidPlane: React.FC<{ config: ShaderConfig }> = ({ config }) => {
  const materialRef = useRef<ShaderMaterial>(null);
  
  // Memoize uniforms to avoid recreation on every render
  const uniforms = useMemo(
    () => ({
      uTime: { value: 0 },
      uResolution: { value: new Vector2(1, 1) }, // Placeholder, utilizing UVs mostly
      uColorA: { value: new Color(config.colorA) },
      uColorB: { value: new Color(config.colorB) },
      uSpeed: { value: config.speed },
      uDistortion: { value: config.distortion },
      uZoom: { value: config.zoom },
      uBrightness: { value: config.brightness },
      uContrast: { value: config.contrast },
    }),
    [] // Uniform structure created once
  );

  // Update uniform values when props change
  // We update the *values* of the uniforms object, not the object itself
  // ensuring Three.js handles the GL updates efficiently.
  useFrame((state) => {
    if (materialRef.current) {
      materialRef.current.uniforms.uTime.value = state.clock.elapsedTime;
      materialRef.current.uniforms.uSpeed.value = config.speed;
      materialRef.current.uniforms.uDistortion.value = config.distortion;
      materialRef.current.uniforms.uZoom.value = config.zoom;
      materialRef.current.uniforms.uBrightness.value = config.brightness;
      materialRef.current.uniforms.uContrast.value = config.contrast;
      
      // Colors need conversion
      materialRef.current.uniforms.uColorA.value.set(config.colorA);
      materialRef.current.uniforms.uColorB.value.set(config.colorB);
    }
  });

  return (
    <Mesh scale={[10, 10, 1]}>
      <PlaneGeometry args={[2, 2]} />
      <ShaderMaterialComp
        ref={materialRef}
        vertexShader={VERTEX_SHADER}
        fragmentShader={FRAGMENT_SHADER}
        uniforms={uniforms}
      />
    </Mesh>
  );
};

export const EffectScene: React.FC<EffectSceneProps> = ({ config }) => {
  return (
    <div className="absolute inset-0 z-0">
      <Canvas
        camera={{ position: [0, 0, 1], fov: 75 }}
        dpr={[1, 2]} // Handle pixel ratio for sharp renders on mobile
        gl={{ antialias: false, preserveDrawingBuffer: true }}
      >
        <FluidPlane config={config} />
      </Canvas>
    </div>
  );
};