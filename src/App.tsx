import { type ComponentRef, useRef, useState, type MouseEvent } from 'react';
import { Canvas } from '@react-three/fiber';
import { ContactShadows, Environment, OrbitControls } from '@react-three/drei';
import { ModelViewer } from './ModelViewer';
import { ModelInfo } from './ModelInfo';
import { MODELS, type ModelItem, type ModelStats } from './data/models';

function App() {
  const [wire, setWire] = useState<boolean>(false);
  const [stats, setStats] = useState<ModelStats>({ triangleCount: '', vertexCount: '' });
  const [visibleModel, setVisibleModel] = useState<ModelItem>(MODELS[0]); // This is the truck
  const [selectedModelId, setSelectedModelId] = useState<string>('Truck');
  const controlsRef = useRef<ComponentRef<typeof OrbitControls>>(null);

  const chosenModel = (e: MouseEvent<HTMLButtonElement>) => {
    setSelectedModelId(e.currentTarget.innerText);
    if (selectedModelId) {
      const foundModel = MODELS.find((obj) => obj.id === e.currentTarget.innerText)!;
      setVisibleModel(foundModel);
    }
  };

  // TODO: Implement reset cammera feature
  // const resetCamera = () => {
  //   if (controlsRef.current) {
  //     controlsRef.current.reset();
  //   }
  // };

  return (
    <div className="min-h-screen bg-[#030705] text-zinc-200">
      {/* Top Navbar / Intro */}
      <header className="max-w-6xl mx-auto py-8 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-emerald-400 font-mono">Thomas Doig</h1>
          <p className="text-sm text-zinc-400">Software Developer &amp; 3D Artist </p>
        </div>
        <nav className="flex gap-5 text-sm text-zinc-400">
          <a href="#projects" className="hover:text-emerald-400 transition">
            Projects
          </a>
          <a
            href="https://github.com"
            target="_blank"
            rel="noreferrer"
            className="hover:text-emerald-400 transition"
          >
            GitHub
          </a>
          <a href="mailto:you@example.com" className="hover:text-emerald-400 transition">
            Contact
          </a>
        </nav>
      </header>
      <div className="max-w-6xl mx-auto pb-3 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 border-b border-emerald-900/50 divide-emerald-900/50">
        <p className="max-w-3xl text-base leading-relaxed text-zinc-300">
          With past experience working as a{' '}
          <span className="text-emerald-400">3D artist in the game industry</span>, I build{' '}
          <span className="text-emerald-400">clean web applications</span> and{' '}
          <span className="text-emerald-400">interactive real-time 3D experiences</span>. My
          background spans{' '}
          <span className="text-emerald-400">
            frontend interfaces, backend systems, and production 3D asset pipelines
          </span>
          —bridging solid engineering with strong visual craft. Explore my interactive 3D viewer and
          recent projects below, or reach out to connect.
        </p>
      </div>
      <main className="max-w-6xl mx-auto px-6 py-10 space-y-16">
        {/* Hero 3D Studio Showcase */}
        {/* <button onClick={resetCamera}>Reset Camera</button> */}
        <div className="ml-5 mb-0 flex gap-2 mb-4">
          <button
            className={`border-t border-l border-r border-zinc-600 pl-2 pr-2 rounded-t-sm ${selectedModelId === 'Truck' ? 'matrix-pill-active' : 'matrix-pill-inactive'}`}
            onClick={chosenModel}
          >
            Truck
          </button>
          <button
            className={`border-t border-l border-r border-zinc-600 pl-2 pr-2 rounded-t-sm ${selectedModelId === 'Construction' ? 'matrix-pill-active' : 'matrix-pill-inactive'}`}
            onClick={chosenModel}
          >
            Construction
          </button>
        </div>
        <section className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* 3D Viewport */}
          <div className="lg:col-span-2 h-125 matrix-card p-0 overflow-hidden relative">
            <Canvas shadows camera={{ fov: 40, zoom: 1, position: [10, 10, 15] }}>
              {/* TODO: Add buttons (in model info panel) to toggle the helpers below */}
              {/* <gridHelper args={[20]} /> */}
              {/* <axesHelper args={[10]} /> */}
              <color attach="background" args={['#030705']} />
              <Environment preset="studio" environmentIntensity={0.7} />
              <directionalLight intensity={1.5} castShadow position={[5, 8, 5]} />
              <directionalLight intensity={0.6} position={[-5, 3, 5]} />
              <ContactShadows position={[0, -1, 0]} opacity={0.4} scale={10} blur={2} />
              <OrbitControls ref={controlsRef} target={[0, 3, 0]} />

              <ModelViewer path={visibleModel.path} wire={wire} onStatsLoaded={setStats} />
              <ambientLight intensity={0.2} />
            </Canvas>
            <span className="absolute bottom-3 left-4 text-xs text-zinc-500 pointer-events-none">
              Drag to orbit • Scroll to zoom
            </span>
          </div>

          {/* Right Side Specs & Controls */}
          <aside className="matrix-card flex flex-col justify-between gap-6">
            <ModelInfo model={visibleModel} stats={stats} />

            <button
              type="button"
              onClick={() => setWire((prev) => !prev)}
              className={`w-full py-2.5 px-4 rounded-lg font-medium text-sm transition cursor-pointer ${
                wire ? 'matrix-btn bg-emerald-500 text-black' : 'matrix-btn'
              }`}
            >
              {wire ? 'Hide Wireframe' : 'Show Wireframe'}
            </button>
          </aside>
        </section>

        {/* Additional Projects Section */}
        <section id="projects" className="space-y-6">
          <h2 className="text-xl font-bold text-emerald-400 font-mono">Selected Work</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <article className="rounded-2xl bg-zinc-900 border border-zinc-800 p-6 space-y-3">
              <h3 className="text-lg font-semibold text-white">Project Title</h3>
              <p className="text-sm text-zinc-400">
                Short 2-sentence description of a web app or 3D environment you built and the
                problem it solved.
              </p>
              <div className="flex gap-2 pt-1">
                <span className="text-xs px-2.5 py-1 rounded bg-zinc-800 text-zinc-300">React</span>
                <span className="text-xs px-2.5 py-1 rounded bg-zinc-800 text-zinc-300">
                  TypeScript
                </span>
              </div>
            </article>
          </div>
        </section>
      </main>
    </div>
  );
}

export default App;
