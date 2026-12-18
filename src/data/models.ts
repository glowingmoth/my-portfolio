export interface ModelItem {
  id: string;
  name: string;
  path: string;
  fileSize: string;
  compression: string;
  tools: string[];
}

export interface ModelStats {
  triangleCount: string;
  vertexCount: string;
}

export const MODELS: ModelItem[] = [
  {
    id: 'Truck',
    name: 'Hitachi EH4000AC-3',
    path: '/truck-draco.glb',
    fileSize: '1.7mb',
    compression: 'Draco',
    tools: ['Blender', 'Substance Painter', 'Photoshop'],
  },
];
