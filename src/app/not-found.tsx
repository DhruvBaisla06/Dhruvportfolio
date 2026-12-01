import Link from "next/link";
import { ArrowLeft, Compass } from "lucide-react";

export default function NotFound() {
  return (
    <section className="min-h-[80vh] flex items-center justify-center px-4 py-24 universe-grid">
      <div className="glass-card rounded-3xl p-8 sm:p-12 max-w-lg w-full text-center border border-blue-500/30">
        <div className="w-16 h-16 mx-auto mb-6 rounded-2xl bg-gradient-to-br from-blue-500/20 to-violet-500/20 flex items-center justify-center text-cyan-400">
          <Compass className="w-8 h-8" />
        </div>
        <p className="text-xs font-mono uppercase tracking-widest text-blue-600 dark:text-cyan-300">
          Error 404
        </p>
        <h1 className="mt-2 text-3xl sm:text-4xl font-bold text-slate-900 dark:text-white">
          Coordinates Not Found
        </h1>
        <p className="mt-3 text-slate-600 dark:text-slate-300">
          The page you&apos;re looking for doesn&apos;t exist in this digital universe. Let&apos;s
          navigate back home.
        </p>
        <Link
          href="/"
          className="mt-7 inline-flex items-center gap-2 px-6 py-3 rounded-xl font-semibold text-white bg-gradient-to-r from-blue-600 to-violet-600 hover:opacity-95 transition-opacity"
        >
          <ArrowLeft className="w-4 h-4" />
          Return Home
        </Link>
      </div>
    </section>
  );
}
