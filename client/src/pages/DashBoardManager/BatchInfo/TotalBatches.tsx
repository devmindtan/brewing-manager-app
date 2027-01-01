import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { Bar, BarChart, CartesianGrid, XAxis, YAxis } from "recharts";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  type ChartConfig,
  ChartContainer,
  ChartLegend,
  ChartLegendContent,
  ChartTooltip,
  ChartTooltipContent,
} from "@/components/ui/chart";
import { getTotalBatchesByTimeAPI } from "@/services/statistic_report/statistic_batch_API";

interface DayCount {
  date: string; // "YYYY-MM-DD"
  totalBatches: number;
  cancelledBatches: number;
}

const chartConfig = {
  totalBatches: { label: "Mẻ tạo mới", color: "var(--chart-1)" },
  cancelledBatches: { label: "Mẻ bị hủy", color: "var(--chart-5)" },
} satisfies ChartConfig;

const RANGES = { "7d": 7, "30d": 30, "90d": 90, "365d": 365 } as const;
type Range = keyof typeof RANGES;

// "2027-01-05" -> "05/01"
const dayLabel = (value: string) => {
  const [, m, d] = String(value).split("-");
  return d && m ? `${d.slice(0, 2)}/${m}` : String(value);
};

export function TotalBatches() {
  const [range, setRange] = useState<Range>("30d");
  const { data = [] } = useQuery<DayCount[]>({
    queryKey: ["stats", "batches-by-day"],
    queryFn: getTotalBatchesByTimeAPI,
    select: (r: unknown) => (r as { data: DayCount[] }).data,
  });

  const start = new Date();
  start.setDate(start.getDate() - RANGES[range]);
  start.setHours(0, 0, 0, 0);
  // Server nhóm theo thời điểm tạo, có thể nhiều dòng cùng ngày: cộng dồn theo ngày.
  const byDay = new Map<string, DayCount>();
  for (const d of data) {
    const day = String(d.date).slice(0, 10);
    if (new Date(day) < start) continue;
    const row = byDay.get(day) ?? { date: day, totalBatches: 0, cancelledBatches: 0 };
    row.totalBatches += d.totalBatches ?? 0;
    row.cancelledBatches += d.cancelledBatches ?? 0;
    byDay.set(day, row);
  }
  const rows = [...byDay.values()].sort((a, b) => a.date.localeCompare(b.date));

  return (
    <Card>
      <CardHeader className="border-b">
        <CardTitle>Số mẻ tạo mới theo ngày</CardTitle>
        <CardDescription>Chỉ hiện những ngày có mẻ được tạo</CardDescription>
        <Select value={range} onValueChange={(v) => setRange(v as Range)}>
          <SelectTrigger
            className="col-start-2 row-span-2 row-start-1 w-[160px] self-start justify-self-end"
            aria-label="Chọn khoảng thời gian"
          >
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="7d">7 ngày qua</SelectItem>
            <SelectItem value="30d">30 ngày qua</SelectItem>
            <SelectItem value="90d">3 tháng qua</SelectItem>
            <SelectItem value="365d">1 năm qua</SelectItem>
          </SelectContent>
        </Select>
      </CardHeader>
      <CardContent>
        {rows.length === 0 ? (
          <p className="flex h-[220px] items-center justify-center text-muted-foreground">
            Không có mẻ nào được tạo trong khoảng này
          </p>
        ) : (
          <ChartContainer config={chartConfig} className="aspect-auto h-[220px] w-full">
            <BarChart data={rows} barCategoryGap="30%">
              <CartesianGrid vertical={false} />
              <XAxis
                dataKey="date"
                tickLine={false}
                axisLine={false}
                tickMargin={8}
                minTickGap={24}
                tickFormatter={dayLabel}
              />
              <YAxis width={28} tickLine={false} axisLine={false} allowDecimals={false} />
              <ChartTooltip
                cursor={{ fill: "var(--muted)" }}
                content={
                  <ChartTooltipContent
                    labelFormatter={(v) => `Ngày ${dayLabel(String(v))}`}
                    indicator="dot"
                  />
                }
              />
              <Bar dataKey="totalBatches" fill="var(--color-totalBatches)" radius={2} maxBarSize={32} />
              <Bar dataKey="cancelledBatches" fill="var(--color-cancelledBatches)" radius={2} maxBarSize={32} />
              <ChartLegend content={<ChartLegendContent />} />
            </BarChart>
          </ChartContainer>
        )}
      </CardContent>
    </Card>
  );
}
