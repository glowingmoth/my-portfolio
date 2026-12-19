import { useState } from 'react';
import { Canvas } from '@react-three/fiber';
import './App.css';
import { ModelInfo } from './ModelInfo';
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

  // TODO: Below, need to make make this dynamic and iterate over the 3d models later
  return (
    <div id="canvas-container">
      <Button onClick={toggleWireframe} />
      <ModelInfo model={MODELS[0]} stats={stats} />
      <Canvas shadows>
        <directionalLight intensity={4} castShadow position={[0, 5, 5]} />
        <OrbitControls />

        <ModelViewer path={MODELS[0].path} wire={wire} onStatsLoaded={setStats} />
        <ambientLight intensity={0.2} />
      </Canvas>
    </div>
  );
}

export default App;
