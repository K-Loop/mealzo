import { useMemo, useRef } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Environment, Float, Lightformer, Sparkles } from '@react-three/drei';
import * as THREE from 'three';

function FloatingBanquetPlatter({ isMobile }) {
  const stageRef = useRef();
  const platterRef = useRef();
  const outerRingRef = useRef();
  const innerRingRef = useRef();

  const materials = useMemo(
    () => ({
      gold: new THREE.MeshStandardMaterial({
        color: new THREE.Color('#D4B06A'),
        metalness: 0.86,
        roughness: 0.18,
        emissive: new THREE.Color('#302109'),
        emissiveIntensity: 0.22,
      }),
      champagne: new THREE.MeshStandardMaterial({
        color: new THREE.Color('#F2E3BE'),
        metalness: 0.92,
        roughness: 0.14,
        emissive: new THREE.Color('#3E2E10'),
        emissiveIntensity: 0.18,
      }),
      copper: new THREE.MeshStandardMaterial({
        color: new THREE.Color('#B86432'),
        metalness: 0.84,
        roughness: 0.24,
      }),
      slate: new THREE.MeshStandardMaterial({
        color: new THREE.Color('#191D1B'),
        metalness: 0.25,
        roughness: 0.48,
      }),
      emerald: new THREE.MeshStandardMaterial({
        color: new THREE.Color('#0E4439'),
        metalness: 0.22,
        roughness: 0.4,
      }),
      saffronRice: new THREE.MeshStandardMaterial({
        color: new THREE.Color('#DDA23A'),
        metalness: 0.05,
        roughness: 0.72,
      }),
      searedProtein: new THREE.MeshStandardMaterial({
        color: new THREE.Color('#7C3F1E'),
        metalness: 0.12,
        roughness: 0.42,
      }),
      herb: new THREE.MeshStandardMaterial({
        color: new THREE.Color('#3C7A3E'),
        metalness: 0.05,
        roughness: 0.65,
      }),
      pastry: new THREE.MeshStandardMaterial({
        color: new THREE.Color('#C8843E'),
        metalness: 0.08,
        roughness: 0.52,
      }),
      crystal: new THREE.MeshPhysicalMaterial({
        color: new THREE.Color('#F5EFE2'),
        metalness: 0.05,
        roughness: 0.08,
        transmission: 0.65,
        transparent: true,
        opacity: 0.85,
      }),
      amberDrink: new THREE.MeshStandardMaterial({
        color: new THREE.Color('#D97724'),
        metalness: 0.1,
        roughness: 0.18,
        emissive: new THREE.Color('#662C08'),
        emissiveIntensity: 0.28,
      }),
    }),
    []
  );

  useFrame((state) => {
    const t = state.clock.getElapsedTime();
    const scrollMax = Math.max(window.innerHeight * 0.9, 600);
    const scrollP = Math.min(1, Math.max(0, (window.scrollY || 0) / scrollMax));

    // Scroll-driven + mouse-responsive camera choreography
    const targetCamX = (isMobile ? 0 : state.pointer.x * 0.45) + scrollP * 0.55;
    const targetCamY = (isMobile ? 1.45 : 1.25 - state.pointer.y * 0.22) + scrollP * 0.95;
    const targetCamZ = (isMobile ? 6.8 : 5.5) - scrollP * 1.15;

    state.camera.position.x = THREE.MathUtils.lerp(state.camera.position.x, targetCamX, 0.05);
    state.camera.position.y = THREE.MathUtils.lerp(state.camera.position.y, targetCamY, 0.05);
    state.camera.position.z = THREE.MathUtils.lerp(state.camera.position.z, targetCamZ, 0.05);
    state.camera.lookAt(0, -0.65 + scrollP * 0.25, -0.5);

    if (stageRef.current) {
      const targetRotY = (isMobile ? Math.sin(t * 0.3) * 0.08 : state.pointer.x * 0.2) + scrollP * 0.38;
      const targetRotX = 0.12 - (isMobile ? 0 : state.pointer.y * 0.05) + scrollP * 0.14;
      stageRef.current.rotation.y = THREE.MathUtils.lerp(stageRef.current.rotation.y, targetRotY, 0.05);
      stageRef.current.rotation.x = THREE.MathUtils.lerp(stageRef.current.rotation.x, targetRotX, 0.05);
    }

    if (platterRef.current) {
      platterRef.current.position.y = 0.18 + Math.sin(t * 1.2) * 0.04 + scrollP * 0.22;
    }

    if (outerRingRef.current) {
      outerRingRef.current.rotation.z = t * 0.08 + scrollP * 0.6;
      outerRingRef.current.scale.setScalar(1 + scrollP * 0.12);
    }
    if (innerRingRef.current) {
      innerRingRef.current.rotation.z = -t * 0.12 - scrollP * 0.5;
    }
  });

  // Rice grain / garnish micro-cluster coordinates
  const riceClusters = useMemo(
    () => [
      [0, 0.34, 0, 0.38],
      [-0.14, 0.3, 0.12, 0.24],
      [0.16, 0.3, -0.1, 0.24],
      [0.08, 0.32, 0.15, 0.22],
      [-0.12, 0.29, -0.14, 0.22],
    ],
    []
  );

  return (
    <group ref={stageRef} position={[0, -2.18, -1.2]} scale={0.76}>
      {/* Floating Luxury Serving Platter */}
      <Float speed={1.4} rotationIntensity={0.04} floatIntensity={0.12}>
        <group ref={platterRef} position={[0, 0.18, 0]}>
          {/* Dark Slate Platter Base */}
          <mesh material={materials.slate}>
            <cylinderGeometry args={[2.15, 2.02, 0.1, 64]} />
          </mesh>
          {/* Brushed Champagne-Gold Outer Rim */}
          <mesh position={[0, 0.055, 0]} rotation={[Math.PI / 2, 0, 0]} material={materials.champagne}>
            <torusGeometry args={[2.14, 0.032, 16, 96]} />
          </mesh>
          {/* Emerald Linen / Runner Strip */}
          <mesh position={[0, 0.058, 0]} material={materials.emerald}>
            <boxGeometry args={[3.4, 0.014, 0.88]} />
          </mesh>

          {/* Centerpiece: Hammered Copper Handi with Saffron Biryani & Herb Garnish */}
          <group position={[0, 0.12, -0.05]}>
            <mesh material={materials.copper}>
              <cylinderGeometry args={[0.56, 0.44, 0.32, 48]} />
            </mesh>
            <mesh position={[0, 0.165, 0]} rotation={[Math.PI / 2, 0, 0]} material={materials.gold}>
              <torusGeometry args={[0.56, 0.022, 12, 48]} />
            </mesh>
            {riceClusters.map(([rx, ry, rz, rad], idx) => (
              <mesh key={idx} position={[rx, ry - 0.14, rz]} material={materials.saffronRice}>
                <sphereGeometry args={[rad, 24, 16]} />
              </mesh>
            ))}
            {/* Fresh Mint / Herb Crown */}
            <mesh position={[0, 0.42, 0]} rotation={[0.3, 0.5, 0.2]} material={materials.herb}>
              <coneGeometry args={[0.09, 0.18, 12]} />
            </mesh>
            <mesh position={[0.07, 0.4, 0.05]} rotation={[-0.4, 0.2, -0.5]} material={materials.herb}>
              <coneGeometry args={[0.07, 0.14, 12]} />
            </mesh>
          </group>

          {/* Left Plated Dish: Artisanal Grilled Medallions & Herb Bed */}
          <group position={[-1.12, 0.1, 0.35]}>
            <mesh material={materials.slate}>
              <cylinderGeometry args={[0.52, 0.44, 0.05, 36]} />
            </mesh>
            <mesh position={[0, 0.03, 0]} rotation={[Math.PI / 2, 0, 0]} material={materials.gold}>
              <torusGeometry args={[0.51, 0.015, 12, 40]} />
            </mesh>
            <mesh position={[0, 0.06, 0]} material={materials.herb}>
              <cylinderGeometry args={[0.34, 0.34, 0.02, 24]} />
            </mesh>
            {[-0.14, 0, 0.14].map((offset, idx) => (
              <mesh
                key={idx}
                position={[offset, 0.11, (idx - 1) * 0.06]}
                rotation={[0.2, idx * 0.4, 0.1]}
                material={materials.searedProtein}
              >
                <cylinderGeometry args={[0.1, 0.11, 0.09, 20]} />
              </mesh>
            ))}
          </group>

          {/* Right Plated Dish: Raised Brass Tier with Artisanal Canapés / Pastries */}
          <group position={[1.1, 0.12, 0.32]}>
            <mesh position={[0, 0.06, 0]} material={materials.gold}>
              <cylinderGeometry args={[0.06, 0.14, 0.14, 24]} />
            </mesh>
            <mesh position={[0, 0.15, 0]} material={materials.champagne}>
              <cylinderGeometry args={[0.46, 0.44, 0.03, 36]} />
            </mesh>
            {[
              [-0.16, 0.21, 0.08],
              [0.14, 0.21, 0.1],
              [0, 0.21, -0.14],
            ].map(([px, py, pz], idx) => (
              <group key={idx} position={[px, py, pz]}>
                <mesh material={materials.pastry}>
                  <cylinderGeometry args={[0.09, 0.1, 0.08, 18]} />
                </mesh>
                <mesh position={[0, 0.055, 0]} material={materials.herb}>
                  <sphereGeometry args={[0.035, 12, 12]} />
                </mesh>
              </group>
            ))}
          </group>

          {/* Crystal & Amber Specialty Beverage Glass */}
          {!isMobile && (
            <group position={[0.72, 0.28, -0.62]}>
              <mesh material={materials.crystal}>
                <cylinderGeometry args={[0.13, 0.1, 0.4, 28]} />
              </mesh>
              <mesh position={[0, -0.04, 0]} material={materials.amberDrink}>
                <cylinderGeometry args={[0.11, 0.09, 0.24, 24]} />
              </mesh>
              <mesh position={[0, 0.2, 0]} rotation={[Math.PI / 2, 0, 0]} material={materials.champagne}>
                <torusGeometry args={[0.13, 0.008, 8, 28]} />
              </mesh>
            </group>
          )}
        </group>
      </Float>

      {/* Dual Rotating Champagne-Gold Architectural Halo Rings */}
      <mesh ref={outerRingRef} position={[0, 2.65, -2.6]} rotation={[0.12, 0, 0]} material={materials.gold}>
        <torusGeometry args={[3.7, 0.018, 14, 96]} />
      </mesh>
      <mesh ref={innerRingRef} position={[0, 2.65, -2.7]} rotation={[-0.08, 0.14, 0]} material={materials.champagne}>
        <torusGeometry args={[2.95, 0.012, 12, 96]} />
      </mesh>
    </group>
  );
}

export default function HeroScene3D({ active = true, isMobile = false }) {
  return (
    <div className="absolute inset-0 pointer-events-none z-[2]" aria-hidden="true">
      <Canvas
        dpr={isMobile ? [1, 1.25] : [1, 1.75]}
        camera={{ position: [0, 1.25, isMobile ? 6.8 : 5.5], fov: 42, near: 0.1, far: 30 }}
        gl={{ antialias: true, alpha: true, powerPreference: 'high-performance' }}
        frameloop={active ? 'always' : 'never'}
      >
        <Environment resolution={256} frames={1}>
          <Lightformer form="rect" intensity={3.2} color="#E8D6AB" position={[0, 5, 2]} scale={[8, 4, 1]} target={[0, 0, 0]} />
          <Lightformer form="ring" intensity={2.4} color="#C8A45D" position={[-4, 3, -2]} scale={4} target={[0, 0, 0]} />
          <Lightformer form="rect" intensity={1.8} color="#176653" position={[4, 2, -2]} scale={[5, 4, 1]} target={[0, 0, 0]} />
          <Lightformer form="circle" intensity={1.6} color="#E87525" position={[2, 1, 3]} scale={2} target={[0, 0, 0]} />
        </Environment>

        <hemisphereLight intensity={0.7} color="#E8D6AB" groundColor="#092B24" />
        <spotLight
          position={[0, 6.5, 4]}
          angle={0.55}
          penumbra={0.8}
          intensity={5.2}
          color="#F2E3BE"
        />
        <pointLight position={[-4, 2.5, 2.5]} intensity={2.8} color="#C8A45D" />
        <pointLight position={[4, 2.0, 2.0]} intensity={2.2} color="#E87525" />

        <FloatingBanquetPlatter isMobile={isMobile} />

        <Sparkles
          count={isMobile ? 28 : 64}
          scale={[10, 5.2, 6]}
          size={isMobile ? 2.4 : 3.2}
          speed={0.32}
          opacity={0.76}
          color="#E8D6AB"
        />
      </Canvas>
    </div>
  );
}
