import type { ModelItem, ModelStats } from './data/models';

interface ModelInfoProps {
  model: ModelItem;
  stats: ModelStats;
}

export function ModelInfo({ model, stats }: ModelInfoProps) {
  return (
    <div className="space-y-4">
      <div>
        <span className="text-xs font-semibold uppercase tracking-wider text-indigo-400">
          3D Asset Inspector
        </span>
        <h2 className="text-2xl font-bold text-emerald-400 font-mono mt-1">{model.name}</h2>
      </div>

      {/* Spec Table */}
      <dl className="divide-y border-y border-emerald-900/50 and divide-emerald-900/50 text-sm">
        <div className="flex justify-between py-2.5">
          <dt className="text-zinc-400">Triangles</dt>
          <dd className="font-mono text-zinc-100">{stats.triangleCount || '—'}</dd>
        </div>
        <div className="flex justify-between py-2.5">
          <dt className="text-zinc-400">Vertices</dt>
          <dd className="font-mono text-zinc-100">{stats.vertexCount || '—'}</dd>
        </div>
        <div className="flex justify-between py-2.5">
          <dt className="text-zinc-400">File Size</dt>
          <dd className="font-mono text-zinc-100">{model.fileSize}</dd>
        </div>
        <div className="flex justify-between py-2.5">
          <dt className="text-zinc-400">Compression</dt>
          <dd className="font-mono text-zinc-100">{model.compression}</dd>
        </div>
      </dl>

      {/* Software / Pipeline Pills */}
      <div>
        <p className="text-xs text-zinc-400 mb-2">Pipeline & Tools</p>
        <div className="flex flex-wrap gap-2">
          {model.tools.map((tool) => (
            <span
              key={tool}
              className="px-2.5 py-1 text-xs font-medium rounded-md bg-zinc-800 text-zinc-200 border border-zinc-700"
            >
              {tool}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}
