export default function OmDivider({ text }: { text?: string }) {
  return (
    <div className="flex items-center gap-4 my-10 px-8">
      <div
        className="flex-1 h-px"
        style={{ background: "linear-gradient(to right, transparent, var(--accent-secondary), transparent)" }}
      />
      <span className="text-theme-accent-secondary text-2xl">{text || "🕉️"}</span>
      <div
        className="flex-1 h-px"
        style={{ background: "linear-gradient(to right, transparent, var(--accent-secondary), transparent)" }}
      />
    </div>
  );
}
