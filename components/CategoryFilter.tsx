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
    <div className="flex flex-wrap gap-3">
      {categories.map((category) => (
        <button
          key={category.value}
          onClick={() => onChange(category.value)}
          className={`px-5 py-2.5 rounded-full text-sm font-medium transition-all ${
            selectedCategory === category.value
              ? "bg-accent text-white shadow-md shadow-accent/20"
              : "bg-surface border border-border text-foreground hover:border-accent/40 hover:bg-accent-light/50"
          }`}
        >
          {category.label}
        </button>
      ))}
    </div>
  );
}
