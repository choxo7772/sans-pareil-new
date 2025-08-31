export function Logo() {
  return (
    <div className="flex items-center space-x-4">
      <div className="relative group">
        <div className="w-14 h-14 bg-gradient-to-br from-indigo-600 via-purple-700 to-violet-800 rounded-2xl flex items-center justify-center shadow-2xl border border-white/10 backdrop-blur-sm transition-all duration-300 group-hover:shadow-purple-500/25 group-hover:scale-105">
          <div className="relative">
            <span className="text-white font-black text-xl tracking-tighter drop-shadow-sm">SP</span>
            <div className="absolute inset-0 bg-gradient-to-br from-white/20 to-transparent rounded-lg"></div>
          </div>
        </div>
        <div className="absolute -top-1.5 -right-1.5 w-5 h-5 bg-gradient-to-br from-cyan-400 via-teal-500 to-emerald-500 rounded-full shadow-xl border-2 border-white group-hover:shadow-cyan-400/50 transition-all duration-300"></div>
        <div className="absolute top-2 left-2 w-1 h-4 bg-gradient-to-b from-white/30 to-transparent rounded-full"></div>
        <div className="absolute bottom-2 right-2 w-4 h-1 bg-gradient-to-r from-white/30 to-transparent rounded-full"></div>
      </div>
      <div className="flex flex-col">
        <span className="text-2xl font-black text-transparent bg-gradient-to-r from-slate-900 via-slate-800 to-slate-900 bg-clip-text tracking-tight leading-none">
          Sans Pareil
        </span>
        <span className="text-sm font-bold text-slate-500 tracking-[0.25em] uppercase mt-0.5 opacity-90">Software</span>
      </div>
    </div>
  )
}
