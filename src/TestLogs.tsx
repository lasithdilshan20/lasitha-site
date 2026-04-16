
export default function TestLogs() {
  return (
    <>

{/*  Header Section  */}
<header className="mb-12 flex flex-col md:flex-row md:items-end justify-between gap-6">
<div>
<div className="flex items-center gap-2 mb-2">
<div className="w-2 h-2 rounded-full bg-primary animate-pulse"></div>
<span className="font-mono text-xs text-primary-fixed uppercase tracking-[0.3em]">Live Core Stream</span>
</div>
<h1 className="text-4xl md:text-5xl font-headline font-bold tracking-tighter text-on-surface">Test Automation Logs</h1>
<p className="text-on-surface-variant font-mono text-sm mt-2">ENGINEER: Lasitha Wijenayake // SECTOR: CI/CD Pipeline</p>
</div>
<div className="flex gap-4">
<div className="bg-surface-container-low p-4 rounded-lg border border-outline-variant/20 flex flex-col items-end">
<span className="text-on-surface-variant text-[10px] font-mono uppercase">Global Coverage</span>
<span className="text-2xl font-bold text-primary font-headline">98.4%</span>
</div>
<div className="bg-surface-container-low p-4 rounded-lg border border-outline-variant/20 flex flex-col items-end">
<span className="text-on-surface-variant text-[10px] font-mono uppercase">Build Health</span>
<span className="text-2xl font-bold text-secondary font-headline">STABLE</span>
</div>
</div>
</header>
{/*  Bento Grid Layout for Logs  */}
<div className="grid grid-cols-1 xl:grid-cols-12 gap-6">
{/*  GitHub & NPM Activity Visualizers  */}
<div className="xl:col-span-4 flex flex-col gap-6">
{/*  GitHub Card  */}
<div className="bg-surface-container-low/60 backdrop-blur-md p-6 rounded-xl border border-outline-variant/10 inner-glow-cyan-10 flex flex-col h-64 overflow-hidden relative group">
<div className="flex justify-between items-center mb-4">
<div className="flex items-center gap-2">
<span className="material-symbols-outlined text-primary-fixed">folder_shared</span>
<span className="font-mono text-xs text-on-surface-variant">GITHUB REPOS</span>
</div>
<span className="text-primary-fixed text-[10px] font-mono">ID: GH_17</span>
</div>
<img alt="GitHub Repository Overview" className="absolute inset-0 w-full h-full object-cover opacity-20 group-hover:opacity-40 transition-opacity duration-500 mix-blend-luminosity" data-alt="Screenshot of a dark themed code repository list with green activity charts and monospaced text elements" src="https://lh3.googleusercontent.com/aida-public/AB6AXuCnMOltP734vi_HzKDsHEjwNLQ97Xt79YMtA0dIfbNA33YdiyP9bm3EU8sCxneZDXmUS0Rpki7PcaT30ZQN_JXO3vABYdhne-ASVxEV8sK8uN-S2zrRpwqmuLYpcV2aSX0_bjp3Yt8CuvYHVNZNy9fe4pAY1ala3Hyn0Oc8uXCLnz6KIiGVRggnL_mqILS5myRiztTYxNDiKBYecb5Wk7cL5-XUZsiURfgirAX8ij6kyZfwi7C7UtT-kkOYFKATuRAk4a0MI490vcwI"/>
<div className="mt-auto relative z-10">
<h3 className="text-xl font-bold text-primary mb-1">Source Control</h3>
<p className="text-on-surface-variant text-xs font-mono">Analyzing 42 active repositories across production and staging environments.</p>
</div>
</div>
{/*  NPM Card  */}
<div className="bg-surface-container-low/60 backdrop-blur-md p-6 rounded-xl border border-outline-variant/10 inner-glow-cyan-10 flex flex-col h-64 overflow-hidden relative group">
<div className="flex justify-between items-center mb-4">
<div className="flex items-center gap-2">
<span className="material-symbols-outlined text-secondary-dim">package</span>
<span className="font-mono text-xs text-on-surface-variant">NPM REGISTRY</span>
</div>
<span className="text-secondary-dim text-[10px] font-mono">ID: NPM_16</span>
</div>
<img alt="NPM Package Distribution" className="absolute inset-0 w-full h-full object-cover opacity-20 group-hover:opacity-40 transition-opacity duration-500 mix-blend-luminosity" data-alt="Vibrant terminal screen displaying dependency graphs and installation statistics in purple and cyan tones" src="https://lh3.googleusercontent.com/aida-public/AB6AXuDmXcNulT6TupNDQO0IioUlus43eExJyVPaScGV5GfZZKJtSFQpYxyfnUSZYt4cNDImTzZChVTSgYVcDuTMISfoZ0iEU1VlCnU6t-xMA9GLlChyAyz8W3bjecAWQDr64otUtGOzM2CUgwitgPaFO3q6tbpxVxvXG-qDJaqPWUwKgHC7NRaWpLmxR8a5Lq_HMOxnHozhbF3q3Dkz12m2z4MEOvnhbIKLRnW__TzBrgdWPhiAgbY6p8l46IsMgCUd_w_JL8g6skhYvk4y"/>
<div className="mt-auto relative z-10">
<h3 className="text-xl font-bold text-secondary mb-1">Package Ecosystem</h3>
<p className="text-on-surface-variant text-xs font-mono">Monitoring weekly downloads and vulnerability assessments for public modules.</p>
</div>
</div>
</div>
{/*  Main Technical Log Table  */}
<div className="xl:col-span-8 bg-surface-container-low/60 backdrop-blur-md p-0 rounded-xl border border-outline-variant/10 overflow-hidden flex flex-col">
<div className="p-6 border-b border-outline-variant/10 flex justify-between items-center bg-surface-container-highest/30">
<div className="flex items-center gap-3">
<div className="p-2 bg-primary/10 rounded">
<span className="material-symbols-outlined text-primary text-sm">database</span>
</div>
<h2 className="font-headline font-bold text-xl uppercase tracking-wider">Automated Log Sequence</h2>
</div>
<div className="flex gap-2">
<span className="px-2 py-1 bg-surface-container-highest text-[10px] font-mono text-on-surface-variant rounded">FILTER: ALL_TRANSACTIONS</span>
</div>
</div>
<div className="overflow-x-auto">
<table className="w-full text-left border-collapse font-mono text-xs">
<thead className="bg-surface-container-highest/50 text-outline uppercase tracking-tighter">
<tr>
<th className="px-6 py-4 font-medium">Timestamp</th>
<th className="px-6 py-4 font-medium">Package / Repo</th>
<th className="px-6 py-4 font-medium text-center">Status</th>
<th className="px-6 py-4 font-medium text-center">Coverage</th>
<th className="px-6 py-4 font-medium text-right">Method</th>
</tr>
</thead>
<tbody className="divide-y divide-outline-variant/10">
{/*  Trending Row  */}
<tr className="hover:bg-primary/5 transition-colors group">
<td className="px-6 py-4 text-outline whitespace-nowrap">2023-11-24 09:12:44</td>
<td className="px-6 py-4">
<div className="flex flex-col">
<span className="text-primary-fixed font-bold">cypress-intercept-search</span>
<span className="text-[10px] text-outline-variant">npm/v2.4.0-stable</span>
</div>
</td>
<td className="px-6 py-4 text-center">
<span className="inline-block px-2 py-0.5 rounded bg-primary-container/20 text-primary-fixed border border-primary/30 text-[10px] font-bold">DEPLOYED/TRENDING</span>
</td>
<td className="px-6 py-4 text-center">
<span className="text-on-surface">99.2%</span>
</td>
<td className="px-6 py-4 text-right">
<span className="text-primary-fixed">200 OK</span>
</td>
</tr>
{/*  Row 2  */}
<tr className="hover:bg-surface-container-highest transition-colors">
<td className="px-6 py-4 text-outline whitespace-nowrap">2023-11-24 08:45:12</td>
<td className="px-6 py-4">
<div className="flex flex-col">
<span className="text-on-surface">cypress-plugin-store</span>
<span className="text-[10px] text-outline-variant">github/master</span>
</div>
</td>
<td className="px-6 py-4 text-center">
<span className="inline-block px-2 py-0.5 rounded bg-surface-container-highest text-on-surface-variant text-[10px]">ACTIVE</span>
</td>
<td className="px-6 py-4 text-center">
<span className="text-on-surface">97.8%</span>
</td>
<td className="px-6 py-4 text-right">
<span className="text-on-surface-variant">200 OK</span>
</td>
</tr>
{/*  Row 3  */}
<tr className="hover:bg-surface-container-highest transition-colors">
<td className="px-6 py-4 text-outline whitespace-nowrap">2023-11-24 08:30:05</td>
<td className="px-6 py-4">
<div className="flex flex-col">
<span className="text-on-surface">test-data-factory</span>
<span className="text-[10px] text-outline-variant">github/prod</span>
</div>
</td>
<td className="px-6 py-4 text-center">
<span className="inline-block px-2 py-0.5 rounded bg-surface-container-highest text-on-surface-variant text-[10px]">ACTIVE</span>
</td>
<td className="px-6 py-4 text-center">
<span className="text-on-surface">96.5%</span>
</td>
<td className="px-6 py-4 text-right">
<span className="text-on-surface-variant">200 OK</span>
</td>
</tr>
{/*  Row 4  */}
<tr className="hover:bg-error/5 transition-colors">
<td className="px-6 py-4 text-outline whitespace-nowrap">2023-11-24 07:15:22</td>
<td className="px-6 py-4">
<div className="flex flex-col">
<span className="text-on-surface">ui-regression-suite</span>
<span className="text-[10px] text-outline-variant">github/experimental</span>
</div>
</td>
<td className="px-6 py-4 text-center">
<span className="inline-block px-2 py-0.5 rounded bg-error-container/20 text-error border border-error/30 text-[10px]">RETRIED</span>
</td>
<td className="px-6 py-4 text-center">
<span className="text-error-dim">84.0%</span>
</td>
<td className="px-6 py-4 text-right">
<span className="text-error">500 ERR</span>
</td>
</tr>
{/*  Row 5  */}
<tr className="hover:bg-surface-container-highest transition-colors">
<td className="px-6 py-4 text-outline whitespace-nowrap">2023-11-23 23:59:59</td>
<td className="px-6 py-4">
<div className="flex flex-col">
<span className="text-on-surface">performance-benchmark</span>
<span className="text-[10px] text-outline-variant">npm/v1.0.4</span>
</div>
</td>
<td className="px-6 py-4 text-center">
<span className="inline-block px-2 py-0.5 rounded bg-surface-container-highest text-on-surface-variant text-[10px]">ARCHIVED</span>
</td>
<td className="px-6 py-4 text-center">
<span className="text-on-surface">100%</span>
</td>
<td className="px-6 py-4 text-right">
<span className="text-on-surface-variant">200 OK</span>
</td>
</tr>
</tbody>
</table>
</div>
<div className="p-4 bg-surface-container-highest/20 border-t border-outline-variant/10 flex justify-between items-center text-[10px] font-mono text-outline">
<span>RECORDING_ACTIVE: [TRUE]</span>
<div className="flex gap-4">
<button className="hover:text-primary transition-colors">PREV_PAGE</button>
<button className="text-primary border-b border-primary">01</button>
<button className="hover:text-primary transition-colors">02</button>
<button className="hover:text-primary transition-colors">NEXT_PAGE</button>
</div>
</div>
</div>
</div>
{/*  System Diagnostics Section  */}
<section className="mt-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
<div className="bg-surface-container-low border border-outline-variant/10 p-6 rounded-xl flex flex-col gap-4 relative overflow-hidden group">
<div className="absolute top-0 right-0 w-24 h-24 bg-primary/5 rounded-full -mr-8 -mt-8 group-hover:scale-150 transition-transform duration-700"></div>
<span className="material-symbols-outlined text-primary text-3xl">speed</span>
<div>
<h4 className="text-on-surface-variant text-xs font-mono uppercase">Execution Speed</h4>
<p className="text-2xl font-bold font-headline mt-1 text-on-surface">42ms <span className="text-sm font-normal text-outline">avg</span></p>
</div>
</div>
<div className="bg-surface-container-low border border-outline-variant/10 p-6 rounded-xl flex flex-col gap-4 relative overflow-hidden group">
<div className="absolute top-0 right-0 w-24 h-24 bg-secondary/5 rounded-full -mr-8 -mt-8 group-hover:scale-150 transition-transform duration-700"></div>
<span className="material-symbols-outlined text-secondary text-3xl">cloud_sync</span>
<div>
<h4 className="text-on-surface-variant text-xs font-mono uppercase">Sync Latency</h4>
<p className="text-2xl font-bold font-headline mt-1 text-on-surface">0.02s <span className="text-sm font-normal text-outline">delta</span></p>
</div>
</div>
<div className="bg-surface-container-low border border-outline-variant/10 p-6 rounded-xl flex flex-col gap-4 relative overflow-hidden group">
<div className="absolute top-0 right-0 w-24 h-24 bg-primary-container/5 rounded-full -mr-8 -mt-8 group-hover:scale-150 transition-transform duration-700"></div>
<span className="material-symbols-outlined text-primary-fixed text-3xl">security</span>
<div>
<h4 className="text-on-surface-variant text-xs font-mono uppercase">Vuln. Scans</h4>
<p className="text-2xl font-bold font-headline mt-1 text-on-surface">0 <span className="text-sm font-normal text-outline">critical</span></p>
</div>
</div>
<div className="bg-surface-container-low border border-outline-variant/10 p-6 rounded-xl flex flex-col gap-4 relative overflow-hidden group">
<div className="absolute top-0 right-0 w-24 h-24 bg-error/5 rounded-full -mr-8 -mt-8 group-hover:scale-150 transition-transform duration-700"></div>
<span className="material-symbols-outlined text-error text-3xl">memory</span>
<div>
<h4 className="text-on-surface-variant text-xs font-mono uppercase">Heap Usage</h4>
<p className="text-2xl font-bold font-headline mt-1 text-on-surface">1.2GB <span className="text-sm font-normal text-outline">max</span></p>
</div>
</div>
</section>

    </>
  );
}
