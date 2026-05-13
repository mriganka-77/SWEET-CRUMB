import { Link, useRouterState } from "@tanstack/react-router";
import { ShoppingCart, Cake as CakeIcon, User } from "lucide-react";
import { useCart } from "@/lib/cart-store";

const links = [
  { to: "/", label: "Home" },
  { to: "/shop", label: "Shop" },
  { to: "/about", label: "About" },
  { to: "/cart", label: "Cart" },
];

export function SiteHeader() {
  const count = useCart((s) => s.count());
  const path = useRouterState({ select: (s) => s.location.pathname });

  return (
    <header className="sticky top-0 z-40 w-full border-b border-border/60 bg-background/80 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6">
        <Link to="/" className="flex items-center gap-2">
          <span className="grid h-9 w-9 place-items-center rounded-full bg-primary text-primary-foreground">
            <CakeIcon className="h-4 w-4" />
          </span>
          <span className="font-display text-xl font-semibold">Sweet Crumb</span>
        </Link>
        <nav className="hidden items-center gap-8 md:flex">
          {links.map((l) => {
            const active = path === l.to || (l.to !== "/" && path.startsWith(l.to));
            return (
              <Link
                key={l.to}
                to={l.to}
                className={`text-sm transition-colors hover:text-primary ${active ? "text-primary font-medium" : "text-muted-foreground"}`}
              >
                {l.label}
              </Link>
            );
          })}
        </nav>
        <div className="flex items-center gap-2">
          <Link
            to="/login"
            className="hidden items-center gap-1.5 rounded-full border border-border px-3 py-1.5 text-sm text-foreground transition-colors hover:bg-muted sm:inline-flex"
          >
            <User className="h-4 w-4" />
            Login
          </Link>
          <Link
            to="/cart"
            className="relative inline-flex items-center justify-center rounded-full bg-primary p-2.5 text-primary-foreground transition-opacity hover:opacity-90"
            aria-label="Cart"
          >
            <ShoppingCart className="h-4 w-4" />
            {count > 0 && (
              <span className="absolute -right-1 -top-1 grid h-5 min-w-5 place-items-center rounded-full bg-accent px-1 text-xs font-medium text-accent-foreground">
                {count}
              </span>
            )}
          </Link>
        </div>
      </div>
    </header>
  );
}

export function SiteFooter() {
  return (
    <footer className="mt-24 border-t border-border/60 bg-cream">
      <div className="mx-auto grid max-w-7xl gap-8 px-4 py-12 sm:px-6 md:grid-cols-3">
        <div>
          <div className="flex items-center gap-2">
            <span className="grid h-9 w-9 place-items-center rounded-full bg-primary text-primary-foreground">
              <CakeIcon className="h-4 w-4" />
            </span>
            <span className="font-display text-xl font-semibold">Sweet Crumb</span>
          </div>
          <p className="mt-3 max-w-xs text-sm text-muted-foreground">
            Handcrafted cakes baked fresh every morning, delivered to your door.
          </p>
        </div>
        <div>
          <h4 className="text-sm font-semibold uppercase tracking-wider text-cocoa">Explore</h4>
          <ul className="mt-3 space-y-2 text-sm text-muted-foreground">
            <li><Link to="/shop" className="hover:text-primary">Shop</Link></li>
            <li><Link to="/about" className="hover:text-primary">About</Link></li>
            <li><Link to="/cart" className="hover:text-primary">Cart</Link></li>
          </ul>
        </div>
        <div>
          <h4 className="text-sm font-semibold uppercase tracking-wider text-cocoa">Contact</h4>
          <p className="mt-3 text-sm text-muted-foreground">hello@sweetcrumb.shop<br />+91 90000 00000</p>
        </div>
      </div>
      <div className="border-t border-border/60 py-4 text-center text-xs text-muted-foreground">
        © {new Date().getFullYear()} Sweet Crumb. Baked with love.
      </div>
    </footer>
  );
}
