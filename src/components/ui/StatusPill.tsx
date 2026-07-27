import { cn } from "@/lib/utils";

interface StatusPillProps {
  label: string;
  tone?: "live" | "default";
  className?: string;
}

/** Small status chip with a pulsing dot — the "telemetry" of the dashboard. */
export function StatusPill({ label, tone = "default", className }: StatusPillProps) {
  return (
    <span className={cn("pill", className)}>
      <span className="relative flex h-2 w-2">
        {tone === "live" && (
          <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-neon-lime opacity-70" />
        )}
        <span
          className={cn(
            "relative inline-flex h-2 w-2 rounded-full",
            tone === "live" ? "bg-neon-lime" : "bg-neon-cyan"
          )}
        />
      </span>
      {label}
    </span>
  );
}
