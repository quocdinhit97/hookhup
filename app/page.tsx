"use client";

import { useState, useMemo } from "react";
import { HookCard } from "@/components/HookCard";
import { SearchInput } from "@/components/SearchInput";
import { CategoryFilter } from "@/components/CategoryFilter";
import { Category, Hook } from "@/types/hook";
import hooksData from "@/data/hooks.json";

export default function Home() {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState<Category | "all">(
    "all"
  );

  const filteredHooks = useMemo(() => {
    let filtered = hooksData.hooks as Hook[];

    // Filter by category
    if (selectedCategory !== "all") {
      filtered = filtered.filter((hook) => hook.category === selectedCategory);
    }

    // Filter by search query
    if (searchQuery) {
      const query = searchQuery.toLowerCase();
      filtered = filtered.filter(
        (hook) =>
          hook.name.toLowerCase().includes(query) ||
          hook.description.toLowerCase().includes(query)
      );
    }

    return filtered;
  }, [searchQuery, selectedCategory]);

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-black">
      {/* Hero Section */}
      <header className="border-b border-gray-200 dark:border-gray-800 bg-white dark:bg-gray-950">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 text-center">
          <h1 className="text-5xl font-bold text-gray-900 dark:text-gray-100 mb-4">
            Discover Claude Hooks
          </h1>
          <p className="text-xl text-gray-600 dark:text-gray-400 max-w-2xl mx-auto">
            Browse open source hooks to customize your Claude Code workflow
          </p>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Filters Section */}
        <div className="space-y-6 mb-12">
          <SearchInput value={searchQuery} onChange={setSearchQuery} />
          <CategoryFilter
            selectedCategory={selectedCategory}
            onChange={setSelectedCategory}
          />
        </div>

        {/* Results Count */}
        <div className="mb-6">
          <p className="text-sm text-gray-600 dark:text-gray-400">
            {filteredHooks.length}{" "}
            {filteredHooks.length === 1 ? "hook" : "hooks"} found
          </p>
        </div>

        {/* Hooks Grid */}
        {filteredHooks.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredHooks.map((hook) => (
              <HookCard key={hook.id} hook={hook} />
            ))}
          </div>
        ) : (
          <div className="text-center py-12">
            <p className="text-gray-500 dark:text-gray-500">
              No hooks found matching your criteria
            </p>
          </div>
        )}
      </main>
    </div>
  );
}
