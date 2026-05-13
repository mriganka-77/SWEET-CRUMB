import { createFileRoute, useSearch } from "@tanstack/react-router";
import { useState } from "react";
import { SiteHeader, SiteFooter } from "@/components/site-chrome";
import { CakeCard } from "@/components/cake-card";
import { cakes, categories, type Category } from "@/lib/cake-data";

type Search = { category?: Category };

export const Route = createFileRoute("/shop")({
  validateSearch: (s: Record<string, unknown>): Search => ({
    category: (s.category as Category) ?? "all",
  }),
  component: Shop,
  head: () => ({
    meta: [
      { title: "Shop Cakes — Sweet Crumb" },
      { name: "description", content: "Browse fruit, chocolate, cup and birthday cakes." },
    ],
  }),
});

function Shop() {
  const search = useSearch({ from: "/shop" });
  const [active, setActive] = useState<Category>(search.category ?? "all");
  const filtered = active === "all" ? cakes : cakes.filter((c) => c.category === active);

  return (
    <div className="min-h-screen bg-background">
      <SiteHeader />
      <main className="mx-auto max-w-7xl px-4 py-16 sm:px-6 animate-in fade-in slide-in-from-bottom-4 duration-500">
        <header className="mb-10">
          <p className="text-xs uppercase tracking-widest text-primary">The shop</p>
          <h1 className="mt-1 font-display text-5xl text-cocoa">Browse our cakes</h1>
        </header>

        <div className="mb-10 flex flex-wrap gap-2">
          {categories.map((c) => (
            <button
              key={c.id}
              onClick={() => setActive(c.id)}
              className={`rounded-full border px-4 py-2 text-sm transition-colors ${
                active === c.id
                  ? "border-primary bg-primary text-primary-foreground"
                  : "border-border bg-background text-foreground hover:border-primary hover:text-primary"
              }`}
            >
              {c.label}
            </button>
          ))}
        </div>

        {filtered.length === 0 ? (
          <p className="py-20 text-center text-muted-foreground">No cakes in this category yet.</p>
        ) : (
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {filtered.map((c) => <CakeCard key={c.id} cake={c} />)}
          </div>
        )}
      </main>
      <SiteFooter />
    </div>
  );
}
