import { ArrowRight } from "lucide-react";

export interface VisualSpec {
  subtitle: string;
  stages: string[];
  notes: { value: string; label: string }[];
}

const ProjectVisual = ({ spec, compact = false }: { spec: VisualSpec; compact?: boolean }) => {
  return (
    <div
      className={`w-full h-full flex flex-col justify-between bg-secondary/40 ${
        compact ? "p-5 gap-4" : "p-7 md:p-9 gap-6"
      }`}
    >
      <div className="flex items-center justify-between gap-2">
        <span className="text-[12px] font-mono text-muted-foreground tracking-tight">
          {spec.subtitle}
        </span>
      </div>

      {/* Architecture Flow */}
      <div className="flex flex-wrap items-center gap-1.5">
        {spec.stages.map((stage, idx) => (
          <div key={stage} className="flex items-center gap-1.5">
            <span className="px-2.5 py-1 rounded-lg bg-card border border-black/[0.06] text-[12px] font-medium text-foreground">
              {stage}
            </span>
            {idx < spec.stages.length - 1 && (
              <ArrowRight className="w-3 h-3 text-muted-foreground shrink-0" />
            )}
          </div>
        ))}
      </div>

      {/* Grounded Notes */}
      <div className="grid grid-cols-2 gap-3">
        {spec.notes.map((n) => (
          <div
            key={n.label}
            className="rounded-2xl bg-card/85 border border-black/[0.05] px-4 py-3.5"
          >
            <div className={`font-display font-semibold tracking-tight leading-none text-foreground ${compact ? "text-[17px]" : "text-[20px] md:text-[22px]"}`}>
              {n.value}
            </div>
            <div className="text-[12px] text-muted-foreground mt-1.5 leading-snug">
              {n.label}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default ProjectVisual;
