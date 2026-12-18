import { useEffect, useRef } from 'react';
import { type ModelItem, type ModelStats } from './data/models';
import * as THREE from 'three';
import { useGLTF } from '@react-three/drei';
import { useFrame } from '@react-three/fiber';

// TODO: Make use of the model item details either in here or elsewhere
interface ModelViewerProps {
  model: ModelItem;
  wire: boolean;
  onStatsLoaded: (stats: ModelStats) => void;
}

export function ModelViewer({ model, wire, onStatsLoaded }: ModelViewerProps) {
  const myRef = useRef<THREE.Mesh>(null!);
  const modelObj = useGLTF(`${model.path}`);

  // Rotate the model
  useFrame((_, delta: number) => {
    myRef.current.rotation.y += 0.1 * delta;
  });

  useEffect(() => {
    let triCount: number = 0;
    let vertCount: number = 0;

    modelObj.scene.traverse((obj) => {
      if (obj instanceof THREE.Mesh) {
        // The triangle count for the mesh is divided by 3 because 3 vertices per triangle
        triCount += obj.geometry.index.count / 3;
        vertCount += obj.geometry.attributes.position.count;
        obj.receiveShadow = true;
        obj.castShadow = true;
        if (obj.material instanceof THREE.MeshStandardMaterial) {
          obj.material.wireframe = wire;
        }
      }
    });
    onStatsLoaded({
      triangleCount: triCount.toLocaleString(),
      vertexCount: vertCount.toLocaleString(),
    });
  }, [modelObj, wire]);

  return <primitive ref={myRef} object={modelObj.scene} wireframe={wire} />;
}
