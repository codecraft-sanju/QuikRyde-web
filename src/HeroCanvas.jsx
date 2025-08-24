import * as THREE from 'three';
import React, { useRef, useMemo } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { EffectComposer, Bloom } from '@react-three/postprocessing';

// A single moving light streak
function Ride({ from, to }) {
  const curve = useMemo(() => {
    return new THREE.QuadraticBezierCurve3(from, new THREE.Vector3().addVectors(from, to).multiplyScalar(0.5).add(new THREE.Vector3(0, 2, 0)), to);
  }, [from, to]);
  
  const tubeRef = useRef();

  // This hook runs on every frame, animating the streak
  useFrame((_, delta) => {
    tubeRef.current.material.uniforms.dashOffset.value -= delta * 2;
  });

  // This is a custom shader material to create the dashed line effect
  const material = new THREE.ShaderMaterial({
    uniforms: {
      dashSize: { value: 0.1 },
      gapSize: { value: 0.9 },
      dashOffset: { value: 0 },
      color: { value: new THREE.Color('#FFD700') } // Yellow color for the streak
    },
    vertexShader: `
      varying float vUv;
      void main() {
        vUv = uv.x;
        gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
      }
    `,
    fragmentShader: `
      uniform float dashSize;
      uniform float gapSize;
      uniform float dashOffset;
      uniform vec3 color;
      varying float vUv;
      void main() {
        float totalSize = dashSize + gapSize;
        float modUv = mod(vUv * 10.0 + dashOffset, totalSize);
        if (modUv < dashSize) {
          gl_FragColor = vec4(color, 1.0);
        } else {
          discard;
        }
      }
    `,
    transparent: true,
  });

  return (
    <mesh ref={tubeRef}>
      <tubeGeometry args={[curve, 64, 0.01, 8, false]} />
      <primitive object={material} />
    </mesh>
  );
}

// The main scene component
export default function HeroCanvas() {
  const numPoints = 200; // Number of points on the grid
  const grid_size = 20; // Size of the grid

  // Generate random points for our "city grid"
  const points = useMemo(() => {
    const temp = [];
    for (let i = 0; i < numPoints; i++) {
      temp.push(new THREE.Vector3((Math.random() - 0.5) * grid_size, 0, (Math.random() - 0.5) * grid_size));
    }
    return temp;
  }, [numPoints, grid_size]);

  const numRides = 50; // Number of concurrent rides

  return (
    <Canvas camera={{ position: [0, 5, 10], fov: 60 }}>
      {/* Ambient light to softly illuminate the scene */}
      <ambientLight intensity={0.1} />
      
      {/* The grid of points */}
      {points.map((point, i) => (
        <mesh key={i} position={point}>
          <sphereGeometry args={[0.02, 16, 16]} />
          <meshBasicMaterial color="#666666" />
        </mesh>
      ))}

      {/* The moving rides */}
      {Array.from({ length: numRides }).map((_, i) => {
        const from = points[Math.floor(Math.random() * points.length)];
        const to = points[Math.floor(Math.random() * points.length)];
        return <Ride key={i} from={from} to={to} />;
      })}

      {/* Post-processing effects for the professional glow */}
      <EffectComposer>
        <Bloom luminanceThreshold={0.2} luminanceSmoothing={0.9} height={300} intensity={1.5} />
      </EffectComposer>
    </Canvas>
  );
}