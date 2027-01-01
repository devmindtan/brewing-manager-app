import { useState } from "react";
import { Plus } from "lucide-react";
import ReactMarkdown from "react-markdown";
import { toast } from "sonner";
import type { RecipeStep } from "@/services/CRUD/CRUD_API_Recipe";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { minutesToOtherTimes } from "./MinutesToOtherTimes";

interface Props {
  steps: RecipeStep[];
  onChange: (steps: RecipeStep[]) => void;
  // Khi sửa công thức, mỗi bước mới cần kèm recipeId.
  recipeId?: number | undefined;
}

const nextOrder = (steps: RecipeStep[]) =>
  steps.length ? Math.max(...steps.map((s) => s.stepOrder)) + 1 : 1;

// Danh sách bước của công thức: thêm bước vào cuối, bỏ bước cuối.
// Số thứ tự tự tăng nên không thể trùng (DB ràng buộc recipeId + stepOrder duy nhất).
export function RecipeStepsEditor({ steps, onChange, recipeId }: Props) {
  const [name, setName] = useState("");
  const [minutes, setMinutes] = useState("");
  const sorted = [...steps].sort((a, b) => a.stepOrder - b.stepOrder);
  const order = nextOrder(steps);

  const addStep = () => {
    const durationMinutes = Number(minutes);
    if (!name.trim() || !Number.isFinite(durationMinutes) || durationMinutes <= 0) {
      toast.warning("Nhập mô tả và thời gian (phút) lớn hơn 0 cho bước");
      return;
    }
    onChange([
      ...steps,
      { stepOrder: order, name: name.trim(), durationMinutes, ...(recipeId ? { recipeId } : {}) },
    ]);
    setName("");
    setMinutes("");
  };

  const removeLast = () => {
    const last = Math.max(...steps.map((s) => s.stepOrder));
    onChange(steps.filter((s) => s.stepOrder !== last));
  };

  return (
    <div className="grid gap-3">
      <div className="flex items-end justify-between gap-2">
        <Label>Các bước thực hiện</Label>
        {steps.length > 0 && (
          <Button type="button" variant="ghost" size="sm" onClick={removeLast}>
            Bỏ bước cuối
          </Button>
        )}
      </div>

      {sorted.length === 0 ? (
        <p className="rounded-md border border-dashed py-4 text-center text-sm text-muted-foreground">
          Chưa có bước nào
        </p>
      ) : (
        <ol className="divide-y rounded-md border">
          {sorted.map((s) => (
            <li key={s.stepOrder} className="flex gap-3 px-3 py-2 text-sm">
              <span className="w-14 shrink-0 font-medium">Bước {s.stepOrder}</span>
              <div className="min-w-0 flex-1 [&_p]:m-0">
                <ReactMarkdown>{s.name}</ReactMarkdown>
              </div>
              <span className="shrink-0 text-muted-foreground">
                {minutesToOtherTimes(s.durationMinutes)}
              </span>
            </li>
          ))}
        </ol>
      )}

      <div className="grid gap-2 rounded-md bg-muted/50 p-3">
        <p className="text-sm font-medium">Thêm bước {order}</p>
        <Textarea
          rows={2}
          aria-label="Mô tả bước"
          placeholder="Mô tả bước, ví dụ: Ngâm malt ở 65 °C"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />
        <div className="flex flex-wrap items-center gap-2">
          <Input
            type="number"
            min={1}
            className="w-32"
            aria-label="Thời gian (phút)"
            placeholder="Số phút"
            value={minutes}
            onChange={(e) => setMinutes(e.target.value)}
          />
          <span className="text-sm text-muted-foreground">
            {Number(minutes) > 0 ? `= ${minutesToOtherTimes(Number(minutes))}` : "1 giờ = 60, 1 ngày = 1440 phút"}
          </span>
          <Button type="button" size="sm" className="ml-auto" onClick={addStep}>
            <Plus className="size-4" /> Thêm bước
          </Button>
        </div>
      </div>
    </div>
  );
}
