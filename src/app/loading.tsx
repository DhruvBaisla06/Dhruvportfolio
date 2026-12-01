export default function Loading() {
  return (
    <div className="min-h-[80vh] flex flex-col items-center justify-center gap-4">
      <div className="w-12 h-12 rounded-2xl border-2 border-blue-500/30 border-t-cyan-400 animate-spin" />
      <p className="text-xs font-mono uppercase tracking-widest text-slate-500 dark:text-cyan-300">
        Initializing Universe...
      </p>
    </div>
  );
}
