import { Button } from "@/components/ui/button";
import { ChevronLeft, ChevronRight } from "lucide-react";

interface Props {
  page: number;
  totalPages: number;
  onChange: (page: number) => void;
}

// Trang đầu, trang cuối, trang hiện tại ±1; khoảng trống hiện "…".
function pageItems(page: number, total: number): (number | "gap")[] {
  const items: (number | "gap")[] = [];
  for (let p = 1; p <= total; p++) {
    if (p === 1 || p === total || Math.abs(page - p) <= 1) items.push(p);
    else if (items[items.length - 1] !== "gap") items.push("gap");
  }
  return items;
}

export function PaginationBar({ page, totalPages, onChange }: Props) {
  if (totalPages <= 1) return null;
  return (
    <nav aria-label="Phân trang" className="mt-4 flex flex-wrap justify-center gap-2">
      <Button
        variant="outline"
        onClick={() => onChange(page - 1)}
        disabled={page === 1}
        className="min-w-20 rounded-full"
      >
        <ChevronLeft className="size-4" /> Trước
      </Button>
      {pageItems(page, totalPages).map((item, i) =>
        item === "gap" ? (
          <span key={`gap-${i}`} className="self-center px-1 font-bold text-muted-foreground">
            …
          </span>
        ) : (
          <Button
            key={item}
            variant={item === page ? "secondary" : "outline"}
            onClick={() => onChange(item)}
            aria-current={item === page ? "page" : undefined}
            className="size-10 rounded-full"
          >
            {item}
          </Button>
        )
      )}
      <Button
        variant="outline"
        onClick={() => onChange(page + 1)}
        disabled={page === totalPages}
        className="min-w-20 rounded-full"
      >
        Sau <ChevronRight className="size-4" />
      </Button>
    </nav>
  );
}
