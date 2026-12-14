import { Canvas, useFrame, useLoader } from "@react-three/fiber";
import { Environment, Float, Sparkles } from "@react-three/drei";
import { useMemo, useRef, type MutableRefObject } from "react";
import * as THREE from "three";

function Portrait({ mouse }: { mouse: MutableRefObject<{ x: number; y: number }> }) {
  const tex = useLoader(THREE.TextureLoader, "/images/portraits/razi-picture.jpg");
  tex.colorSpace = THREE.SRGBColorSpace;
  const group = useRef<THREE.Group>(null);
  const mat = useMemo(
    () =>
      new THREE.MeshPhysicalMaterial({
        map: tex,
        roughness: 0.35,
        metalness: 0.05,
        clearcoat: 0.35,
        clearcoatRoughness: 0.4,
      }),
    [tex]
  );

  useFrame((_, dt) => {
    if (!group.current) return;
    const t = Math.min(1, dt * 4);
    group.current.rotation.y = THREE.MathUtils.lerp(group.current.rotation.y, mouse.current.x * 0.35, t);
    group.current.rotation.x = THREE.MathUtils.lerp(group.current.rotation.x, mouse.current.y * 0.18, t);
  });

  return (
    <group ref={group} position={[0, 0.1, 0]}>
      <mesh>
        <planeGeometry args={[2.05, 2.55]} />
        <primitive object={mat} attach="material" />
      </mesh>
      <mesh position={[0, 0, -0.06]}>
        <planeGeometry args={[2.18, 2.68]} />
        <meshStandardMaterial color="#102c4a" metalness={0.2} roughness={0.4} />
      </mesh>
      <mesh rotation={[Math.PI / 2, 0, 0]} position={[0, -1.55, 0]}>
        <ringGeometry args={[0.55, 1.35, 64]} />
        <meshBasicMaterial color="#5eead4" transparent opacity={0.18} side={THREE.DoubleSide} />
      </mesh>
      <mesh position={[0, 0, -0.18]}>
        <planeGeometry args={[3.2, 3.6]} />
        <meshBasicMaterial color="#102c4a" transparent opacity={0.35} />
      </mesh>
    </group>
  );
}

function Lights() {
  return (
    <>
      <ambientLight intensity={0.35} />
      <spotLight position={[4, 6, 4]} intensity={40} color="#ffffff" angle={0.45} penumbra={0.8} />
      <pointLight position={[-3, 1, 2]} intensity={18} color="#5eead4" />
      <pointLight position={[3, -1, 1]} intensity={10} color="#ef4444" />
    </>
  );
}

export function HeroScene({ mouse }: { mouse: MutableRefObject<{ x: number; y: number }> }) {
  return (
    <Canvas camera={{ position: [0, 0, 4.2], fov: 38 }} dpr={[1, 1.6]} gl={{ antialias: true, alpha: true }}>
      <color attach="background" args={["#07101c"]} />
      <fog attach="fog" args={["#07101c", 6, 14]} />
      <Lights />
      <Sparkles count={80} scale={[8, 5, 4]} size={2} speed={0.4} color="#5eead4" opacity={0.45} />
      <Float speed={1.4} rotationIntensity={0.12} floatIntensity={0.25}>
        <Portrait mouse={mouse} />
      </Float>
      <Environment preset="city" environmentIntensity={0.35} />
    </Canvas>
  );
}
