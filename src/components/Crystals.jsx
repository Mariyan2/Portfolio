import { Canvas } from "@react-three/fiber";
import { Float } from "@react-three/drei";
import { EffectComposer, Bloom } from "@react-three/postprocessing";

function Crystal({ position, glowColor, scale = 1 }) {
  return (
    <Float speed={1.2} rotationIntensity={0.9} floatIntensity={0.8}>
      <mesh position={position} scale={scale}>
        <icosahedronGeometry args={[1.2, 0]} />
        <meshStandardMaterial
          color="#f5f5ff"
          roughness={0.3}
          metalness={0.15}
          emissive={glowColor}
          emissiveIntensity={1.5}/>
      </mesh>
    </Float>
  );
}

export default function Crystals({ glowColor }) {
  return (
    <div className="fixed inset-0 z-0 pointer-events-none">
      <Canvas
        camera={{ position: [0, 0, 8], fov: 55 }}
        onCreated={({ gl }) => { gl.setClearColor(0x000000, 0); }} >

        <ambientLight intensity={0.5} />
        <directionalLight position={[6, 1, 1]} intensity={2} />
        <Crystal position={[-7, 2.6, 0]} glowColor={glowColor} scale={1.1} />
        <EffectComposer>
          <Bloom intensity={1.1} luminanceThreshold={0} luminanceSmoothing={0.2} />
        </EffectComposer>
      </Canvas>
    </div>
  );
}