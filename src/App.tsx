import { useEffect, useRef, useState } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import './App.css';
import * as THREE from 'three';
import { GizmoHelper, GizmoViewport, useGLTF } from '@react-three/drei';

import { OrbitControls } from '@react-three/drei';

interface ModelStats {
  name: string;
  triangleCount: number;
  vertexCount: number;
}

function MyTruck({
  wire,
  onStatsLoaded,
}: {
  wire: boolean;
  onStatsLoaded: (stats: ModelStats) => void;
}) {
  const myRef = useRef<THREE.Mesh>(null!);
  const truck = useGLTF('/truck-draco.glb');
  useFrame((_, delta: number) => {
    // myRef.current.rotation.x += 0.1 * delta;
    myRef.current.rotation.y += 0.1 * delta;
    // myRef.current.rotation.z += 0.1 * delta;
  });

  useEffect(() => {
    let triCount: number = 0;
    let vertCount: number = 0;
    let name: string = '';

    truck.scene.traverse((obj) => {
      if (obj instanceof THREE.Mesh) {
        console.log(obj);
        // The triangle count for the mesh is divided by 3 because 3 vertices per triangle
        triCount += obj.geometry.index.count / 3;
        vertCount = +obj.geometry.attributes.position.count;
        name = obj.name;
        obj.receiveShadow = true;
        obj.castShadow = true;
        if (obj.material instanceof THREE.MeshStandardMaterial) {
          obj.material.wireframe = wire;
        }
      }
    });

    onStatsLoaded({ triangleCount: triCount, vertexCount: vertCount, name });
  }, [truck, wire]);

  return <primitive ref={myRef} object={truck.scene} wireframe={wire} />;
}

function Button({ onClick }: { onClick: () => void }) {
  return (
    <button onClick={onClick} type="button">
      Toggle Wireframe
    </button>
  );
}

function App() {
  const [wire, setWire] = useState<boolean>(false);
  const [stats, setStats] = useState<ModelStats | null>(null);

  const toggleWireframe = () => {
    setWire((prev) => !prev);
  };

  return (
    <div id="canvas-container">
      <Button onClick={toggleWireframe} />
      {/* there is a bug with these counts and button click */}
      <div>Name: {stats?.name}</div>
      <div>Triangles: {stats?.triangleCount}</div>
      <div>Vertices: {stats?.vertexCount}</div>
      <Canvas shadows>
        <directionalLight intensity={4} castShadow position={[0, 5, 5]} />
        <OrbitControls />

        {/* <MyAnimatedBox wire={wire} /> */}
        <MyTruck wire={wire} onStatsLoaded={setStats} />
        <ambientLight intensity={0.2} />
        {/* <directionalLight color="red" position={[0, 0, 5]} /> */}
        {/* <GizmoHelper
          alignment="bottom-right" // widget alignment within scene
          margin={[80, 80]} // widget margins (X, Y)
        >
          <GizmoViewport axisColors={['red', 'green', 'blue']} labelColor="black" />
        </GizmoHelper> */}
      </Canvas>
    </div>
  );
}

export default App;
