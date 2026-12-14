export default function OmDivider({ text }: { text?: string }) {
  return (
    <div className="flex items-center gap-4 my-10 px-8">
      <div className="flex-1 h-px bg-gradient-to-r from-transparent via-amber-400 to-transparent" />
      <span className="text-amber-600 text-2xl">{text || "🕉️"}</span>
      <div className="flex-1 h-px bg-gradient-to-r from-transparent via-amber-400 to-transparent" />
    </div>
  );
}
