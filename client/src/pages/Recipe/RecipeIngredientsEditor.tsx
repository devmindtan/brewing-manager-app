import { Plus, Trash2 } from "lucide-react";
import type { Ingredient } from "@/services/CRUD/CRUD_API_Ingredient";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

export interface IngredientRow {
  ingredientId: string | number;
  amountNeeded: string | number;
}

interface Props<T extends IngredientRow> {
  rows: T[];
  ingredients: Ingredient[];
  onChange: (rows: T[]) => void;
  newRow: () => T;
}

// Bảng nguyên liệu của công thức, dùng chung cho thêm và sửa công thức.
// Định mức tính cho 60 lít; một nguyên liệu chỉ chọn được một lần.
export function RecipeIngredientsEditor<T extends IngredientRow>({
  rows,
  ingredients,
  onChange,
  newRow,
}: Props<T>) {
  const update = (index: number, patch: Partial<IngredientRow>) =>
    onChange(rows.map((r, i) => (i === index ? { ...r, ...patch } : r)));
  const chosen = new Set(rows.map((r) => String(r.ingredientId)));

  return (
    <div className="grid gap-2">
      <div className="flex items-end justify-between gap-2">
        <div>
          <Label>Nguyên liệu</Label>
          <p className="text-sm text-muted-foreground">Định mức cho 60 lít</p>
        </div>
        <Button
          type="button"
          variant="outline"
          size="sm"
          onClick={() => onChange([...rows, newRow()])}
        >
          <Plus className="size-4" /> Thêm nguyên liệu
        </Button>
      </div>
      <div className="overflow-hidden rounded-md border">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Nguyên liệu</TableHead>
              <TableHead className="w-32 text-right">Lượng cần</TableHead>
              <TableHead className="w-20">Đơn vị</TableHead>
              <TableHead className="w-12" />
            </TableRow>
          </TableHeader>
          <TableBody>
            {rows.length === 0 && (
              <TableRow>
                <TableCell colSpan={4} className="py-6 text-center text-muted-foreground">
                  Chưa có nguyên liệu nào
                </TableCell>
              </TableRow>
            )}
            {rows.map((row, index) => {
              const ing = ingredients.find((i) => i.id === Number(row.ingredientId));
              return (
                <TableRow key={index}>
                  <TableCell>
                    <Select
                      value={row.ingredientId ? String(row.ingredientId) : ""}
                      onValueChange={(v) => update(index, { ingredientId: Number(v) })}
                    >
                      <SelectTrigger className="w-full" aria-label={`Nguyên liệu dòng ${index + 1}`}>
                        <SelectValue placeholder="Chọn nguyên liệu" />
                      </SelectTrigger>
                      <SelectContent>
                        {ingredients.map((opt) => (
                          <SelectItem
                            key={opt.id}
                            value={String(opt.id)}
                            disabled={
                              chosen.has(String(opt.id)) &&
                              String(opt.id) !== String(row.ingredientId)
                            }
                          >
                            {opt.name}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </TableCell>
                  <TableCell>
                    <Input
                      type="number"
                      min={0}
                      step="any"
                      className="text-right"
                      aria-label={`Lượng cần dòng ${index + 1}`}
                      value={row.amountNeeded}
                      onChange={(e) => update(index, { amountNeeded: e.target.value })}
                    />
                  </TableCell>
                  <TableCell className="text-muted-foreground">{ing?.unit ?? "—"}</TableCell>
                  <TableCell className="text-right">
                    <Button
                      type="button"
                      variant="ghost"
                      size="icon"
                      aria-label={`Bỏ nguyên liệu dòng ${index + 1}`}
                      onClick={() => onChange(rows.filter((_, i) => i !== index))}
                    >
                      <Trash2 className="size-4 text-muted-foreground" />
                    </Button>
                  </TableCell>
                </TableRow>
              );
            })}
          </TableBody>
        </Table>
      </div>
    </div>
  );
}
