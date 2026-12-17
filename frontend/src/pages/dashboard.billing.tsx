import { useState } from "react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { PageHeader } from "@/components/dashboard/PageHeader";

const plans = [
  { name: "Starter", price: "$8", detail: "Up to 5 users · 20 meetings" },
  { name: "Medium", price: "$20", detail: "Up to 20 users · 50 meetings" },
  { name: "Scale", price: "$40", detail: "Unlimited users · priority support" },
];

const seatPrice: Record<string, number> = { Starter: 8, Medium: 20, Scale: 40 };

export function BillingPage() {
  const [plan, setPlan] = useState("Medium");
  const invoice = (seatPrice[plan] ?? 20) * 12;

  function choose(name: string) {
    setPlan(name);
    toast.success(name === plan ? `${name} stays active` : `Plan set to ${name}`);
  }

  return (
    <div className="fade-up space-y-6">
      <PageHeader
        eyebrow="Billing"
        title="Plan and usage"
        description="The current workspace is on a monthly seat plan. Switching here only updates this screen."
      />

      <div className="grid gap-3 md:grid-cols-3">
        {plans.map((item) => {
          const current = item.name === plan;
          return (
            <button
              key={item.name}
              type="button"
              onClick={() => choose(item.name)}
              className={`saas-card p-5 text-left ${current ? "ring-2 ring-foreground" : ""}`}
            >
              <div className="flex items-center justify-between">
                <h2 className="font-medium">{item.name}</h2>
                {current && (
                  <span className="text-[10px] uppercase tracking-widest text-muted-foreground">Current</span>
                )}
              </div>
              <p className="mt-3 font-display text-3xl font-semibold tracking-tight">
                {item.price}
                <span className="ml-1 text-sm font-normal text-muted-foreground">/ user</span>
              </p>
              <p className="mt-2 text-sm text-muted-foreground">{item.detail}</p>
            </button>
          );
        })}
      </div>

      <div className="grid gap-3 lg:grid-cols-3">
        <div className="saas-card p-6 lg:col-span-2">
          <p className="text-xs uppercase tracking-widest text-muted-foreground">Next invoice</p>
          <p className="mt-2 text-sm text-muted-foreground">
            June 12, 2026 · {plan} · 12 users · ${invoice}.00
          </p>
          <Button variant="outline" className="mt-5" onClick={() => toast("Cancellation stays with billing support")}>
            Talk to billing
          </Button>
        </div>
        <div className="saas-card p-6">
          <p className="text-xs uppercase tracking-widest text-muted-foreground">Usage this month</p>
          <Meter label="Meetings" value="32 / 50" width="64%" />
          <Meter label="Members" value="12 / 20" width="60%" />
        </div>
      </div>

      <div className="saas-card overflow-hidden">
        <div className="grid grid-cols-2 border-b hairline px-5 py-3 text-[10px] uppercase tracking-widest text-muted-foreground md:grid-cols-4">
          <span>Date</span>
          <span>Description</span>
          <span>Amount</span>
          <span>Status</span>
        </div>
        {[
          { d: "May 12, 2026", t: "Medium · 12 users", v: "$240.00", s: "Paid" },
          { d: "Apr 12, 2026", t: "Medium · 11 users", v: "$220.00", s: "Paid" },
          { d: "Mar 12, 2026", t: "Medium · 9 users", v: "$180.00", s: "Paid" },
        ].map((row) => (
          <div
            key={row.d}
            className="grid grid-cols-2 gap-y-1 border-b hairline px-5 py-4 text-sm last:border-b-0 md:grid-cols-4"
          >
            <span className="font-mono text-muted-foreground">{row.d}</span>
            <span>{row.t}</span>
            <span className="font-mono">{row.v}</span>
            <span className="text-muted-foreground">{row.s}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

function Meter({ label, value, width }: { label: string; value: string; width: string }) {
  return (
    <div className="mt-4">
      <div className="mb-2 flex justify-between text-sm">
        <span>{label}</span>
        <span className="font-mono">{value}</span>
      </div>
      <div className="h-1.5 overflow-hidden rounded-full bg-muted">
        <div className="h-full bg-foreground" style={{ width }} />
      </div>
    </div>
  );
}
