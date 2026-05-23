const LivePreview = () => {
  return (
    <section className="py-20 bg-slate-900">
      <div className="container mx-auto px-6">
        <div className="bg-gradient-to-br from-slate-800 to-slate-950 p-4 rounded-2xl border border-slate-700 shadow-2xl">
          <div className="flex items-center gap-2 mb-4 border-b border-slate-700 pb-4">
            <div className="w-3 h-3 rounded-full bg-red-500"></div>
            <div className="w-3 h-3 rounded-full bg-yellow-500"></div>
            <div className="w-3 h-3 rounded-full bg-green-500"></div>
            <span className="ml-4 text-xs text-slate-500 font-mono">gogoal-app.v1 / dashboard</span>
          </div>
          <div className="grid grid-cols-12 gap-4 h-64">
            <div className="col-span-4 bg-slate-900/50 rounded-xl p-4 animate-pulse">
              <div className="h-4 w-20 bg-slate-700 rounded mb-4"></div>
              <div className="space-y-2">
                <div className="h-8 bg-emerald-500/20 rounded w-full border border-emerald-500/30"></div>
                <div className="h-8 bg-slate-800 rounded w-full"></div>
              </div>
            </div>
            <div className="col-span-8 bg-slate-900/50 rounded-xl p-6">
               <h4 className="text-emerald-400 font-bold mb-2">Live Progress: 84%</h4>
               <div className="w-full bg-slate-800 h-4 rounded-full overflow-hidden">
                  <div className="bg-emerald-500 h-full w-[84%] transition-all duration-1000 shadow-[0_0_15px_rgba(16,185,129,0.5)]"></div>
               </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default LivePreview;
