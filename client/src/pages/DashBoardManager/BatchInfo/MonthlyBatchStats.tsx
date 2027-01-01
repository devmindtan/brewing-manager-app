import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { Bar, BarChart, CartesianGrid, XAxis, YAxis } from "recharts";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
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
  TableCaption,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { TableStatus } from "@/components/table-status";
import { getBatchSummaryByDateRangeAPI } from "@/services/statistic_report/statistic_batch_API";

interface MonthSummary {
  month: string; // "YYYY-MM"
  totalBatches: number;
  cancelledBatches: number;
  changePercent: string; // "+15%", "-56%", "0%"
  alertStatus: string;
  note: string;
}

const chartConfig = {
  totalBatches: { label: "Tổng số mẻ", color: "var(--chart-1)" },
  cancelledBatches: { label: "Tổng số mẻ bị hủy", color: "var(--chart-5)" },
} satisfies ChartConfig;

const RANGES = { "3m": 3, "6m": 6, "1y": 12 } as const;
type Range = keyof typeof RANGES;

// "2027-01" -> "01/2027"
const monthLabel = (value: string) => {
  const [y, m] = String(value).split("-");
  return m && y ? `${m}/${y}` : String(value);
};

const inRange = (month: string, range: Range) => {
  const [y, m] = month.split("-").map(Number);
  if (!y || !m) return false;
  const start = new Date();
  start.setMonth(start.getMonth() - RANGES[range]);
  start.setDate(1);
  start.setHours(0, 0, 0, 0);
  return new Date(y, m - 1, 1) >= start;
};

export function MonthlyBatchStats() {
  const [range, setRange] = useState<Range>("3m");
  const summary = useQuery<MonthSummary[]>({
    queryKey: ["stats", "batch-summary-by-month"],
    queryFn: getBatchSummaryByDateRangeAPI,
    select: (r: unknown) => (r as { data: MonthSummary[] }).data,
  });
  const rows = summary.data ?? [];
  const chartData = rows.filter((r) => r.month && inRange(r.month, range));
  const thisMonth = new Date().toISOString().slice(0, 7);
  const current = rows.find((r) => r.month === thisMonth);

  return (
    <>
      <div className="pt-4">
        <Card className="w-full">
          <CardHeader className="flex items-center gap-2 space-y-0 border-b py-5 sm:flex-row">
            <div className="grid flex-1 gap-1">
              <CardTitle>Số mẻ theo tháng</CardTitle>
              <CardDescription>Tổng số mẻ và số mẻ bị hủy theo tháng</CardDescription>
            </div>
            <Select value={range} onValueChange={(v) => setRange(v as Range)}>
              <SelectTrigger
                className="hidden w-[160px] rounded-lg sm:ml-auto sm:flex"
                aria-label="Chọn khoảng thời gian"
              >
                <SelectValue />
              </SelectTrigger>
              <SelectContent className="rounded-xl">
                <SelectItem value="3m" className="rounded-lg">3 tháng trước</SelectItem>
                <SelectItem value="6m" className="rounded-lg">6 tháng trước</SelectItem>
                <SelectItem value="1y" className="rounded-lg">1 năm trước</SelectItem>
              </SelectContent>
            </Select>
          </CardHeader>
          <CardContent>
            <ChartContainer config={chartConfig} className="aspect-auto h-[250px] w-full">
              <BarChart data={chartData} barCategoryGap="30%">
                <CartesianGrid vertical={false} />
                <XAxis
                  dataKey="month"
                  tickLine={false}
                  axisLine={false}
                  tickMargin={8}
                  tickFormatter={monthLabel}
                />
                <YAxis width={28} tickLine={false} axisLine={false} allowDecimals={false} />
                <ChartTooltip
                  cursor={{ fill: "var(--muted)" }}
                  content={
                    <ChartTooltipContent
                      labelFormatter={(value) => `Tháng ${monthLabel(value)}`}
                      indicator="dot"
                    />
                  }
                />
                <Bar dataKey="totalBatches" fill="var(--color-totalBatches)" radius={2} maxBarSize={40} />
                <Bar dataKey="cancelledBatches" fill="var(--color-cancelledBatches)" radius={2} maxBarSize={40} />
                <ChartLegend content={<ChartLegendContent />} />
              </BarChart>
            </ChartContainer>
          </CardContent>
          <CardFooter className="gap-2 border-t text-sm">
            <span className="text-muted-foreground">
              Tháng {monthLabel(thisMonth)}{current ? ":" : ": chưa có mẻ nào"}
            </span>
            {current && <span className="font-medium">{current.alertStatus}</span>}
          </CardFooter>
        </Card>
      </div>

      <div className="pt-4">
        <Card className="w-full">
          <CardHeader>
            <CardTitle>Lịch sử theo tháng</CardTitle>
            <CardDescription>
              Số mẻ đã tạo và mức tăng giảm theo từng tháng trong năm
            </CardDescription>
          </CardHeader>
          <CardContent>
            <Table>
              <TableCaption>Thống kê tăng giảm số mẻ sản xuất 12 tháng gần nhất</TableCaption>
              <TableHeader>
                <TableRow>
                  <TableHead>Tháng</TableHead>
                  <TableHead className="text-right">Tổng số mẻ</TableHead>
                  <TableHead className="text-right">Tổng số mẻ bị hủy</TableHead>
                  <TableHead className="text-right">Mức thay đổi (%)</TableHead>
                  <TableHead>Trạng thái cảnh báo</TableHead>
                  <TableHead>Ghi chú</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                <TableStatus
                  colSpan={6}
                  rows={3}
                  isLoading={summary.isPending}
                  isError={summary.isError}
                  isEmpty={rows.length === 0}
                  emptyText="Chưa có dữ liệu mẻ"
                  onRetry={() => summary.refetch()}
                />
                {!summary.isPending &&
                  !summary.isError &&
                  rows.map((item) => (
                    <TableRow key={item.month}>
                      <TableCell className="font-medium">
                        <strong>{monthLabel(item.month)}</strong>
                      </TableCell>
                      <TableCell className="text-right">{item.totalBatches}</TableCell>
                      <TableCell className="text-right">{item.cancelledBatches}</TableCell>
                      <TableCell className="text-right">{item.changePercent}</TableCell>
                      <TableCell>{item.alertStatus}</TableCell>
                      <TableCell>{item.note}</TableCell>
                    </TableRow>
                  ))}
              </TableBody>
            </Table>
          </CardContent>
        </Card>
      </div>
    </>
  );
}
