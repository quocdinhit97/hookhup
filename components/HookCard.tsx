import { Hook } from "@/types/hook";
import Link from "next/link";

const categoryLabels: Record<string, string> = {
  "code-quality": "Code Quality",
  "testing": "Testing",
  "security": "Security",
  "observability": "Observability",
  "workflow": "Workflow",
  "ai-enhancement": "AI Enhancement",
  "utilities": "Utilities",
};

const categoryColors: Record<string, string> = {
  "code-quality": "bg-blue-50 dark:bg-blue-950/30 text-blue-700 dark:text-blue-400 border-blue-200 dark:border-blue-900",
  "testing": "bg-emerald-50 dark:bg-emerald-950/30 text-emerald-700 dark:text-emerald-400 border-emerald-200 dark:border-emerald-900",
  "security": "bg-rose-50 dark:bg-rose-950/30 text-rose-700 dark:text-rose-400 border-rose-200 dark:border-rose-900",
  "observability": "bg-purple-50 dark:bg-purple-950/30 text-purple-700 dark:text-purple-400 border-purple-200 dark:border-purple-900",
  "workflow": "bg-amber-50 dark:bg-amber-950/30 text-amber-700 dark:text-amber-400 border-amber-200 dark:border-amber-900",
  "ai-enhancement": "bg-pink-50 dark:bg-pink-950/30 text-pink-700 dark:text-pink-400 border-pink-200 dark:border-pink-900",
  "utilities": "bg-slate-50 dark:bg-slate-950/30 text-slate-700 dark:text-slate-400 border-slate-200 dark:border-slate-900",
};

export function HookCard({ hook }: { hook: Hook }) {
  return (
    <div className="group border border-border rounded-xl p-6 hover:border-accent/40 hover:shadow-lg hover:shadow-accent/5 transition-all duration-200 bg-surface">
      <div className="flex items-start justify-between gap-3 mb-4">
        <h3 className="font-semibold text-lg text-foreground line-clamp-1 group-hover:text-accent transition-colors">
          {hook.name}
        </h3>
        <span className="text-xs px-2.5 py-1 rounded-md bg-accent-light text-accent font-medium whitespace-nowrap">
          {hook.language}
        </span>
      </div>

      <span
        className={`inline-block text-xs px-3 py-1.5 rounded-lg font-medium mb-4 border ${
          categoryColors[hook.category]
        }`}
      >
        {categoryLabels[hook.category]}
      </span>

      <p className="text-sm text-muted line-clamp-2 mb-6 leading-relaxed">
        {hook.description}
      </p>

      <Link
        href={hook.repoUrl}
        target="_blank"
        rel="noopener noreferrer"
        className="inline-flex items-center gap-2 text-sm font-medium text-accent hover:text-accent-hover transition-colors"
      >
        View Repository
        <svg
          className="w-4 h-4 group-hover:translate-x-0.5 transition-transform"
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14"
          />
        </svg>
      </Link>
    </div>
  );
}
