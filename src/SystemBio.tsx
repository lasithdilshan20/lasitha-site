
export default function SystemBio() {
  return (
    <>

{/*  Hero Section: Cyber-futuristic Profile  */}
<section className="grid grid-cols-1 lg:grid-cols-12 gap-8 mb-12">
<div className="lg:col-span-8 glass-module rounded-xl p-8 border border-cyan-500/10 flex flex-col md:flex-row gap-8 relative overflow-hidden">
<div className="absolute -right-12 -top-12 w-64 h-64 bg-cyan-500/5 rounded-full blur-3xl"></div>
<div className="shrink-0 relative">
<div className="w-48 h-48 rounded-xl border-2 border-cyan-400/20 p-2 overflow-hidden bg-surface-container-lowest">
<img alt="Lasitha Wijenayake GitHub Bio Image" className="w-full h-full object-cover rounded-lg filter grayscale hover:grayscale-0 transition-all duration-500" data-alt="a monochromatic, high-contrast headshot of a software engineer integrated into a futuristic digital interface with floating data metrics" src="/profile-pic.png"/>
</div>
<div className="absolute -bottom-3 -right-3 px-3 py-1 bg-cyan-400 text-on-primary-container font-headline font-bold text-[10px] tracking-widest uppercase rounded-sm flex items-center gap-2">
<span className="w-2 h-2 bg-white rounded-full animate-pulse"></span> Verified SDET
                    </div>
</div>
<div className="flex flex-col justify-center">
<h1 className="text-4xl md:text-5xl font-headline font-bold tracking-tighter text-on-surface mb-2">
                        LASITHA <span className="text-primary-fixed">WIJENAYAKE</span>
</h1>
<div className="flex items-center gap-4 mb-4">
<span className="text-secondary-fixed-dim font-label text-sm uppercase tracking-widest flex items-center gap-2">
<span className="material-symbols-outlined text-base">verified</span> Cypress Ambassador
                        </span>
<span className="text-outline text-sm font-label">/</span>
<span className="text-on-surface-variant font-label text-sm uppercase tracking-widest">Colombo, Sri Lanka</span>
</div>
<p className="text-on-surface-variant font-body leading-relaxed max-w-xl">
                        Architecting invisible infrastructure for high-performance automation. Specializing in end-to-end testing frameworks that scale with the speed of thought. Bridging the gap between human intent and machine execution.
                    </p>
</div>
</div>
{/*  Stats Module  */}
<div className="lg:col-span-4 grid grid-cols-2 gap-4">
<div className="glass-module rounded-xl p-6 border border-cyan-500/10 flex flex-col justify-between">
<span className="font-label text-[10px] text-cyan-400/60 uppercase tracking-[0.2em]">Stability</span>
<div className="text-3xl font-headline font-bold text-on-surface">99.9%</div>
<div className="w-full bg-surface-container-highest h-1 rounded-full mt-2">
<div className="bg-cyan-400 h-full w-[99.9%] rounded-full shadow-[0_0_8px_rgba(0,238,252,0.5)]"></div>
</div>
</div>
<div className="glass-module rounded-xl p-6 border border-cyan-500/10 flex flex-col justify-between">
<span className="font-label text-[10px] text-secondary-fixed-dim/60 uppercase tracking-[0.2em]">Deployments</span>
<div className="text-3xl font-headline font-bold text-on-surface">1.2k+</div>
<span className="text-[10px] text-on-surface-variant mt-2">Manual actions bypassed</span>
</div>
<div className="lg:col-span-2 glass-module rounded-xl p-6 border border-cyan-500/10 flex flex-col gap-4">
<span className="font-label text-[10px] text-on-surface-variant uppercase tracking-[0.2em]">System Status</span>
<div className="flex items-center gap-3">
<span className="material-symbols-outlined text-error-dim">settings_heart</span>
<div className="flex flex-col">
<span className="text-sm font-label font-medium">CORE ENGINE ACTIVE</span>
<span className="text-[10px] font-label text-on-surface-variant">Pulse: 60bpm | Temp: Optimal</span>
</div>
</div>
</div>
</div>
</section>
{/*  Bento Grid: Experience and Skills  */}
<section className="grid grid-cols-1 lg:grid-cols-12 gap-8">
{/*  Experience Timeline  */}
<div className="lg:col-span-7 glass-module rounded-xl border border-cyan-500/10 p-8">
<div className="flex justify-between items-center mb-10">
<h2 className="text-xl font-headline font-bold tracking-tight flex items-center gap-3">
<span className="material-symbols-outlined text-primary-fixed">history</span>
                        DEPLOYMENT TIMELINE
                    </h2>
</div>
<div className="space-y-12 relative before:absolute before:left-[11px] before:top-2 before:bottom-2 before:w-[2px] before:bg-cyan-500/10">
{/*  Item 1  */}
<div className="relative pl-10 group">
<div className="absolute left-0 top-1.5 w-6 h-6 rounded-full bg-surface-container border-2 border-primary-fixed flex items-center justify-center z-10 group-hover:shadow-[0_0_15px_rgba(143,245,255,0.4)] transition-all">
<div className="w-2 h-2 bg-primary-fixed rounded-full"></div>
</div>
<div className="flex flex-col md:flex-row md:items-center justify-between gap-2 mb-2">
<h3 className="text-lg font-headline font-bold text-on-surface">Senior SDET</h3>
<span className="font-label text-[10px] px-3 py-1 bg-surface-container-highest text-on-surface-variant rounded uppercase">Present</span>
</div>
<div className="text-primary-fixed font-label text-xs tracking-widest mb-3 uppercase">Global_Tech_Systems</div>
<p className="text-sm text-on-surface-variant leading-relaxed mb-4">
                            Orchestrating large-scale automation architectures using Cypress and Playwright. Managed distributed CI/CD pipelines across 50+ microservices. Reduced regression runtime by 65%.
                        </p>
<div className="flex gap-2 flex-wrap">
<span className="px-2 py-1 bg-surface-container-highest text-[9px] text-on-surface-variant font-label rounded">Infrastructure</span>
<span className="px-2 py-1 bg-surface-container-highest text-[9px] text-on-surface-variant font-label rounded">Kubernetes</span>
</div>
</div>
{/*  Item 2  */}
<div className="relative pl-10 group">
<div className="absolute left-0 top-1.5 w-6 h-6 rounded-full bg-surface-container border-2 border-outline-variant flex items-center justify-center z-10 group-hover:border-secondary-dim transition-all">
<div className="w-2 h-2 bg-outline-variant group-hover:bg-secondary-dim rounded-full"></div>
</div>
<div className="flex flex-col md:flex-row md:items-center justify-between gap-2 mb-2">
<h3 className="text-lg font-headline font-bold text-on-surface">Automation Specialist</h3>
<span className="font-label text-[10px] px-3 py-1 bg-surface-container-highest text-on-surface-variant rounded uppercase">2020 - 2022</span>
</div>
<div className="text-secondary-fixed-dim font-label text-xs tracking-widest mb-3 uppercase">Cyber_Dyne_Labs</div>
<p className="text-sm text-on-surface-variant leading-relaxed">
                            Engineered proprietary Selenium-based testing frameworks for hardware integration. Implemented AI-driven self-healing selectors for legacy web portals.
                        </p>
</div>
</div>
</div>
{/*  Skill Matrix & Technical Specs  */}
<div className="lg:col-span-5 flex flex-col gap-8">
{/*  Holographic Skill Matrix  */}
<div className="glass-module rounded-xl border border-cyan-500/10 p-8 flex-1 overflow-hidden relative">
<div className="absolute top-0 right-0 p-4">
<span className="material-symbols-outlined text-cyan-400/20 text-6xl">blur_on</span>
</div>
<h2 className="text-xl font-headline font-bold tracking-tight mb-8">SKILL MATRIX</h2>
<div className="space-y-6">
<div>
<div className="flex justify-between items-center mb-2">
<span className="font-label text-xs text-on-surface-variant">Core Automation</span>
<span className="font-label text-xs text-cyan-400">95%</span>
</div>
<div className="w-full bg-surface-container-lowest h-2 rounded-sm border border-outline-variant/30">
<div className="bg-primary-fixed h-full w-[95%] shadow-[0_0_10px_rgba(0,238,252,0.4)]"></div>
</div>
</div>
<div>
<div className="flex justify-between items-center mb-2">
<span className="font-label text-xs text-on-surface-variant">Scripting &amp; Logic</span>
<span className="font-label text-xs text-cyan-400">90%</span>
</div>
<div className="w-full bg-surface-container-lowest h-2 rounded-sm border border-outline-variant/30">
<div className="bg-primary-fixed h-full w-[90%] shadow-[0_0_10px_rgba(0,238,252,0.4)]"></div>
</div>
</div>
<div>
<div className="flex justify-between items-center mb-2">
<span className="font-label text-xs text-on-surface-variant">DevOps &amp; Orchestration</span>
<span className="font-label text-xs text-cyan-400">85%</span>
</div>
<div className="w-full bg-surface-container-lowest h-2 rounded-sm border border-outline-variant/30">
<div className="bg-primary-fixed h-full w-[85%] shadow-[0_0_10px_rgba(0,238,252,0.4)]"></div>
</div>
</div>
</div>
<div className="mt-10 pt-6 border-t border-cyan-500/10">
<div className="text-[10px] font-label text-on-surface-variant uppercase tracking-[0.2em] mb-4">Neural Networks (Tools)</div>
<div className="flex flex-wrap gap-2">
<span className="px-3 py-1 bg-surface-container-high border border-outline-variant text-[11px] font-label text-on-surface-variant rounded-md">Cypress</span>
<span className="px-3 py-1 bg-surface-container-high border border-outline-variant text-[11px] font-label text-on-surface-variant rounded-md">Playwright</span>
<span className="px-3 py-1 bg-surface-container-high border border-outline-variant text-[11px] font-label text-on-surface-variant rounded-md">Selenium</span>
<span className="px-3 py-1 bg-surface-container-high border border-outline-variant text-[11px] font-label text-on-surface-variant rounded-md">Appium</span>
</div>
</div>
</div>
{/*  Technical Specs Module  */}
<div className="glass-module rounded-xl border border-cyan-500/10 p-8 bg-gradient-to-br from-surface-container-low to-black">
<h2 className="text-xl font-headline font-bold tracking-tight mb-6">TECHNICAL SPECS</h2>
<div className="grid grid-cols-2 gap-y-4 gap-x-8">
<div className="flex flex-col gap-1">
<span className="text-[9px] font-label text-on-surface-variant uppercase">Runtime Env</span>
<span className="text-sm font-label text-cyan-400">Docker / K8s</span>
</div>
<div className="flex flex-col gap-1">
<span className="text-[9px] font-label text-on-surface-variant uppercase">Languages</span>
<span className="text-sm font-label text-cyan-400">TS / Python</span>
</div>
<div className="flex flex-col gap-1">
<span className="text-[9px] font-label text-on-surface-variant uppercase">CI Systems</span>
<span className="text-sm font-label text-cyan-400">Jenkins / GitHub</span>
</div>
<div className="flex flex-col gap-1">
<span className="text-[9px] font-label text-on-surface-variant uppercase">Architecture</span>
<span className="text-sm font-label text-cyan-400">Microservices</span>
</div>
</div>
<button className="w-full mt-8 py-3 bg-primary text-on-primary font-headline font-bold text-sm tracking-widest rounded shadow-[0_0_15px_rgba(0,240,255,0.4)] hover:bg-primary-container transition-all uppercase">
                        Initialize Diagnostic
                    </button>
</div>
</div>
</section>
{/*  Project Visualization (Implicit)  */}
<section className="mt-12">
<div className="glass-module rounded-xl border border-cyan-500/10 p-8 overflow-hidden">
<div className="flex justify-between items-center mb-8">
<h2 className="text-xl font-headline font-bold tracking-tight">NODES &amp; REPOSITORIES</h2>
<div className="flex items-center gap-2">
<div className="w-2 h-2 rounded-full bg-primary-fixed animate-pulse"></div>
<span className="text-[10px] font-label uppercase tracking-widest text-on-surface-variant">Scanning live source</span>
</div>
</div>
<div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
{/*  Project Card 1  */}
<div className="bg-surface-container-lowest/40 p-5 border border-outline-variant/20 rounded-lg hover:border-cyan-400/50 transition-all cursor-pointer group">
<div className="flex justify-between items-start mb-4">
<span className="material-symbols-outlined text-secondary-dim">hub</span>
<span className="text-[10px] font-label text-on-surface-variant">TS</span>
</div>
<h4 className="font-headline font-bold mb-2 text-on-surface group-hover:text-cyan-400 transition-colors">Framework_Orchestrator</h4>
<p className="text-xs text-on-surface-variant line-clamp-2">Autonomous testing layer for high-concurrency e-commerce engines.</p>
</div>
{/*  Project Card 2  */}
<div className="bg-surface-container-lowest/40 p-5 border border-outline-variant/20 rounded-lg hover:border-cyan-400/50 transition-all cursor-pointer group">
<div className="flex justify-between items-start mb-4">
<span className="material-symbols-outlined text-primary-fixed">terminal</span>
<span className="text-[10px] font-label text-on-surface-variant">PY</span>
</div>
<h4 className="font-headline font-bold mb-2 text-on-surface group-hover:text-cyan-400 transition-colors">Pulse_Monitor_v2</h4>
<p className="text-xs text-on-surface-variant line-clamp-2">Real-time health telemetry collector for distributed test nodes.</p>
</div>
{/*  Project Card 3  */}
<div className="bg-surface-container-lowest/40 p-5 border border-outline-variant/20 rounded-lg hover:border-cyan-400/50 transition-all cursor-pointer group">
<div className="flex justify-between items-start mb-4">
<span className="material-symbols-outlined text-tertiary-fixed-dim">data_thresholding</span>
<span className="text-[10px] font-label text-on-surface-variant">JS</span>
</div>
<h4 className="font-headline font-bold mb-2 text-on-surface group-hover:text-cyan-400 transition-colors">Visual_Regression_Core</h4>
<p className="text-xs text-on-surface-variant line-clamp-2">Pixel-perfect automated diff engine with AI noise reduction.</p>
</div>
</div>
</div>
</section>

    </>
  );
}
