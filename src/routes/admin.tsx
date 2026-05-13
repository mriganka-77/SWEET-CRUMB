import { createFileRoute, Link, useRouter } from "@tanstack/react-router";
import { SiteHeader, SiteFooter } from "@/components/site-chrome";
import { Package, Users, ShoppingBag, LayoutDashboard, LogOut } from "lucide-react";

export const Route = createFileRoute("/admin")({
  component: AdminDashboard,
  head: () => ({ meta: [{ title: "Admin Dashboard — Sweet Crumb" }] }),
});

function AdminDashboard() {
  const router = useRouter();

  const handleLogout = () => {
    router.navigate({ to: "/login" });
  };

  return (
    <div className="min-h-screen bg-background">
      <SiteHeader />
      <main className="mx-auto max-w-6xl px-4 py-16 sm:px-6 animate-in fade-in slide-in-from-bottom-4 duration-500">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="font-display text-4xl text-cocoa">Admin Dashboard</h1>
            <p className="mt-2 text-sm text-muted-foreground">Overview of today's bakery operations.</p>
          </div>
          <button 
            onClick={handleLogout}
            className="flex items-center gap-2 rounded-full border border-border px-4 py-2 text-sm font-medium text-foreground hover:bg-muted"
          >
            <LogOut className="h-4 w-4" /> Log out
          </button>
        </div>

        <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {[
            { label: "Today's Orders", value: "24", icon: ShoppingBag },
            { label: "Active Customers", value: "128", icon: Users },
            { label: "Cakes Baked", value: "36", icon: Package },
            { label: "Revenue", value: "₹45,200", icon: LayoutDashboard },
          ].map((stat) => (
            <div key={stat.label} className="rounded-2xl border border-border/70 bg-card p-6 shadow-sm">
              <div className="flex items-center gap-4">
                <div className="flex h-12 w-12 items-center justify-center rounded-full bg-primary/10">
                  <stat.icon className="h-6 w-6 text-primary" />
                </div>
                <div>
                  <p className="text-sm font-medium text-muted-foreground">{stat.label}</p>
                  <p className="text-2xl font-semibold text-cocoa">{stat.value}</p>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-12 rounded-2xl border border-border/70 bg-card">
          <div className="border-b border-border/70 px-6 py-4">
            <h2 className="text-lg font-semibold text-cocoa">Recent Orders</h2>
          </div>
          <div className="divide-y divide-border/50">
            {[
              { id: "#1024", customer: "Rahul S.", items: "Belgian Chocolate Truffle", status: "Baking", time: "10 mins ago" },
              { id: "#1023", customer: "Priya M.", items: "Sprinkle Party Cupcakes", status: "Out for Delivery", time: "1 hour ago" },
              { id: "#1022", customer: "Anjali K.", items: "Mixed Berry Bliss", status: "Delivered", time: "2 hours ago" },
              { id: "#1021", customer: "Vikram D.", items: "Classic Vanilla Birthday", status: "Delivered", time: "3 hours ago" },
            ].map((order) => (
              <div key={order.id} className="flex items-center justify-between p-6">
                <div>
                  <p className="font-medium text-foreground">{order.id} - {order.customer}</p>
                  <p className="text-sm text-muted-foreground">{order.items}</p>
                </div>
                <div className="text-right">
                  <span className={`inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-semibold ${
                    order.status === 'Delivered' ? 'bg-green-100 text-green-800' :
                    order.status === 'Baking' ? 'bg-amber-100 text-amber-800' :
                    'bg-blue-100 text-blue-800'
                  }`}>
                    {order.status}
                  </span>
                  <p className="mt-1 text-xs text-muted-foreground">{order.time}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </main>
      <SiteFooter />
    </div>
  );
}
