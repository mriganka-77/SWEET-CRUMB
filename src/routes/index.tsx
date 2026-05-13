import { createFileRoute, Link } from "@tanstack/react-router";
import { SiteHeader, SiteFooter } from "@/components/site-chrome";
import { CakeCard } from "@/components/cake-card";
import { cakes, categories } from "@/lib/cake-data";
import heroCake from "@/assets/hero-cake.jpg";
import { ArrowRight, Cake, Truck, Sparkles } from "lucide-react";

export const Route = createFileRoute("/")({ component: Index });

function Index() {
  const featured = cakes.slice(0, 4);
  return (
    <div className="min-h-screen bg-background">
      <SiteHeader />
      <main className="animate-in fade-in slide-in-from-bottom-4 duration-500">
        {/* Hero */}
        <section className="relative overflow-hidden">
          <div className="mx-auto grid max-w-7xl items-center gap-10 px-4 py-16 sm:px-6 md:grid-cols-2 md:py-24">
            <div className="space-y-6">
              <span className="inline-flex items-center gap-2 rounded-full bg-accent/40 px-3 py-1 text-xs font-medium text-cocoa">
                <Sparkles className="h-3 w-3" /> Baked fresh today
              </span>
              <h1 className="font-display text-5xl leading-[1.05] text-cocoa sm:text-6xl md:text-7xl">
                A little slice of <span className="text-primary italic">happiness</span>.
              </h1>
              <p className="max-w-md text-lg text-muted-foreground">
                Hand-decorated cakes for every craving and celebration — delivered warm to your door.
              </p>
              <div className="flex flex-wrap gap-3">
                <Link
                  to="/shop"
                  className="inline-flex items-center gap-2 rounded-full bg-primary px-6 py-3 text-sm font-medium text-primary-foreground transition-opacity hover:opacity-90"
                >
                  Order now <ArrowRight className="h-4 w-4" />
                </Link>
                <Link
                  to="/about"
                  className="inline-flex items-center rounded-full border border-border px-6 py-3 text-sm font-medium text-foreground hover:bg-muted"
                >
                  Our story
                </Link>
              </div>
            </div>
            <div className="relative">
              <div className="absolute -inset-6 rounded-[3rem] bg-rose/30 blur-2xl" />
              <img
                src={heroCake}
                alt="Layered berry cake on marble counter"
                width={1600}
                height={1100}
                className="relative aspect-[5/4] w-full rounded-[2rem] object-cover shadow-2xl shadow-primary/20"
              />
            </div>
          </div>
        </section>

        {/* Categories strip */}
        <section className="border-y border-border/60 bg-cream py-8">
          <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-center gap-3 px-4 sm:px-6">
            {categories.map((c) => (
              <Link
                key={c.id}
                to="/shop"
                search={{ category: c.id }}
                className="rounded-full border border-border bg-background px-5 py-2 text-sm transition-colors hover:border-primary hover:text-primary"
              >
                {c.label}
              </Link>
            ))}
          </div>
        </section>

        {/* Featured */}
        <section className="mx-auto max-w-7xl px-4 py-20 sm:px-6">
          <div className="mb-10 flex items-end justify-between gap-4">
            <div>
              <p className="text-xs uppercase tracking-widest text-primary">Bestsellers</p>
              <h2 className="mt-1 font-display text-4xl text-cocoa">Today's favourites</h2>
            </div>
            <Link to="/shop" className="hidden text-sm text-primary hover:underline sm:inline">
              View all →
            </Link>
          </div>
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {featured.map((c) => <CakeCard key={c.id} cake={c} />)}
          </div>
        </section>

        {/* Promises */}
        <section className="mx-auto grid max-w-7xl gap-6 px-4 pb-20 sm:px-6 md:grid-cols-3">
          {[
            { icon: Cake, title: "Freshly baked", text: "Every cake is made the morning of delivery." },
            { icon: Truck, title: "Same-day delivery", text: "Order before 2pm for delivery the same day." },
            { icon: Sparkles, title: "Custom designs", text: "Tell us your idea — we'll bring it to life." },
          ].map((f) => (
            <div key={f.title} className="rounded-2xl border border-border/70 bg-card p-6">
              <f.icon className="h-6 w-6 text-primary" />
              <h3 className="mt-4 text-lg">{f.title}</h3>
              <p className="mt-1 text-sm text-muted-foreground">{f.text}</p>
            </div>
          ))}
        </section>
      </main>
      <SiteFooter />
    </div>
  );
}
