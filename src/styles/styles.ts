// src/styles/styles.ts
// Centralized Tailwind classes for a premium look

export const STYLES = {
  // Layouts
  glass: "backdrop-blur-md bg-white/10 border border-white/20 shadow-xl",
  card: "rounded-3xl backdrop-blur-xl bg-black/40 border border-white/10 shadow-2xl transition-all duration-500 hover:border-white/20 overflow-hidden",
  mainGradient: "bg-gradient-to-br from-indigo-950 via-slate-950 to-black min-h-screen text-slate-200",
  
  // Typography
  h1: "text-4xl font-extrabold tracking-tight lg:text-5xl text-transparent bg-clip-text bg-gradient-to-r from-white to-indigo-400",
  h2: "text-3xl font-semibold tracking-tight text-white",
  h3: "text-2xl font-semibold tracking-tight text-white",
  muted: "text-slate-400 text-sm",
  
  // Interaction
  buttonPrimary: "bg-indigo-600 hover:bg-indigo-500 text-white font-medium px-6 py-2.5 rounded-xl transition-all active:scale-95 shadow-lg shadow-indigo-500/20",
  buttonSecondary: "bg-white/5 hover:bg-white/10 text-white border border-white/10 font-medium px-6 py-2.5 rounded-xl transition-all active:scale-95",
  
  // Inputs
  input: "bg-white/5 border-white/10 text-white focus:ring-indigo-500 focus:border-indigo-500 rounded-xl px-4 py-2 transition-all hover:bg-white/10",
  
  // Glass Navigation
  nav: "sticky top-4 mx-4 z-50 rounded-2xl bg-black/60 backdrop-blur-xl border border-white/10 px-6 py-3 flex items-center justify-between shadow-2xl",
  
  // Grid
  grid: "grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6",
};

export const ANIMATIONS = {
  fadeIn: { initial: { opacity: 0 }, animate: { opacity: 1 }, transition: { duration: 0.5 } },
  slideUp: { initial: { opacity: 0, y: 20 }, animate: { opacity: 1, y: 0 }, transition: { duration: 0.5 } },
};
