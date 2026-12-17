import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { PageHeader } from "@/components/dashboard/PageHeader";
import { Copy } from "lucide-react";

const keys = [
  { n: "Production", k: "mn_live_4f91c2e8b7a65f31" },
  { n: "Staging", k: "mn_test_19ab44d0c77ea09c" },
];

const example = `curl https://api.minuta.app/v1/meetings \\
  -H "Authorization: Bearer mn_live_•••" \\
  -H "Content-Type: application/json" \\
  -d '{
    "title": "Product sync",
    "participants": ["ana@minuta.app", "bruno@empresa.com"]
  }'`;

export function ApiPage() {
  async function copy(value: string, label: string) {
    try {
      await navigator.clipboard.writeText(value);
      toast.success(`${label} copied`);
    } catch {
      toast.error("Clipboard is not available in this browser.");
    }
  }

  return (
    <div className="fade-up space-y-6">
      <PageHeader
        eyebrow="Platform"
        title="API"
        description="Use a key from this workspace. Copy puts the full value on the clipboard."
      />

      <div className="saas-card p-6">
        <h2 className="font-medium">Keys</h2>
        <div className="mt-4 space-y-3">
          {keys.map((key) => (
            <div
              key={key.n}
              className="flex items-center justify-between gap-3 rounded-lg border hairline bg-background/70 p-4"
            >
              <div className="min-w-0">
                <div className="text-[11px] uppercase tracking-widest text-muted-foreground">{key.n}</div>
                <div className="mt-1 truncate font-mono text-sm">{mask(key.k)}</div>
              </div>
              <Button variant="ghost" size="icon" aria-label={`Copy ${key.n} key`} onClick={() => copy(key.k, key.n)}>
                <Copy className="h-4 w-4" />
              </Button>
            </div>
          ))}
        </div>
      </div>

      <div className="relative overflow-hidden rounded-2xl bg-foreground p-6 text-background ink">
        <div className="flex items-center justify-between gap-3">
          <p className="text-xs uppercase tracking-widest text-background/70">Example · cURL</p>
          <Button variant="secondary" size="sm" onClick={() => copy(example, "Example")}>
            <Copy className="h-3.5 w-3.5" />
            Copy
          </Button>
        </div>
        <pre className="mt-4 overflow-x-auto font-mono text-xs leading-relaxed">{example}</pre>
      </div>

      <div className="grid gap-3 md:grid-cols-3">
        {[
          { t: "Docs", d: "Endpoints, schemas and SDKs." },
          { t: "Webhooks", d: "Receive events as meetings finish." },
          { t: "OAuth apps", d: "Build an integration other teams can install." },
        ].map((item) => (
          <div key={item.t} className="saas-card p-5">
            <div className="font-medium">{item.t}</div>
            <p className="mt-2 text-sm text-muted-foreground">{item.d}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

function mask(value: string) {
  return `${value.slice(0, 8)}••••••••${value.slice(-4)}`;
}
