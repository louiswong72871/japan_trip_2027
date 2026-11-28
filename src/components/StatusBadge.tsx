type Tone = "pending" | "confirmed" | "info";

const toneClass: Record<Tone, string> = {
  pending: "text-status-pending",
  confirmed: "text-status-confirmed",
  info: "text-status-info",
};

export function StatusBadge({
  tone,
  children,
}: {
  tone: Tone;
  children: string;
}) {
  return (
    <span className={`inline text-xs font-bold ${toneClass[tone]}`}>
      {children}
    </span>
  );
}
