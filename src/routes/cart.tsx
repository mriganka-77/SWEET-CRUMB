import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { SiteHeader, SiteFooter } from "@/components/site-chrome";
import { useCart } from "@/lib/cart-store";
import { Minus, Plus, Trash2, ShoppingBag } from "lucide-react";

export const Route = createFileRoute("/cart")({
  component: CartPage,
  head: () => ({ meta: [{ title: "Your Cart — Sweet Crumb" }] }),
});

function CartPage() {
  const { items, setQty, remove, total, clear } = useCart();
  const navigate = useNavigate();
  const subtotal = total();
  const delivery = subtotal > 0 ? 49 : 0;

  return (
    <div className="min-h-screen bg-background">
      <SiteHeader />
      <main className="mx-auto max-w-5xl px-4 py-12 sm:px-6 animate-in fade-in slide-in-from-bottom-4 duration-500">
        <h1 className="font-display text-4xl text-cocoa">Your cart</h1>

        {items.length === 0 ? (
          <div className="mt-16 rounded-3xl border border-dashed border-border bg-card p-12 text-center">
            <ShoppingBag className="mx-auto h-10 w-10 text-muted-foreground" />
            <p className="mt-4 text-muted-foreground">Your cart is empty.</p>
            <Link to="/shop" className="mt-6 inline-flex rounded-full bg-primary px-5 py-2.5 text-sm font-medium text-primary-foreground">
              Browse cakes
            </Link>
          </div>
        ) : (
          <div className="mt-8 grid gap-8 lg:grid-cols-[1fr,360px]">
            <ul className="space-y-3">
              {items.map((i) => (
                <li key={i.id} className="flex gap-4 rounded-2xl border border-border/70 bg-card p-4">
                  <img src={i.image} alt={i.name} loading="lazy" className="h-24 w-24 rounded-xl object-cover" />
                  <div className="flex flex-1 flex-col">
                    <div className="flex items-start justify-between gap-2">
                      <div>
                        <h3 className="font-display text-lg">{i.name}</h3>
                        <p className="text-sm text-muted-foreground">₹{i.price} each</p>
                      </div>
                      <button onClick={() => remove(i.id)} className="text-muted-foreground hover:text-destructive">
                        <Trash2 className="h-4 w-4" />
                      </button>
                    </div>
                    <div className="mt-auto flex items-center justify-between pt-2">
                      <div className="flex items-center gap-2 rounded-full border border-border">
                        <button onClick={() => setQty(i.id, i.quantity - 1)} className="grid h-8 w-8 place-items-center hover:text-primary">
                          <Minus className="h-3 w-3" />
                        </button>
                        <span className="w-6 text-center text-sm">{i.quantity}</span>
                        <button onClick={() => setQty(i.id, i.quantity + 1)} className="grid h-8 w-8 place-items-center hover:text-primary">
                          <Plus className="h-3 w-3" />
                        </button>
                      </div>
                      <span className="font-semibold text-cocoa">₹{i.price * i.quantity}</span>
                    </div>
                  </div>
                </li>
              ))}
            </ul>

            <aside className="h-fit space-y-4 rounded-2xl border border-border/70 bg-cream p-6">
              <h2 className="font-display text-2xl text-cocoa">Order summary</h2>
              <div className="space-y-2 text-sm">
                <div className="flex justify-between"><span className="text-muted-foreground">Subtotal</span><span>₹{subtotal}</span></div>
                <div className="flex justify-between"><span className="text-muted-foreground">Delivery</span><span>₹{delivery}</span></div>
                <div className="my-3 h-px bg-border" />
                <div className="flex justify-between text-base font-semibold text-cocoa"><span>Total</span><span>₹{subtotal + delivery}</span></div>
              </div>
              <button
                onClick={() => navigate({ to: "/checkout" })}
                className="w-full rounded-full bg-primary py-3 text-sm font-medium text-primary-foreground transition-opacity hover:opacity-90"
              >
                Proceed to checkout
              </button>
              <button onClick={clear} className="w-full text-xs text-muted-foreground hover:text-destructive">
                Clear cart
              </button>
            </aside>
          </div>
        )}
      </main>
      <SiteFooter />
    </div>
  );
}
