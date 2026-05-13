import { createFileRoute, Link } from "@tanstack/react-router";
import { SiteHeader, SiteFooter } from "@/components/site-chrome";

export const Route = createFileRoute("/signup")({
  component: Signup,
  head: () => ({ meta: [{ title: "Sign up — Sweet Crumb" }] }),
});

function Signup() {
  return (
    <div className="min-h-screen bg-background">
      <SiteHeader />
      <main className="mx-auto max-w-md px-4 py-16 sm:px-6 animate-in fade-in slide-in-from-bottom-4 duration-500">
        <h1 className="font-display text-4xl text-cocoa">Create your account</h1>
        <p className="mt-2 text-sm text-muted-foreground">It only takes a minute.</p>
        <form className="mt-8 space-y-4 rounded-2xl border border-border/70 bg-card p-6" onSubmit={(e) => e.preventDefault()}>
          {[
            { label: "Full name", type: "text" },
            { label: "Email", type: "email" },
            { label: "Mobile", type: "tel" },
            { label: "Password", type: "password" },
          ].map((f) => (
            <label key={f.label} className="block">
              <span className="text-sm text-muted-foreground">{f.label}</span>
              <input type={f.type} required className="mt-1 w-full rounded-xl border border-border bg-background px-4 py-2.5 text-sm outline-none focus:border-primary" />
            </label>
          ))}
          <button className="mt-2 w-full rounded-full bg-primary py-3 text-sm font-medium text-primary-foreground hover:opacity-90">
            Sign up
          </button>
          <p className="text-center text-sm text-muted-foreground">
            Already have an account? <Link to="/login" className="text-primary hover:underline">Log in</Link>
          </p>
        </form>
      </main>
      <SiteFooter />
    </div>
  );
}
