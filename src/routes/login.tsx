import { createFileRoute, Link, useRouter } from "@tanstack/react-router";
import { SiteHeader, SiteFooter } from "@/components/site-chrome";
import { useState } from "react";

export const Route = createFileRoute("/login")({
  component: Login,
  head: () => ({ meta: [{ title: "Log in — Sweet Crumb" }] }),
});

function Login() {
  const router = useRouter();
  const [isAdmin, setIsAdmin] = useState(false);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (isAdmin && email === "admin@sweetcrumb.shop" && password === "admin") {
      router.navigate({ to: "/admin" });
    } else if (!isAdmin) {
      // Normal user login logic mock
      router.navigate({ to: "/" });
    } else {
      alert("Invalid admin credentials (hint: admin@sweetcrumb.shop / admin)");
    }
  };

  return (
    <div className="min-h-screen bg-background">
      <SiteHeader />
      <main className="mx-auto max-w-md px-4 py-16 sm:px-6 animate-in fade-in slide-in-from-bottom-4 duration-500">
        <div className="flex items-center justify-between">
          <h1 className="font-display text-4xl text-cocoa">
            {isAdmin ? "Admin Login" : "Welcome back"}
          </h1>
          <button 
            onClick={() => setIsAdmin(!isAdmin)}
            className="text-xs font-medium text-primary hover:underline"
          >
            {isAdmin ? "Customer Login" : "Admin Login"}
          </button>
        </div>
        <p className="mt-2 text-sm text-muted-foreground">
          {isAdmin ? "Sign in to manage orders and inventory." : "Sign in to track orders and save favourites."}
        </p>
        <form className="mt-8 space-y-4 rounded-2xl border border-border/70 bg-card p-6" onSubmit={handleSubmit}>
          <label className="block">
            <span className="text-sm text-muted-foreground">Email</span>
            <input 
              type="email" 
              required 
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="mt-1 w-full rounded-xl border border-border bg-background px-4 py-2.5 text-sm outline-none focus:border-primary" 
            />
          </label>
          <label className="block">
            <span className="text-sm text-muted-foreground">Password</span>
            <input 
              type="password" 
              required 
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="mt-1 w-full rounded-xl border border-border bg-background px-4 py-2.5 text-sm outline-none focus:border-primary" 
            />
          </label>
          <button className="mt-2 w-full rounded-full bg-primary py-3 text-sm font-medium text-primary-foreground transition-all active:scale-95 hover:opacity-90">
            Log in
          </button>
          {!isAdmin && (
            <p className="text-center text-sm text-muted-foreground">
              New here? <Link to="/signup" className="text-primary hover:underline">Create an account</Link>
            </p>
          )}
        </form>
      </main>
      <SiteFooter />
    </div>
  );
}
