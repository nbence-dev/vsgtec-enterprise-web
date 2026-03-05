export type MockupVariant = "approvals" | "dashboard" | "fnol" | "bordereaux";

const STATUS_STYLES: Record<string, { bg: string; text: string }> = {
  Pending: { bg: "bg-amber-500/15", text: "text-amber-400" },
  Approved: { bg: "bg-emerald-500/15", text: "text-emerald-400" },
  Rejected: { bg: "bg-red-500/15", text: "text-red-400" },
  "In Review": { bg: "bg-blue-400/15", text: "text-blue-400" },
  Escalated: { bg: "bg-violet-400/15", text: "text-violet-400" },
  Resolved: { bg: "bg-emerald-500/15", text: "text-emerald-400" },
  Open: { bg: "bg-amber-500/15", text: "text-amber-400" },
  Closed: { bg: "bg-gray-500/15", text: "text-gray-400" },
};

const STATUS_DOT: Record<string, string> = {
  Pending: "bg-amber-400",
  Approved: "bg-emerald-400",
  Rejected: "bg-red-400",
  "In Review": "bg-blue-400",
  Escalated: "bg-violet-400",
  Resolved: "bg-emerald-400",
  Open: "bg-amber-400",
  Closed: "bg-gray-400",
};

function StatusBadge({ label }: { label: string }) {
  const style = STATUS_STYLES[label] ?? {
    bg: "bg-gray-500/15",
    text: "text-gray-400",
  };
  const dot = STATUS_DOT[label] ?? "bg-gray-400";
  return (
    <span
      className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-xs font-semibold ${style.bg} ${style.text}`}
    >
      <span className={`w-1.5 h-1.5 rounded-full inline-block ${dot}`} />
      {label}
    </span>
  );
}

function TableRow({
  cells,
  last,
}: {
  cells: React.ReactNode[];
  last?: boolean;
}) {
  return (
    <tr className={last ? "" : "border-b border-white/5"}>
      {cells.map((cell, i) => (
        <td
          key={i}
          className={`px-3 py-2.5 text-xs ${i === 0 ? "text-gray-200" : "text-gray-400"}`}
        >
          {cell}
        </td>
      ))}
    </tr>
  );
}

/* ─── Variant screens ─── */

function ApprovalsScreen() {
  const rows = [
    [
      "INV-2841",
      "Acme Supply Co.",
      "R 48,200",
      <StatusBadge key="s0" label="Pending" />,
      "0.5d",
    ],
    [
      "INV-2840",
      "Metro Dist.",
      "R 12,750",
      <StatusBadge key="s1" label="Approved" />,
      "1.2d",
    ],
    [
      "INV-2839",
      "Global Parts",
      "R 134,000",
      <StatusBadge key="s2" label="Escalated" />,
      "3.1d",
    ],
    [
      "INV-2838",
      "Fast Freight",
      "R 9,400",
      <StatusBadge key="s3" label="Approved" />,
      "0.8d",
    ],
    [
      "INV-2837",
      "Zenith Goods",
      "R 67,500",
      <StatusBadge key="s4" label="In Review" />,
      "2.0d",
    ],
  ];

  return (
    <>
      <div className="flex items-center justify-between mb-3">
        <div>
          <p className="text-xs font-semibold text-gray-50">
            Invoice Exception Queue
          </p>
          <p className="text-xs text-gray-500">5 items requiring action</p>
        </div>
        <div className="flex gap-2">
          <div className="px-2 py-1 rounded text-xs bg-amber-500/15 text-amber-400">
            3 Pending
          </div>
          <div className="px-2 py-1 rounded text-xs bg-violet-400/15 text-violet-400">
            1 Escalated
          </div>
        </div>
      </div>

      <div className="rounded-lg overflow-hidden border border-white/[0.07]">
        <table className="w-full">
          <thead>
            <tr className="bg-white/4 border-b border-white/[0.07]">
              {["Invoice #", "Supplier", "Amount", "Status", "Age"].map((h) => (
                <th
                  key={h}
                  className="px-3 py-2 text-left text-xs font-semibold text-gray-500"
                >
                  {h}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {rows.map((r, i) => (
              <TableRow key={i} cells={r} last={i === rows.length - 1} />
            ))}
          </tbody>
        </table>
      </div>
    </>
  );
}

function DashboardScreen() {
  const kpis = [
    { label: "Orders Processed", value: "1,284", delta: "+12%", up: true },
    { label: "Exceptions Open", value: "17", delta: "-34%", up: false },
    { label: "Avg Resolution", value: "1.4d", delta: "-0.6d", up: false },
    { label: "On-Time Delivery", value: "96.2%", delta: "+4.1%", up: true },
  ];

  return (
    <>
      <div className="mb-3">
        <p className="text-xs font-semibold text-gray-50">
          Operations Dashboard — Week 2
        </p>
        <p className="text-xs text-gray-500">Live pilot metrics</p>
      </div>

      <div className="grid grid-cols-2 gap-2 mb-3">
        {kpis.map((k) => (
          <div
            key={k.label}
            className="rounded-lg p-3 bg-white/4 border border-white/[0.07]"
          >
            <p className="text-xs mb-1 text-gray-500">{k.label}</p>
            <p className="text-base font-semibold text-gray-50">{k.value}</p>
            <p className="text-xs mt-0.5 text-emerald-400">{k.delta}</p>
          </div>
        ))}
      </div>

      <div className="rounded-lg p-3 bg-white/3 border border-white/[0.07]">
        <p className="text-xs mb-2 text-gray-500">
          Exception trend (last 7 days)
        </p>
        <div className="flex items-end gap-1 h-10">
          {[8, 12, 10, 15, 9, 7, 5].map((v, i) => (
            <div
              key={i}
              className={`flex-1 rounded-sm ${i === 6 ? "bg-blue-600" : "bg-blue-600/35"}`}
              style={{ height: `${(v / 15) * 100}%` }}
            />
          ))}
        </div>
      </div>
    </>
  );
}

function FnolScreen() {
  const claims = [
    { id: "CL-00412", type: "Property", status: "In Review", sla: "2h 14m" },
    { id: "CL-00411", type: "Motor", status: "Approved", sla: "Done" },
    { id: "CL-00410", type: "Liability", status: "Escalated", sla: "BREACHED" },
    { id: "CL-00409", type: "Property", status: "Resolved", sla: "Done" },
  ];

  return (
    <>
      <div className="flex items-center justify-between mb-3">
        <div>
          <p className="text-xs font-semibold text-gray-50">
            FNOL Intake & Triage
          </p>
          <p className="text-xs text-gray-500">4 claims active today</p>
        </div>
        <div className="px-2 py-1 rounded text-xs bg-red-500/15 text-red-400">
          1 SLA Breach
        </div>
      </div>

      <div className="flex flex-col gap-2">
        {claims.map((c) => (
          <div
            key={c.id}
            className="flex items-center justify-between rounded-lg px-3 py-2.5 bg-white/4 border border-white/6"
          >
            <div className="flex items-center gap-3">
              <div>
                <p className="text-xs font-semibold text-gray-200">{c.id}</p>
                <p className="text-xs text-gray-500">{c.type}</p>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <StatusBadge label={c.status} />
              <span
                className={`text-xs font-mono ${c.sla === "BREACHED" ? "text-red-400" : "text-gray-500"}`}
              >
                {c.sla}
              </span>
            </div>
          </div>
        ))}
      </div>
    </>
  );
}

function BordereauxScreen() {
  const rows = [
    { label: "Policies submitted", value: "1,204", status: "complete" },
    { label: "Premium reconciled", value: "R 4.2M", status: "complete" },
    { label: "Exceptions flagged", value: "23", status: "warn" },
    { label: "Audit trail", value: "Ready", status: "complete" },
  ];

  return (
    <>
      <div className="mb-3">
        <p className="text-xs font-semibold text-gray-50">
          Bordereaux Control Pack
        </p>
        <p className="text-xs text-gray-500">Monthly submission — April 2026</p>
      </div>

      <div className="flex flex-col gap-2 mb-3">
        {rows.map((r) => (
          <div
            key={r.label}
            className="flex items-center justify-between rounded-lg px-3 py-2.5 bg-white/4 border border-white/6"
          >
            <span className="text-xs text-gray-400">{r.label}</span>
            <div className="flex items-center gap-2">
              <span className="text-xs font-semibold text-gray-200">
                {r.value}
              </span>
              <span
                className={`w-2 h-2 rounded-full ${r.status === "complete" ? "bg-emerald-400" : "bg-amber-400"}`}
              />
            </div>
          </div>
        ))}
      </div>

      <div className="rounded-lg px-3 py-2.5 flex items-center gap-2 bg-emerald-500/10 border border-emerald-500/20">
        <span className="text-xs text-emerald-400">
          ✓ Audit pack generated — ready for underwriter review
        </span>
      </div>
    </>
  );
}

/* ─── Main export ─── */

export default function MockupScreen({ variant }: { variant: MockupVariant }) {
  return (
    <div
      className="
        w-full rounded-xl p-4 overflow-hidden
        bg-linear-to-b from-slate-900 to-[#0B1220]
        border border-white/10
        shadow-[0_24px_80px_rgba(0,0,0,0.5)]
        ring-1 ring-inset ring-white/[0.07]
      "
    >
      {/* Window chrome */}
      <div className="flex items-center gap-1.5 mb-4">
        <div className="w-2.5 h-2.5 rounded-full bg-red-500/70" />
        <div className="w-2.5 h-2.5 rounded-full bg-amber-500/70" />
        <div className="w-2.5 h-2.5 rounded-full bg-emerald-500/70" />
        <div className="flex-1 mx-3 h-5 rounded flex items-center px-2 bg-white/5">
          <span className="text-xs text-gray-600 font-mono">
            app.vsgtech.io/workflow
          </span>
        </div>
      </div>

      {variant === "approvals" && <ApprovalsScreen />}
      {variant === "dashboard" && <DashboardScreen />}
      {variant === "fnol" && <FnolScreen />}
      {variant === "bordereaux" && <BordereauxScreen />}
    </div>
  );
}
