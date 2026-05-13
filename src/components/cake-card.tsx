import { Link } from "@tanstack/react-router";
import type { Cake } from "@/lib/cake-data";
import { useCart } from "@/lib/cart-store";
import { Plus } from "lucide-react";

export function CakeCard({ cake }: { cake: Cake }) {
  const add = useCart((s) => s.add);
  return (
    <article className="group flex flex-col overflow-hidden rounded-2xl border border-border/70 bg-card transition-all hover:-translate-y-1 hover:shadow-lg hover:shadow-primary/10">
      <Link to="/shop" className="block aspect-square overflow-hidden bg-muted">
        <img
          src={cake.image}
          alt={cake.name}
          loading="lazy"
          className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
        />
      </Link>
      <div className="flex flex-1 flex-col gap-2 p-4">
        <h3 className="font-display text-lg leading-tight">{cake.name}</h3>
        <p className="line-clamp-2 text-sm text-muted-foreground">{cake.description}</p>
        <div className="mt-auto flex items-center justify-between pt-3">
          <span className="text-lg font-semibold text-cocoa">₹{cake.price}</span>
          <button
            onClick={() => add(cake)}
            className="inline-flex items-center gap-1 rounded-full bg-primary px-3 py-1.5 text-xs font-medium text-primary-foreground transition-all active:scale-95 hover:opacity-90"
          >
            <Plus className="h-3.5 w-3.5" /> Add
          </button>
        </div>
      </div>
    </article>
  );
}
