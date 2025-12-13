"use client";

import { useState, useMemo } from "react";
import { HookCard } from "@/components/HookCard";
import { SearchInput } from "@/components/SearchInput";
import { CategoryFilter } from "@/components/CategoryFilter";
import { Logo } from "@/components/Logo";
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
    <div className="min-h-screen bg-background">
      {/* Hero Section */}
      <header className="border-b border-border bg-surface">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 text-center">
          <div className="mb-8 flex justify-center">
            <Logo />
          </div>
          <div className="mb-6">
            <div className="inline-block px-4 py-1.5 bg-accent-light rounded-full mb-6">
              <span className="text-sm font-medium text-accent">Claude Code Ecosystem</span>
            </div>
          </div>
          <h1 className="text-6xl font-bold text-foreground mb-6 tracking-tight">
            Discover Claude Hooks
          </h1>
          <p className="text-xl text-muted max-w-2xl mx-auto leading-relaxed">
            Browse and explore open source hooks to customize and enhance your Claude Code workflow
          </p>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        {/* Filters Section */}
        <div className="space-y-6 mb-12">
          <SearchInput value={searchQuery} onChange={setSearchQuery} />
          <CategoryFilter
            selectedCategory={selectedCategory}
            onChange={setSelectedCategory}
          />
        </div>

        {/* Results Count */}
        <div className="mb-8">
          <p className="text-sm font-medium text-muted">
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
          <div className="text-center py-20">
            <p className="text-muted text-lg">
              No hooks found matching your criteria
            </p>
          </div>
        )}
      </main>
    </div>
  );
}
