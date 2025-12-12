"use client";

import { Category } from "@/types/hook";

const categories: { value: Category | "all"; label: string }[] = [
  { value: "all", label: "All" },
  { value: "code-quality", label: "Code Quality" },
  { value: "testing", label: "Testing" },
  { value: "security", label: "Security" },
  { value: "observability", label: "Observability" },
  { value: "workflow", label: "Workflow" },
  { value: "ai-enhancement", label: "AI Enhancement" },
  { value: "utilities", label: "Utilities" },
];

interface CategoryFilterProps {
  selectedCategory: Category | "all";
  onChange: (category: Category | "all") => void;
}

export function CategoryFilter({
  selectedCategory,
  onChange,
}: CategoryFilterProps) {
  return (
    <div className="flex flex-wrap gap-2">
      {categories.map((category) => (
        <button
          key={category.value}
          onClick={() => onChange(category.value)}
          className={`px-4 py-2 rounded-full text-sm font-medium transition-all ${
            selectedCategory === category.value
              ? "bg-gray-900 dark:bg-gray-100 text-white dark:text-gray-900"
              : "bg-gray-100 dark:bg-gray-800 text-gray-700 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-700"
          }`}
        >
          {category.label}
        </button>
      ))}
    </div>
  );
}
