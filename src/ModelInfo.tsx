import type { ModelItem, ModelStats } from './data/models';

interface ModelInfoProps {
  model: ModelItem;
  stats: ModelStats;
}

// TODO: add some styling for this info card
export function ModelInfo({ model, stats }: ModelInfoProps) {
  return (
    <div>
      <div>Name: {model.name}</div>
      <div>Triangles: {stats.triangleCount}</div>
      <div>Vertices: {stats.vertexCount}</div>
      <div>File Size: {model.fileSize}</div>
      <div>Compression: {model.compression}</div>
      <div>Tools: {model.tools}</div>
    </div>
  );
}
