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
  "code-quality": "bg-blue-500/10 text-blue-600 dark:text-blue-400",
  "testing": "bg-green-500/10 text-green-600 dark:text-green-400",
  "security": "bg-red-500/10 text-red-600 dark:text-red-400",
  "observability": "bg-purple-500/10 text-purple-600 dark:text-purple-400",
  "workflow": "bg-orange-500/10 text-orange-600 dark:text-orange-400",
  "ai-enhancement": "bg-pink-500/10 text-pink-600 dark:text-pink-400",
  "utilities": "bg-gray-500/10 text-gray-600 dark:text-gray-400",
};

export function HookCard({ hook }: { hook: Hook }) {
  return (
    <div className="border border-gray-200 dark:border-gray-800 rounded-lg p-6 hover:border-gray-300 dark:hover:border-gray-700 transition-colors bg-white dark:bg-gray-950">
      <div className="flex items-start justify-between gap-3 mb-3">
        <h3 className="font-semibold text-lg text-gray-900 dark:text-gray-100 line-clamp-1">
          {hook.name}
        </h3>
        <span className="text-xs px-2 py-1 rounded-full bg-gray-100 dark:bg-gray-800 text-gray-600 dark:text-gray-400 whitespace-nowrap">
          {hook.language}
        </span>
      </div>

      <span
        className={`inline-block text-xs px-2.5 py-1 rounded-full font-medium mb-3 ${
          categoryColors[hook.category]
        }`}
      >
        {categoryLabels[hook.category]}
      </span>

      <p className="text-sm text-gray-600 dark:text-gray-400 line-clamp-2 mb-4">
        {hook.description}
      </p>

      <Link
        href={hook.repoUrl}
        target="_blank"
        rel="noopener noreferrer"
        className="inline-flex items-center gap-2 text-sm font-medium text-gray-900 dark:text-gray-100 hover:text-gray-600 dark:hover:text-gray-400 transition-colors"
      >
        View Repository
        <svg
          className="w-4 h-4"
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
