import { BrowserRouter as Router, Routes, Route, Link, useLocation } from "react-router-dom";
import { AnimatePresence } from "framer-motion";
import Dashboard from "./Dashboard";
import TestLogs from "./TestLogs";
import StationMap from "./StationMap";
import SystemBio from "./SystemBio";

function Layout() {
  const location = useLocation();

  const getTopLinkClasses = (path: string) => {
    return location.pathname === path 
      ? "text-cyan-400 border-b-2 border-cyan-400 pb-1"
      : "text-slate-400 hover:text-cyan-200 transition-colors";
  };

  const getSideLinkClasses = (path: string) => {
    return location.pathname === path
      ? "bg-cyan-500/10 text-cyan-400 border-r-4 border-cyan-400 flex items-center gap-4 py-3 px-4 transition-transform duration-200 active:scale-95 font-['JetBrains_Mono'] text-xs uppercase tracking-widest"
      : "text-slate-500 hover:text-cyan-300 hover:bg-slate-900/50 flex items-center gap-4 py-3 px-4 transition-transform duration-200 active:scale-95 font-['JetBrains_Mono'] text-xs uppercase tracking-widest";
  };

  return (
    <div className="bg-background selection:bg-primary-container selection:text-on-primary-container">
      <header className="fixed top-0 w-full z-50 bg-slate-950/60 backdrop-blur-xl border-b border-cyan-500/10 shadow-[0_4px_30px_rgba(0,0,0,0.1)] transition-all duration-300 ease-in-out">
        <nav className="flex justify-between items-center px-8 h-16 w-full">
          <div className="flex items-center gap-8">
            <span className="text-2xl font-bold tracking-tighter text-cyan-400 drop-shadow-[0_0_10px_rgba(0,240,255,0.5)] font-headline">ORCHESTRATOR</span>
            <div className="hidden md:flex gap-6 font-headline tracking-tight">
              <Link className={getTopLinkClasses("/")} to="/">Dashboard</Link>
              <Link className={getTopLinkClasses("/logs")} to="/logs">Test Logs</Link>
              <Link className={getTopLinkClasses("/bio")} to="/bio">Bio</Link>
              <Link className={getTopLinkClasses("/map")} to="/map">Map</Link>
            </div>
          </div>
          <div className="flex items-center gap-6">
            <div className="hidden md:flex items-center gap-2 px-3 py-1 bg-cyan-500/5 rounded-lg border border-cyan-500/10">
              <span className="material-symbols-outlined text-cyan-400 text-sm">search</span>
              <input className="bg-transparent border-none focus:outline-none focus:ring-0 text-xs font-['JetBrains_Mono'] text-cyan-400 placeholder:text-cyan-900 w-48" placeholder="QUERY_SYSTEM..." type="text"/>
            </div>
            <div className="flex items-center gap-4">
              <span className="material-symbols-outlined text-slate-400 hover:text-cyan-400 cursor-pointer">account_tree</span>
              <span className="material-symbols-outlined text-slate-400 hover:text-cyan-400 cursor-pointer">settings</span>
              <img alt="Lasitha Wijenayake Profile" className="w-8 h-8 rounded-full ring-2 ring-cyan-500/30 object-cover" src="/profile-pic.png"/>
            </div>
          </div>
        </nav>
      </header>

      <aside className="fixed left-0 top-16 h-[calc(100vh-4rem)] w-64 bg-slate-950/40 backdrop-blur-lg border-r border-cyan-500/10 flex flex-col py-6 px-4 gap-8 z-40 hidden md:flex">
        <div className="flex flex-col gap-2">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-cyan-500/10 rounded flex items-center justify-center border border-cyan-500/20">
              <span className="material-symbols-outlined text-cyan-400" style={{ fontVariationSettings: "'FILL' 1" }}>terminal</span>
            </div>
            <div className="flex flex-col">
              <span className="text-cyan-400 font-bold font-['JetBrains_Mono'] text-xs tracking-widest uppercase">MISSION CONTROL</span>
              <span className="text-[10px] text-slate-500 font-['JetBrains_Mono']">Active Session: 0x8F92</span>
            </div>
          </div>
        </div>
        <nav className="flex flex-col gap-1">
          <Link className={getSideLinkClasses("/")} to="/">
            <span className="material-symbols-outlined">terminal</span>
            <span>Terminal</span>
          </Link>
          <Link className={getSideLinkClasses("/logs")} to="/logs">
            <span className="material-symbols-outlined">insights</span>
            <span>Pulse</span>
          </Link>
          <Link className={getSideLinkClasses("/bio")} to="/bio">
            <span className="material-symbols-outlined">biotech</span>
            <span>Diagnostic</span>
          </Link>
          <Link className={getSideLinkClasses("/map")} to="/map">
            <span className="material-symbols-outlined">hub</span>
            <span>Nodes</span>
          </Link>
        </nav>
        <div className="mt-auto flex flex-col gap-1 border-t border-cyan-500/10 pt-4">
          <a className="text-slate-500 hover:text-cyan-300 hover:bg-slate-900/50 flex items-center gap-4 py-2 px-4 font-['JetBrains_Mono'] text-[10px] uppercase tracking-widest" href="#">
            <span className="material-symbols-outlined text-sm">sensors</span>
            <span>System Status</span>
          </a>
          <a className="text-slate-500 hover:text-error-dim hover:bg-slate-900/50 flex items-center gap-4 py-2 px-4 font-['JetBrains_Mono'] text-[10px] uppercase tracking-widest" href="#">
            <span className="material-symbols-outlined text-sm">power_settings_new</span>
            <span>Logout</span>
          </a>
        </div>
      </aside>

      <main className="md:ml-64 pt-24 px-4 md:px-8 pb-12 min-h-screen">
         <AnimatePresence mode="wait">
           <Routes location={location} key={location.pathname}>
              <Route path="/" element={<Dashboard />} />
              <Route path="/logs" element={<TestLogs />} />
              <Route path="/map" element={<StationMap />} />
              <Route path="/bio" element={<SystemBio />} />
           </Routes>
         </AnimatePresence>
      </main>

      <footer className="md:ml-64 bg-surface-container-lowest border-t border-cyan-500/10 p-8">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-12">
          <div className="md:col-span-2">
            <div className="flex items-center gap-2 mb-6">
              <span className="text-xl font-bold tracking-tighter text-cyan-400 drop-shadow-[0_0_8px_rgba(0,240,255,0.3)]">ORCHESTRATOR</span>
              <span className="text-[10px] font-['JetBrains_Mono'] text-slate-500 px-2 py-0.5 border border-slate-800 rounded">v4.4.2-stable</span>
            </div>
            <p className="text-slate-400 text-sm font-light leading-relaxed max-w-sm">
              Design & development of autonomous testing ecosystems. Engineering high-integrity software delivery pipelines for the modern enterprise.
            </p>
          </div>
          <div>
            <h5 className="text-xs font-bold text-cyan-400 tracking-[0.2em] uppercase mb-6 font-['JetBrains_Mono']">Network</h5>
            <ul className="space-y-4">
              <li><a className="text-slate-500 hover:text-cyan-400 text-sm transition-colors font-['JetBrains_Mono'] uppercase tracking-wider text-[11px]" href="https://www.linkedin.com/in/lasitha-wijenayake/" target="_blank" rel="noreferrer">LinkedIn_Connection</a></li>
              <li><a className="text-slate-500 hover:text-cyan-400 text-sm transition-colors font-['JetBrains_Mono'] uppercase tracking-wider text-[11px]" href="https://lasithdilshan20.medium.com/" target="_blank" rel="noreferrer">Medium_Publications</a></li>
              <li><a className="text-slate-500 hover:text-cyan-400 text-sm transition-colors font-['JetBrains_Mono'] uppercase tracking-wider text-[11px]" href="https://github.com/lasithdilshan20" target="_blank" rel="noreferrer">GitHub_Core</a></li>
            </ul>
          </div>
          <div>
            <h5 className="text-xs font-bold text-cyan-400 tracking-[0.2em] uppercase mb-6 font-['JetBrains_Mono']">System_Status</h5>
            <div className="space-y-3">
              <div className="flex items-center gap-3">
                <div className="w-1.5 h-1.5 rounded-full bg-cyan-400 animate-pulse"></div>
                <span className="text-[10px] font-['JetBrains_Mono'] text-slate-400 uppercase">Core_Modules: Nominal</span>
              </div>
              <div className="flex items-center gap-3">
                <div className="w-1.5 h-1.5 rounded-full bg-cyan-400 animate-pulse"></div>
                <span className="text-[10px] font-['JetBrains_Mono'] text-slate-400 uppercase">API_Gateway: Online</span>
              </div>
              <div className="flex items-center gap-3">
                <div className="w-1.5 h-1.5 rounded-full bg-cyan-400 animate-pulse"></div>
                <span className="text-[10px] font-['JetBrains_Mono'] text-slate-400 uppercase">Secure_Link: Verified</span>
              </div>
            </div>
          </div>
        </div>
        <div className="mt-16 pt-8 border-t border-slate-900 flex flex-col md:flex-row justify-between items-center gap-4">
          <span className="text-[10px] font-['JetBrains_Mono'] text-slate-600 uppercase tracking-widest">© 2026 Lasitha Wijenayake // SDET Architecture</span>
          <div className="flex gap-8">
            <a className="text-[10px] font-['JetBrains_Mono'] text-slate-600 hover:text-cyan-400 transition-colors uppercase tracking-widest" href="#">Privacy_Protocol</a>
            <a className="text-[10px] font-['JetBrains_Mono'] text-slate-600 hover:text-cyan-400 transition-colors uppercase tracking-widest" href="#">System_Log</a>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default function App() {
  return (
    <Router>
      <Layout />
    </Router>
  );
}
