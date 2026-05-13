import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { useState } from "react";
import { SiteHeader, SiteFooter } from "@/components/site-chrome";
import { useCart } from "@/lib/cart-store";
import { CheckCircle2 } from "lucide-react";
import { QRCodeSVG } from "qrcode.react";

export const Route = createFileRoute("/checkout")({
  component: Checkout,
  head: () => ({ meta: [{ title: "Checkout — Sweet Crumb" }] }),
});

function Checkout() {
  const { items, total, clear } = useCart();
  const navigate = useNavigate();
  const [done, setDone] = useState(false);
  const [paymentMethod, setPaymentMethod] = useState<'card' | 'upi'>('card');
  const subtotal = total();
  const amountToPay = subtotal + 49;

  const upiUrl = `upi://pay?pa=sweetcrumb@upi&pn=Sweet%20Crumb&am=${amountToPay}&cu=INR`;

  if (items.length === 0 && !done) {
    return (
      <div className="min-h-screen bg-background">
        <SiteHeader />
        <main className="mx-auto max-w-md px-4 py-24 text-center sm:px-6">
          <p className="text-muted-foreground">Your cart is empty.</p>
          <button onClick={() => navigate({ to: "/shop" })} className="mt-6 rounded-full bg-primary px-5 py-2.5 text-sm font-medium text-primary-foreground">
            Browse cakes
          </button>
        </main>
        <SiteFooter />
      </div>
    );
  }

  if (done) {
    return (
      <div className="min-h-screen bg-background">
        <SiteHeader />
        <main className="mx-auto max-w-md px-4 py-24 text-center sm:px-6">
          <CheckCircle2 className="mx-auto h-14 w-14 text-primary" />
          <h1 className="mt-6 font-display text-4xl text-cocoa">Order placed!</h1>
          <p className="mt-3 text-muted-foreground">
            Thanks for your order. We'll start baking right away and send tracking details to your inbox.
          </p>
          <button onClick={() => navigate({ to: "/" })} className="mt-8 rounded-full bg-primary px-6 py-3 text-sm font-medium text-primary-foreground">
            Back to home
          </button>
        </main>
        <SiteFooter />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      <SiteHeader />
      <main className="mx-auto max-w-3xl px-4 py-12 sm:px-6 animate-in fade-in slide-in-from-bottom-4 duration-500">
        <h1 className="font-display text-4xl text-cocoa">Checkout</h1>
        <form
          onSubmit={(e) => {
            e.preventDefault();
            clear();
            setDone(true);
          }}
          className="mt-8 space-y-8"
        >
          <fieldset className="space-y-4 rounded-2xl border border-border/70 bg-card p-6">
            <legend className="px-2 font-display text-xl text-cocoa">Delivery details</legend>
            {[
              { name: "name", label: "Full name", type: "text" },
              { name: "address", label: "Delivery address", type: "text" },
              { name: "phone", label: "Phone", type: "tel" },
            ].map((f) => (
              <label key={f.name} className="block">
                <span className="text-sm text-muted-foreground">{f.label}</span>
                <input
                  required
                  type={f.type}
                  name={f.name}
                  className="mt-1 w-full rounded-xl border border-border bg-background px-4 py-2.5 text-sm outline-none focus:border-primary"
                />
              </label>
            ))}
          </fieldset>

          <fieldset className="space-y-4 rounded-2xl border border-border/70 bg-card p-6">
            <legend className="px-2 font-display text-xl text-cocoa">Payment</legend>
            
            <div className="flex gap-4 mb-4">
              <label className="flex items-center gap-2 cursor-pointer">
                <input 
                  type="radio" 
                  name="paymentMethod" 
                  value="card" 
                  checked={paymentMethod === 'card'} 
                  onChange={() => setPaymentMethod('card')}
                  className="text-primary focus:ring-primary"
                />
                <span className="text-sm font-medium text-foreground">Credit / Debit Card</span>
              </label>
              <label className="flex items-center gap-2 cursor-pointer">
                <input 
                  type="radio" 
                  name="paymentMethod" 
                  value="upi" 
                  checked={paymentMethod === 'upi'} 
                  onChange={() => setPaymentMethod('upi')}
                  className="text-primary focus:ring-primary"
                />
                <span className="text-sm font-medium text-foreground">UPI (GPay, PhonePe, Paytm)</span>
              </label>
            </div>

            {paymentMethod === 'card' ? (
              <div className="grid gap-3 sm:grid-cols-2 animate-in fade-in duration-300">
                <label className="block sm:col-span-2">
                  <span className="text-sm text-muted-foreground">Card number</span>
                  <input required placeholder="4242 4242 4242 4242" className="mt-1 w-full rounded-xl border border-border bg-background px-4 py-2.5 text-sm outline-none focus:border-primary" />
                </label>
                <label className="block">
                  <span className="text-sm text-muted-foreground">Expiry</span>
                  <input required placeholder="MM / YY" className="mt-1 w-full rounded-xl border border-border bg-background px-4 py-2.5 text-sm outline-none focus:border-primary" />
                </label>
                <label className="block">
                  <span className="text-sm text-muted-foreground">CVC</span>
                  <input required placeholder="123" className="mt-1 w-full rounded-xl border border-border bg-background px-4 py-2.5 text-sm outline-none focus:border-primary" />
                </label>
              </div>
            ) : (
              <div className="flex flex-col items-center justify-center p-6 bg-muted/30 rounded-xl border border-border animate-in fade-in duration-300">
                <p className="text-sm font-medium text-cocoa mb-4">Scan QR code to pay ₹{amountToPay}</p>
                <div className="p-4 bg-white rounded-xl shadow-sm">
                  <QRCodeSVG value={upiUrl} size={180} />
                </div>
                <p className="mt-4 text-xs text-muted-foreground">Scan using any UPI app (Google Pay, PhonePe, Paytm)</p>
              </div>
            )}
          </fieldset>

          <div className="flex items-center justify-between rounded-2xl bg-cream px-6 py-4">
            <span className="text-sm text-muted-foreground">Total to pay</span>
            <span className="font-display text-2xl text-cocoa">₹{amountToPay}</span>
          </div>

          <button className="w-full rounded-full bg-primary py-3.5 text-sm font-medium text-primary-foreground transition-opacity hover:opacity-90">
            {paymentMethod === 'upi' ? "I've completed the payment" : "Place order"}
          </button>
        </form>
      </main>
      <SiteFooter />
    </div>
  );
}
