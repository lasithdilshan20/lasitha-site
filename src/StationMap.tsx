import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

const locationData: Record<string, { company: string; years: string; x: number; y: number; lat: string; lon: string }> = {
  DENMARK: { company: "Trackman", years: "2+ Years", x: 430, y: 160, lat: "55.6761° N", lon: "12.5683° E" },
  "SRI LANKA": { company: "Sysco LABS / Pearson", years: "5 Years", x: 575, y: 315, lat: "7.8731° N", lon: "80.7718° E" },
  MALAYSIA: { company: "Teletrac Navman", years: "2.5 Years", x: 620, y: 325, lat: "4.2105° N", lon: "101.9758° E" }
};

export default function StationMap() {
  const [selectedNode, setSelectedNode] = useState<string | null>(null);

  const activeData = selectedNode ? locationData[selectedNode] : null;

  return (
    <>

<div className="max-w-7xl mx-auto grid grid-cols-12 gap-6">
{/*  Hero / Map Header  */}
<div className="col-span-12 flex flex-col md:flex-row justify-between items-end gap-4 mb-4">
<div>
<div className="flex items-center gap-3 mb-2">
<span className="w-2 h-2 rounded-full bg-primary animate-pulse"></span>
<span className="text-primary-fixed font-mono text-sm tracking-[0.2em] uppercase">Status: Connected</span>
</div>
<h1 className="text-5xl md:text-7xl font-headline font-bold tracking-tighter text-on-surface">STATION_MAP</h1>
<p className="text-on-surface-variant max-w-xl mt-4 font-body leading-relaxed">
                        Topological visualization of Lasitha Wijenayake's global operational history. 
                        Tracking nodes across Sri Lanka, Malaysia, and Denmark are currently active.
                    </p>
</div>
<div className="bg-surface-container-low border border-primary/10 p-4 rounded-lg flex flex-col gap-1 backdrop-blur-md">
<span className="text-primary-fixed font-mono text-[10px] uppercase tracking-widest">Current Location</span>
<span className="text-on-surface font-headline font-bold text-xl">Node_DK // Copenhagen, Denmark</span>
<span className="text-on-surface-variant font-mono text-[10px]">Lat: 55.6761° N | Long: 12.5683° E</span>
</div>
</div>
{/*  Central Interactive Node Map  */}
<div className="col-span-12 lg:col-span-8 h-[600px] relative rounded-xl overflow-hidden group">
{/*  Map Background  */}
<div className="absolute inset-0 bg-surface-container-lowest z-0" onClick={() => setSelectedNode(null)}>
<img alt="Dark cyber world map" className="w-full h-full object-cover opacity-50 mix-blend-screen grayscale" src="/world-map.png"/>
</div>
{/*  SVG Network Overlay  */}
<svg className="absolute inset-0 z-10 w-full h-full pointer-events-none" viewBox="0 0 800 600">
<defs>
<filter id="glow">
<feGaussianBlur result="coloredBlur" stdDeviation="2.5"></feGaussianBlur>
<feMerge>
<feMergeNode in="coloredBlur"></feMergeNode>
<feMergeNode in="SourceGraphic"></feMergeNode>
</feMerge>
</filter>
</defs>
{/*  Connection Lines  */}
<path d="M430,160 L575,315 L620,325" fill="none" opacity="0.3" stroke="#8ff5ff" strokeDasharray="5 5" strokeWidth="1"/>
</svg>

{/*  Interactive Nodes (HTML overlay)  */}
<div className="absolute inset-0 z-20 pointer-events-none">
  {Object.entries(locationData).map(([key, data]) => (
    <div 
      key={key}
      className="absolute pointer-events-auto cursor-pointer"
      onClick={() => setSelectedNode(selectedNode === key ? null : key)}
      style={{ left: `${(data.x / 800) * 100}%`, top: `${(data.y / 600) * 100}%`, transform: 'translate(-50%, -50%)' }}
    >
      <div className="relative group/ping">
        {/*  Ping Animation  */}
        <div className={`w-4 h-4 rounded-full relative z-10 transition-all duration-300 ${selectedNode === key ? 'bg-primary scale-125 shadow-[0_0_20px_rgba(143,245,255,1)]' : 'bg-primary/60 shadow-[0_0_10px_rgba(143,245,255,0.5)] group-hover/ping:bg-primary'}`}>
           <div className="absolute inset-0 bg-primary/40 rounded-full animate-ping"></div>
        </div>
        <div className="absolute left-6 top-1/2 -translate-y-1/2 whitespace-nowrap opacity-60 group-hover/ping:opacity-100 transition-opacity">
           <span className={`text-[10px] font-mono tracking-[0.2em] font-bold drop-shadow-[0_0_5px_rgba(0,0,0,0.8)] ${selectedNode === key ? 'text-primary' : 'text-on-surface'}`}>{key}</span>
        </div>
      </div>
    </div>
  ))}
</div>
{/*  UI Overlays  */}
<div className="absolute top-6 left-6 z-20 space-y-2">
<div className="bg-slate-950/80 backdrop-blur-md px-3 py-1 rounded border border-primary/20 text-[10px] font-mono text-primary-fixed uppercase tracking-widest">
                        Data_Stream: Running
                    </div>
<div className="bg-slate-950/80 backdrop-blur-md px-3 py-1 rounded border border-primary/20 text-[10px] font-mono text-primary-fixed uppercase tracking-widest">
                        Packets: 102.4 kb/s
                    </div>
</div>
<div className="absolute bottom-6 right-6 z-20 flex gap-2">
<button className="w-10 h-10 bg-surface-container-high hover:bg-primary-container hover:text-on-primary-container flex items-center justify-center border border-outline-variant transition-colors">
<span className="material-symbols-outlined text-sm">add</span>
</button>
<button className="w-10 h-10 bg-surface-container-high hover:bg-primary-container hover:text-on-primary-container flex items-center justify-center border border-outline-variant transition-colors">
<span className="material-symbols-outlined text-sm">remove</span>
</button>
</div>
</div>
{/*  Side Panel: Form or Node Details  */}
<div className="col-span-12 lg:col-span-4 flex flex-col gap-6">
<div className="bg-surface-container-low backdrop-blur-xl border border-primary/10 p-8 rounded-xl relative min-h-[450px] flex flex-col overflow-hidden">
  <AnimatePresence mode="wait">
    {!selectedNode ? (
      <motion.div 
        key="form"
        initial={{ opacity: 0, x: 20 }}
        animate={{ opacity: 1, x: 0 }}
        exit={{ opacity: 0, x: -20 }}
        className="flex-1 flex flex-col"
      >
        <div className="absolute top-0 right-0 p-4">
          <span className="material-symbols-outlined text-primary/20 text-6xl" data-icon="wifi_tethering">wifi_tethering</span>
        </div>
        <h2 className="text-2xl font-headline font-bold text-on-surface mb-1">Establish Uplink</h2>
        <p className="text-on-surface-variant font-mono text-xs uppercase tracking-widest mb-8">Protocol: Secure_Handshake</p>
        <form className="space-y-6">
          <div className="space-y-1">
            <label className="text-[10px] font-mono text-primary-fixed uppercase tracking-[0.2em] ml-1">Identity_String</label>
            <input className="w-full bg-surface-container-lowest border-0 border-b border-outline-variant focus:border-primary-fixed focus:ring-0 text-on-surface font-mono text-sm py-3 transition-all placeholder:text-outline" placeholder="NAME // REQUIRED" type="text"/>
          </div>
          <div className="space-y-1">
            <label className="text-[10px] font-mono text-primary-fixed uppercase tracking-[0.2em] ml-1">Frequency_Address</label>
            <input className="w-full bg-surface-container-lowest border-0 border-b border-outline-variant focus:border-primary-fixed focus:ring-0 text-on-surface font-mono text-sm py-3 transition-all placeholder:text-outline" placeholder="EMAIL // REQUIRED" type="email"/>
          </div>
          <div className="space-y-1">
            <label className="text-[10px] font-mono text-primary-fixed uppercase tracking-[0.2em] ml-1">Signal_Content</label>
            <textarea className="w-full bg-surface-container-lowest border-0 border-b border-outline-variant focus:border-primary-fixed focus:ring-0 text-on-surface font-mono text-sm py-3 transition-all placeholder:text-outline resize-none" placeholder="MESSAGE // OPTIONAL" rows={3}></textarea>
          </div>
          <button className="w-full bg-primary text-on-primary font-headline font-bold py-4 rounded shadow-[0_0_15px_rgba(0,240,255,0.4)] hover:scale-[1.02] active:scale-95 transition-all flex items-center justify-center gap-2" type="submit">
            <span className="material-symbols-outlined text-lg">send</span>
            TRANSMIT SIGNAL
          </button>
        </form>
      </motion.div>
    ) : (
      <motion.div 
        key="details"
        initial={{ opacity: 0, x: 20 }}
        animate={{ opacity: 1, x: 0 }}
        exit={{ opacity: 0, x: -20 }}
        className="flex-1 flex flex-col"
      >
        <div className="absolute top-0 right-0 p-4">
          <span className="material-symbols-outlined text-primary/20 text-6xl animate-pulse">radar</span>
        </div>
        <h2 className="text-2xl font-headline font-bold text-on-surface mb-1">{selectedNode}</h2>
        <p className="text-primary font-mono text-xs uppercase tracking-widest mb-8">Status: Station_Diagnostic</p>
        
        <div className="flex-1 space-y-8">
          <div className="bg-surface-container-lowest/50 p-4 rounded border border-primary/20">
            <div className="text-[10px] font-mono text-on-surface-variant uppercase tracking-[0.2em] mb-4">Deployment_Identity</div>
            <div className="space-y-4">
              <div className="flex flex-col">
                <span className="text-[9px] font-mono text-primary/40 uppercase">Organisation</span>
                <span className="text-lg font-headline font-bold text-on-surface">{activeData?.company}</span>
              </div>
              <div className="flex flex-col">
                <span className="text-[9px] font-mono text-primary/40 uppercase">Mission_Duration</span>
                <span className="text-lg font-headline font-bold text-primary">{activeData?.years}</span>
              </div>
            </div>
          </div>

          <div className="space-y-4">
            <div className="flex justify-between items-center text-[10px] font-mono">
              <span className="text-on-surface-variant uppercase">Telemetry_Lock:</span>
              <span className="text-primary">VERIFIED</span>
            </div>
            <div className="flex justify-between items-center text-[10px] font-mono">
              <span className="text-on-surface-variant uppercase">Coordinate_Precision:</span>
              <span className="text-primary">OPTIMAL</span>
            </div>
            <div className="pt-4 border-t border-primary/10 flex justify-between items-center">
              <div className="flex flex-col">
                <span className="text-[8px] font-mono text-on-surface-variant uppercase tracking-widest">Geolocation</span>
                <span className="text-[10px] font-mono text-on-surface">{activeData?.lat} / {activeData?.lon}</span>
              </div>
              <button 
                onClick={() => setSelectedNode(null)}
                className="p-2 hover:bg-primary/10 rounded transition-colors"
                title="Return to Uplink"
              >
                <span className="material-symbols-outlined text-primary">close</span>
              </button>
            </div>
          </div>
        </div>

        <div className="mt-auto pt-6 flex gap-2">
          <button className="flex-1 bg-surface-container-high border border-outline-variant hover:border-primary text-[10px] font-mono font-bold py-3 px-2 rounded transition-all uppercase tracking-widest text-on-surface">
            Request_Logs
          </button>
          <button className="flex-1 bg-surface-container-high border border-outline-variant hover:border-primary text-[10px] font-mono font-bold py-3 px-2 rounded transition-all uppercase tracking-widest text-on-surface">
            Node_Status
          </button>
        </div>
      </motion.div>
    )}
  </AnimatePresence>
</div>
{/*  Satellite Social Links  */}
<div className="grid grid-cols-3 gap-4">
<a className="bg-surface-container-low border border-outline-variant/20 p-4 rounded-xl flex flex-col items-center justify-center gap-2 group hover:border-primary transition-all" href="https://github.com/lasithdilshan20" target="_blank" rel="noreferrer">
<svg className="w-5 h-5 fill-on-surface-variant group-hover:fill-primary transition-colors" viewBox="0 0 24 24"><path d="M12 0C5.374 0 0 5.373 0 12c0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23A11.509 11.509 0 0112 5.803c1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576C20.566 21.797 24 17.3 24 12c0-6.627-5.373-12-12-12z"/></svg>
<span className="text-[8px] font-mono text-on-surface-variant uppercase tracking-widest">GitHub</span>
</a>
<a className="bg-surface-container-low border border-outline-variant/20 p-4 rounded-xl flex flex-col items-center justify-center gap-2 group hover:border-primary transition-all" href="https://www.linkedin.com/in/lasitha-wijenayake/" target="_blank" rel="noreferrer">
<svg className="w-5 h-5 fill-on-surface-variant group-hover:fill-primary transition-colors" viewBox="0 0 24 24"><path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z"/></svg>
<span className="text-[8px] font-mono text-on-surface-variant uppercase tracking-widest">LinkedIn</span>
</a>
<a className="bg-surface-container-low border border-outline-variant/20 p-4 rounded-xl flex flex-col items-center justify-center gap-2 group hover:border-primary transition-all" href="https://lasithdilshan20.medium.com/" target="_blank" rel="noreferrer">
<svg className="w-5 h-5 fill-on-surface-variant group-hover:fill-primary transition-colors" viewBox="0 0 24 24"><path d="M13.54 12a6.8 6.8 0 11-6.77-6.82A6.77 6.77 0 0113.54 12zM20.96 12c0 3.54-1.51 6.42-3.38 6.42s-3.38-2.88-3.38-6.42 1.51-6.42 3.38-6.42 3.38 2.88 3.38 6.42zM24 12c0 3.17-.53 5.75-1.19 5.75s-1.19-2.58-1.19-5.75.53-5.75 1.19-5.75 1.19 2.58 1.19 5.75z"/></svg>
<span className="text-[8px] font-mono text-on-surface-variant uppercase tracking-widest">Medium</span>
</a>
</div>
</div>
{/*  Bento Diagnostic Grid  */}
<div className="col-span-12 grid grid-cols-1 md:grid-cols-4 gap-6 mt-6">
<div className="md:col-span-1 bg-surface-container-low border border-primary/5 p-6 rounded-xl hover:border-primary/20 transition-all">
<span className="material-symbols-outlined text-primary-fixed mb-4" data-icon="speed">speed</span>
<h3 className="font-headline font-bold text-on-surface">99.9% Uptime</h3>
<p className="text-on-surface-variant text-xs mt-2 font-mono">Continuous monitoring active across all cloud test clusters.</p>
</div>
<div className="md:col-span-1 bg-surface-container-low border border-primary/5 p-6 rounded-xl hover:border-primary/20 transition-all">
<span className="material-symbols-outlined text-secondary-dim mb-4" data-icon="bug_report">bug_report</span>
<h3 className="font-headline font-bold text-on-surface">Zero Leakage</h3>
<p className="text-on-surface-variant text-xs mt-2 font-mono">Automated regressions ensuring payload integrity per release.</p>
</div>
<div className="md:col-span-2 bg-surface-container-low border border-primary/5 p-6 rounded-xl relative overflow-hidden hover:border-primary/20 transition-all">
<div className="flex justify-between items-start">
<div>
<h3 className="font-headline font-bold text-on-surface text-xl">Cloud Infrastructure</h3>
<p className="text-on-surface-variant text-xs mt-1 font-mono uppercase tracking-widest">Scalable Test Hubs</p>
</div>
<div className="flex -space-x-2">
<div className="w-8 h-8 rounded-full border-2 border-surface bg-surface-container-high flex items-center justify-center">
<span className="material-symbols-outlined text-[12px]" data-icon="cloud">cloud</span>
</div>
<div className="w-8 h-8 rounded-full border-2 border-surface bg-surface-container-high flex items-center justify-center">
<span className="material-symbols-outlined text-[12px]" data-icon="dns">dns</span>
</div>
<div className="w-8 h-8 rounded-full border-2 border-surface bg-primary text-on-primary flex items-center justify-center text-[8px] font-bold">+12</div>
</div>
</div>
{/*  Mini chart representation  */}
<div className="mt-6 flex items-end gap-1 h-12">
<div className="w-full bg-primary/20 rounded-t h-4 hover:bg-primary transition-all"></div>
<div className="w-full bg-primary/20 rounded-t h-8 hover:bg-primary transition-all"></div>
<div className="w-full bg-primary/20 rounded-t h-6 hover:bg-primary transition-all"></div>
<div className="w-full bg-primary/20 rounded-t h-12 hover:bg-primary transition-all"></div>
<div className="w-full bg-primary/20 rounded-t h-10 hover:bg-primary transition-all"></div>
<div className="w-full bg-primary/20 rounded-t h-7 hover:bg-primary transition-all"></div>
<div className="w-full bg-primary/20 rounded-t h-9 hover:bg-primary transition-all"></div>
<div className="w-full bg-primary/20 rounded-t h-5 hover:bg-primary transition-all"></div>
</div>
</div>
</div>
</div>

    </>
  );
}
