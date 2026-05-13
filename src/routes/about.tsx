import { createFileRoute } from "@tanstack/react-router";
import { SiteHeader, SiteFooter } from "@/components/site-chrome";
import heroCake from "@/assets/hero-cake.jpg";

export const Route = createFileRoute("/about")({
  component: About,
  head: () => ({
    meta: [
      { title: "About — Sweet Crumb" },
      { name: "description", content: "Our story: a small bakery on a mission to spread joy." },
    ],
  }),
});

function About() {
  return (
    <div className="min-h-screen bg-background">
      <SiteHeader />
      <main className="mx-auto max-w-5xl px-4 py-16 sm:px-6 animate-in fade-in slide-in-from-bottom-4 duration-500">
        <p className="text-xs uppercase tracking-widest text-primary">Our story</p>
        <h1 className="mt-1 font-display text-5xl text-cocoa">Baked with patience and love</h1>
        <p className="mt-6 max-w-2xl text-lg text-muted-foreground">
          Sweet Crumb started in a tiny home kitchen with one oven, two hands, and a notebook full of family recipes.
          Today we serve thousands of cake-lovers across the city — and the recipes haven't changed a bit.
        </p>
        <img
          src={heroCake}
          alt="Berry cake"
          loading="lazy"
          className="mt-10 aspect-[16/9] w-full rounded-3xl object-cover"
        />
        <div className="mt-12 grid gap-10 md:grid-cols-2">
          <section>
            <h2 className="font-display text-3xl text-cocoa">What we believe</h2>
            <p className="mt-3 text-muted-foreground">
              Every cake should taste like it was made for you. We use real butter, fresh seasonal fruit, and
              single-origin chocolate — and we never cut corners on time or temperature.
            </p>
          </section>
          <section>
            <h2 className="font-display text-3xl text-cocoa">How we deliver</h2>
            <p className="mt-3 text-muted-foreground">
              Cakes are baked the morning of your order and packaged in insulated boxes so they arrive picture-perfect.
              Same-day delivery is available for orders placed before 2pm.
            </p>
          </section>
        </div>
      </main>
      <SiteFooter />
    </div>
  );
}
