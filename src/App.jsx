import { Canvas } from "@react-three/fiber";
import { Link } from "react-router-dom";

function Box() {
  return (
    <mesh rotation={[0.4, 0.2, 0]}>
      <boxGeometry />
      <meshStandardMaterial color="orange" />
    </mesh>
  );
}

export default function App() {
  return (
    <div style={{ width: "100vw", height: "100vh", position: "relative" }}>

      {/* UI / Links */}
      <div style={{ position: "absolute", top: 20, left: 20, zIndex: 10 }}>
        <Link to="/projects">Projects</Link>
      </div>

      {/* Three.js canvas */}
      <Canvas>
        <ambientLight />
        <Box />
      </Canvas>

    </div>
  );
}
