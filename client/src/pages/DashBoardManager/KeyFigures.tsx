import { cn } from "@/lib/utils";
import { Skeleton } from "@/components/ui/skeleton";
import { formatNumber } from "@/lib/format";

export interface Figure {
  label: string;
  value: number | undefined;
  /** Tô màu khi giá trị > 0 (cần xử lý). */
  alert?: "warning" | "danger";
}

// Dải chỉ số đầu trang tổng quan: một khung, các ô ngăn bằng đường kẻ.
export function KeyFigures({ figures, loading }: { figures: Figure[]; loading: boolean }) {
  return (
    <dl className="grid grid-cols-2 overflow-hidden rounded-md border bg-card sm:grid-cols-4 xl:grid-cols-8">
      {figures.map((f) => {
        const flagged = f.alert && (f.value ?? 0) > 0;
        return (
          <div key={f.label} className="-mb-px -mr-px border-r border-b px-4 py-3">
            <dt className="text-sm text-muted-foreground">{f.label}</dt>
            <dd
              className={cn(
                "mt-1 text-2xl font-semibold tabular-nums",
                flagged && f.alert === "warning" && "text-warning",
                flagged && f.alert === "danger" && "text-destructive"
              )}
            >
              {loading ? <Skeleton className="h-8 w-12" /> : formatNumber(f.value ?? 0)}
            </dd>
          </div>
        );
      })}
    </dl>
  );
}
