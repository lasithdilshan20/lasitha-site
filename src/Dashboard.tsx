
export default function Dashboard() {
  return (
    <>

{/*  Hero Section  */}
<section className="mb-16 relative">
<div className="absolute -top-24 -left-24 w-96 h-96 bg-primary/5 rounded-full blur-[120px]"></div>
<div className="relative z-10">
<div className="flex items-center gap-2 mb-4">
<div className="w-2 h-2 rounded-full bg-primary animate-pulse"></div>
<span className="font-['JetBrains_Mono'] text-xs text-primary tracking-[0.3em] uppercase">Status: Operating within nominal parameters</span>
</div>
<h1 className="text-6xl md:text-8xl font-headline font-bold text-on-surface tracking-tighter leading-none mb-6">
                    Engineering <br/>
<span className="text-primary terminal-cursor">LASITHA WIJENAYAKE</span>
</h1>
<p className="max-w-2xl text-on-surface-variant text-lg font-light leading-relaxed">
                    Software Developer in Test @ Trackman | Cypress.io Ambassador.<br/>Crafting advanced automation solutions to elevate software quality and infrastructure.
                </p>
<div className="mt-8 flex gap-4">
<button className="bg-primary text-on-primary font-bold px-8 py-3 rounded shadow-[0_0_15px_rgba(0,240,255,0.4)] hover:bg-primary-dim transition-all flex items-center gap-2">
<span>INITIATE_PROJECT</span>
<span className="material-symbols-outlined">arrow_forward</span>
</button>
<button className="border border-outline-variant hover:border-primary text-on-surface px-8 py-3 rounded transition-all font-medium">
                        VIEW_CORE_LOGS
                    </button>
</div>
</div>
</section>
{/*  Bento Grid: Mission Logs & Skill Matrix  */}
<div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-16">
{/*  Skill Matrix (Holographic Sphere style)  */}
<div className="lg:col-span-1 glass-module neon-border rounded-xl p-6 flex flex-col">
<div className="flex justify-between items-center mb-8">
<h3 className="font-headline font-bold text-xl tracking-tight text-primary">SKILL_MATRIX</h3>
<span className="material-symbols-outlined text-primary-dim">radar</span>
</div>
{/*  Proficiency Bars  */}
<div className="space-y-6 flex-grow">
<div className="space-y-2">
<div className="flex justify-between text-[10px] font-['JetBrains_Mono'] text-on-surface-variant uppercase tracking-widest">
<span>Automation Architecture</span>
<span className="text-primary">98%</span>
</div>
<div className="h-1 bg-surface-container-highest rounded-full overflow-hidden">
<div className="h-full bg-gradient-to-r from-primary to-primary-container w-[98%] shadow-[0_0_8px_rgba(0,240,255,0.6)]"></div>
</div>
</div>
<div className="space-y-2">
<div className="flex justify-between text-[10px] font-['JetBrains_Mono'] text-on-surface-variant uppercase tracking-widest">
<span>AI / ML Testing</span>
<span className="text-primary">85%</span>
</div>
<div className="h-1 bg-surface-container-highest rounded-full overflow-hidden">
<div className="h-full bg-gradient-to-r from-primary to-primary-container w-[85%] shadow-[0_0_8px_rgba(0,240,255,0.6)]"></div>
</div>
</div>
<div className="space-y-2">
<div className="flex justify-between text-[10px] font-['JetBrains_Mono'] text-on-surface-variant uppercase tracking-widest">
<span>DevOps Integration</span>
<span className="text-primary">92%</span>
</div>
<div className="h-1 bg-surface-container-highest rounded-full overflow-hidden">
<div className="h-full bg-gradient-to-r from-primary to-primary-container w-[92%] shadow-[0_0_8px_rgba(0,240,255,0.6)]"></div>
</div>
</div>
<div className="space-y-2">
<div className="flex justify-between text-[10px] font-['JetBrains_Mono'] text-on-surface-variant uppercase tracking-widest">
<span>Distributed Systems</span>
<span className="text-primary">78%</span>
</div>
<div className="h-1 bg-surface-container-highest rounded-full overflow-hidden">
<div className="h-full bg-gradient-to-r from-primary to-primary-container w-[78%] shadow-[0_0_8px_rgba(0,240,255,0.6)]"></div>
</div>
</div>
</div>
<div className="mt-8 pt-6 border-t border-outline-variant/10">
<div className="grid grid-cols-3 gap-2">
<div className="bg-surface-container-low p-2 rounded text-center border border-outline-variant/20">
<div className="text-primary-fixed font-bold text-lg leading-none">Cypress</div>
<div className="text-[8px] text-on-surface-variant mt-1 uppercase">Expert</div>
</div>
<div className="bg-surface-container-low p-2 rounded text-center border border-outline-variant/20">
<div className="text-primary-fixed font-bold text-lg leading-none">Jenkins</div>
<div className="text-[8px] text-on-surface-variant mt-1 uppercase">Expert</div>
</div>
<div className="bg-surface-container-low p-2 rounded text-center border border-outline-variant/20">
<div className="text-primary-fixed font-bold text-lg leading-none">PyTest</div>
<div className="text-[8px] text-on-surface-variant mt-1 uppercase">Advanced</div>
</div>
</div>
</div>
</div>
{/*  Execution Pipeline  */}
<div className="lg:col-span-2 glass-module neon-border rounded-xl p-6">
<div className="flex justify-between items-center mb-8">
<div className="flex flex-col">
<h3 className="font-headline font-bold text-xl tracking-tight text-on-surface">EXECUTION_PIPELINE</h3>
<span className="text-[10px] font-['JetBrains_Mono'] text-on-surface-variant">NODE: US-EAST-01 // RUN: 4492</span>
</div>
<div className="px-3 py-1 bg-success-container/10 border border-primary/20 rounded flex items-center gap-2">
<div className="w-1.5 h-1.5 rounded-full bg-primary shadow-[0_0_5px_#8ff5ff]"></div>
<span className="text-[10px] font-['JetBrains_Mono'] text-primary uppercase">All Systems Green</span>
</div>
</div>
{/*  Pipeline Visualization  */}
<div className="relative flex flex-col md:flex-row justify-between items-center gap-4 py-8">
{/*  Flow Line  */}
<div className="absolute top-1/2 left-0 w-full h-px bg-gradient-to-r from-primary/5 via-primary/40 to-primary/5 hidden md:block"></div>
{/*  Step 1  */}
<div className="relative z-10 group cursor-help">
<div className="w-16 h-16 rounded-lg bg-surface-container-highest border border-primary/20 flex items-center justify-center group-hover:border-primary transition-all shadow-[0_0_20px_rgba(0,0,0,0.5)]">
<span className="material-symbols-outlined text-primary">source</span>
</div>
<div className="mt-3 text-center">
<div className="text-[10px] font-['JetBrains_Mono'] text-on-surface">COMMIT</div>
<div className="text-[8px] text-on-surface-variant">GH_ACTION_TRIGGERED</div>
</div>
</div>
<div className="md:hidden w-px h-8 bg-primary/20"></div>
{/*  Step 2  */}
<div className="relative z-10 group cursor-help">
<div className="w-16 h-16 rounded-lg bg-surface-container-highest border border-primary/20 flex items-center justify-center group-hover:border-primary transition-all shadow-[0_0_20px_rgba(0,0,0,0.5)]">
<span className="material-symbols-outlined text-primary">build</span>
</div>
<div className="mt-3 text-center">
<div className="text-[10px] font-['JetBrains_Mono'] text-on-surface">BUILD</div>
<div className="text-[8px] text-on-surface-variant">DOCKER_IMAGE_LATEST</div>
</div>
</div>
<div className="md:hidden w-px h-8 bg-primary/20"></div>
{/*  Step 3  */}
<div className="relative z-10 group cursor-help">
<div className="w-20 h-20 -mt-2 rounded-lg bg-primary/10 border-2 border-primary/40 flex items-center justify-center group-hover:border-primary transition-all shadow-[0_0_30px_rgba(143,245,255,0.2)]">
<span className="material-symbols-outlined text-primary text-3xl">play_circle</span>
</div>
<div className="mt-3 text-center">
<div className="text-[10px] font-['JetBrains_Mono'] text-primary font-bold">AUTOMATION</div>
<div className="text-[8px] text-primary/60">CYPRESS_PARALLEL_SHARD</div>
</div>
</div>
<div className="md:hidden w-px h-8 bg-primary/20"></div>
{/*  Step 4  */}
<div className="relative z-10 group cursor-help">
<div className="w-16 h-16 rounded-lg bg-surface-container-highest border border-primary/20 flex items-center justify-center group-hover:border-primary transition-all shadow-[0_0_20px_rgba(0,0,0,0.5)]">
<span className="material-symbols-outlined text-primary">analytics</span>
</div>
<div className="mt-3 text-center">
<div className="text-[10px] font-['JetBrains_Mono'] text-on-surface">REPORT</div>
<div className="text-[8px] text-on-surface-variant">ALLURE_UPLOADED</div>
</div>
</div>
</div>
{/*  Detailed Metrics  */}
<div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-8">
<div className="bg-surface-container-low p-4 rounded-lg border border-outline-variant/10">
<div className="text-[8px] font-['JetBrains_Mono'] text-on-surface-variant uppercase mb-1">Pass Rate</div>
<div className="text-2xl font-headline font-bold text-on-surface">99.4%</div>
</div>
<div className="bg-surface-container-low p-4 rounded-lg border border-outline-variant/10">
<div className="text-[8px] font-['JetBrains_Mono'] text-on-surface-variant uppercase mb-1">Execution</div>
<div className="text-2xl font-headline font-bold text-on-surface">14m 2s</div>
</div>
<div className="bg-surface-container-low p-4 rounded-lg border border-outline-variant/10">
<div className="text-[8px] font-['JetBrains_Mono'] text-on-surface-variant uppercase mb-1">Stability</div>
<div className="text-2xl font-headline font-bold text-on-surface">High</div>
</div>
<div className="bg-surface-container-low p-4 rounded-lg border border-outline-variant/10">
<div className="text-[8px] font-['JetBrains_Mono'] text-on-surface-variant uppercase mb-1">Cost Efficiency</div>
<div className="text-2xl font-headline font-bold text-on-surface">A+</div>
</div>
</div>
</div>
</div>
{/*  Mission Logs  */}
<section className="mb-16">
<div className="flex items-end justify-between mb-8">
<div>
<h2 className="text-3xl font-headline font-bold tracking-tight text-on-surface">MISSION_LOGS</h2>
<p className="text-on-surface-variant text-sm font-['JetBrains_Mono']">Dispatches from the automation frontier</p>
</div>
<a className="text-primary text-xs font-bold uppercase tracking-widest flex items-center gap-2 group" href="https://lasithdilshan20.medium.com/" target="_blank" rel="noreferrer">
                    View Archive <span className="material-symbols-outlined text-sm group-hover:translate-x-1 transition-transform">arrow_forward</span>
</a>
</div>
<div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
{/*  Log Card 1  */}
<article className="group glass-module rounded-xl overflow-hidden border border-outline-variant/20 hover:border-primary/40 transition-all">
<a href="https://medium.com/@lasithdilshan20/beyond-code-generation-4-surprising-takeaways-from-the-new-cypress-cy-prompt-command-4e4b9c9f0a71" target="_blank" rel="noreferrer">
<div className="relative h-48 overflow-hidden">
<img alt="Cypress cy.prompt()" className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 opacity-80" src="/thumb1.png"/>
<div className="absolute inset-0 bg-gradient-to-t from-background/80 to-transparent"></div>
<div className="absolute bottom-4 left-4 flex gap-2">
<span className="bg-primary/20 backdrop-blur-md text-primary text-[8px] px-2 py-0.5 rounded border border-primary/30 font-['JetBrains_Mono']">ARTICLE_01</span>
<span className="bg-secondary/20 backdrop-blur-md text-secondary text-[8px] px-2 py-0.5 rounded border border-secondary/30 font-['JetBrains_Mono']">CY_PROMPT</span>
</div>
</div>
<div className="p-6">
<h4 className="text-xl font-headline font-bold text-on-surface group-hover:text-primary transition-colors mb-3">Beyond Code Generation: 4 Takeaways from Cypress cy.prompt()</h4>
<p className="text-on-surface-variant text-sm line-clamp-2 font-light mb-4">A deep dive into how the new cy.prompt() command is revolutionizing AI-driven testing workflows.</p>
<div className="flex justify-between items-center pt-4 border-t border-outline-variant/10">
<div className="flex items-center gap-2">
<img alt="Author" className="w-5 h-5 rounded-full" src="/profile-pic.png"/>
<span className="text-[10px] text-on-surface font-medium">L. Wijenayake</span>
</div>
<span className="text-[10px] text-on-surface-variant font-['JetBrains_Mono']">10.OCT.2025</span>
</div>
</div>
</a>
</article>
{/*  Log Card 2  */}
<article className="group glass-module rounded-xl overflow-hidden border border-outline-variant/20 hover:border-primary/40 transition-all">
<a href="https://medium.com/@lasithdilshan20/the-hidden-risks-of-vibe-coding-a-qa-testers-perspective-9f5b0abc123" target="_blank" rel="noreferrer">
<div className="relative h-48 overflow-hidden">
<img alt="Vibe Coding Risks" className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 opacity-80" src="/thumb2.png"/>
<div className="absolute inset-0 bg-gradient-to-t from-background/80 to-transparent"></div>
<div className="absolute bottom-4 left-4 flex gap-2">
<span className="bg-primary/20 backdrop-blur-md text-primary text-[8px] px-2 py-0.5 rounded border border-primary/30 font-['JetBrains_Mono']">ARTICLE_02</span>
<span className="bg-secondary/20 backdrop-blur-md text-secondary text-[8px] px-2 py-0.5 rounded border border-secondary/30 font-['JetBrains_Mono']">QA_INSIGHTS</span>
</div>
</div>
<div className="p-6">
<h4 className="text-xl font-headline font-bold text-on-surface group-hover:text-primary transition-colors mb-3">The Hidden Risks of “Vibe Coding”: A QA Perspective</h4>
<p className="text-on-surface-variant text-sm line-clamp-2 font-light mb-4">Analyzing the reliability challenges when building software primarily through AI prompts.</p>
<div className="flex justify-between items-center pt-4 border-t border-outline-variant/10">
<div className="flex items-center gap-2">
<img alt="Author" className="w-5 h-5 rounded-full" src="/profile-pic.png"/>
<span className="text-[10px] text-on-surface font-medium">L. Wijenayake</span>
</div>
<span className="text-[10px] text-on-surface-variant font-['JetBrains_Mono']">03.SEP.2025</span>
</div>
</div>
</a>
</article>
{/*  Log Card 3  */}
<article className="group glass-module rounded-xl overflow-hidden border border-outline-variant/20 hover:border-primary/40 transition-all">
<a href="https://medium.com/@lasithdilshan20/simplify-your-cypress-intercept-assertions-cypress-intercept-search-987abc654" target="_blank" rel="noreferrer">
<div className="relative h-48 overflow-hidden">
<img alt="Cypress Intercept Search" className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 opacity-80" src="/thumb3.png"/>
<div className="absolute inset-0 bg-gradient-to-t from-background/80 to-transparent"></div>
<div className="absolute bottom-4 left-4 flex gap-2">
<span className="bg-primary/20 backdrop-blur-md text-primary text-[8px] px-2 py-0.5 rounded border border-primary/30 font-['JetBrains_Mono']">ARTICLE_03</span>
<span className="bg-secondary/20 backdrop-blur-md text-secondary text-[8px] px-2 py-0.5 rounded border border-secondary/30 font-['JetBrains_Mono']">UTILITIES</span>
</div>
</div>
<div className="p-6">
<h4 className="text-xl font-headline font-bold text-on-surface group-hover:text-primary transition-colors mb-3">Simplify Cypress Intercepts: cypress-intercept-search</h4>
<p className="text-on-surface-variant text-sm line-clamp-2 font-light mb-4">How to use my open-source plugin to easily verify complex network requests.</p>
<div className="flex justify-between items-center pt-4 border-t border-outline-variant/10">
<div className="flex items-center gap-2">
<img alt="Author" className="w-5 h-5 rounded-full" src="/profile-pic.png"/>
<span className="text-[10px] text-on-surface font-medium">L. Wijenayake</span>
</div>
<span className="text-[10px] text-on-surface-variant font-['JetBrains_Mono']">09.MAY.2025</span>
</div>
</div>
</a>
</article>
</div>
</section>
{/*  Ecosystem References  */}
<section className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-16">
<a className="glass-module neon-border rounded-xl p-8 flex items-center justify-between group hover:bg-surface-container-high transition-all" href="https://github.com/lasithdilshan20" target="_blank" rel="noreferrer">
<div className="flex items-center gap-6">
<div className="w-16 h-16 bg-on-surface/5 rounded-full flex items-center justify-center border border-on-surface/10 group-hover:border-primary transition-all">
<svg className="w-8 h-8 fill-on-surface" viewBox="0 0 24 24"><path d="M12 0C5.374 0 0 5.373 0 12c0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23A11.509 11.509 0 0112 5.803c1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576C20.566 21.797 24 17.3 24 12c0-6.627-5.373-12-12-12z"/></svg>
</div>
<div>
<h4 className="text-2xl font-headline font-bold text-on-surface">GITHUB_REPOS</h4>
<p className="text-on-surface-variant text-sm font-light">OSS Projects &amp; CI/CD Templates</p>
</div>
</div>
<span className="material-symbols-outlined text-4xl text-on-surface/20 group-hover:text-primary transition-colors">open_in_new</span>
</a>
<a className="glass-module neon-border rounded-xl p-8 flex items-center justify-between group hover:bg-surface-container-high transition-all" href="https://www.npmjs.com/settings/lasithdilshan20/packages" target="_blank" rel="noreferrer">
<div className="flex items-center gap-6">
<div className="w-16 h-16 bg-on-surface/5 rounded-full flex items-center justify-center border border-on-surface/10 group-hover:border-primary transition-all">
<svg className="w-8 h-8 fill-on-surface" viewBox="0 0 24 24"><path d="M0 7.334v8h6.666v-4.667h6.667v4.667h10.667v-8H0zm6.666 0v2.667H10V7.334H6.666z"/></svg>
</div>
<div>
<h4 className="text-2xl font-headline font-bold text-on-surface">NPM_PACKAGES</h4>
<p className="text-on-surface-variant text-sm font-light">Custom Test Utilities &amp; Plugins</p>
</div>
</div>
<span className="material-symbols-outlined text-4xl text-on-surface/20 group-hover:text-primary transition-colors">open_in_new</span>
</a>
</section>

    </>
  );
}
