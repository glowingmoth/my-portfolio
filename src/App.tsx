import { useState } from 'react';
import { Canvas } from '@react-three/fiber';
import './App.css';
import { ModelViewer } from './ModelViewer';
import { OrbitControls } from '@react-three/drei';
import { MODELS, type ModelStats } from './data/models.ts';

function Button({ onClick }: { onClick: () => void }) {
  return (
    <button onClick={onClick} type="button">
      Toggle Wireframe
    </button>
  );
}

function App() {
  const [wire, setWire] = useState<boolean>(false);
  const [stats, setStats] = useState<ModelStats>({ triangleCount: '', vertexCount: '' });

  const toggleWireframe = () => {
    setWire((prev) => !prev);
  };

  return (
    <div id="canvas-container">
      <Button onClick={toggleWireframe} />
      <div>Triangles: {stats?.triangleCount}</div>
      <div>Vertices: {stats?.vertexCount}</div>
      <Canvas shadows>
        <directionalLight intensity={4} castShadow position={[0, 5, 5]} />
        <OrbitControls />

        <ModelViewer model={MODELS[0]} wire={wire} onStatsLoaded={setStats} />
        <ambientLight intensity={0.2} />
      </Canvas>
    </div>
  );
}

export default App;
