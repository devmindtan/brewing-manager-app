import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { Area, AreaChart, CartesianGrid, XAxis, YAxis } from "recharts";
import {
  Card,
  CardAction,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  type ChartConfig,
  ChartContainer,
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
import { Skeleton } from "@/components/ui/skeleton";
import { Thermometer } from "lucide-react";
import { getAllBatchesAPI, type Batch } from "@/services/CRUD/CRUD_API_Batch";
import { getAllTempsAPI, getLatestTempAPI } from "@/services/temperature_API";
import { formatDateTime, formatTime } from "@/lib/format";

const REFRESH_MS = 10_000;

const chartConfig = {
  temperature: { label: "Nhiệt độ (°C)", color: "var(--chart-1)" },
} satisfies ChartConfig;

// Mẻ mặc định: mẻ đang nấu mới nhất, không có thì mẻ mới nhất.
const defaultBatch = (batches: Batch[]) => {
  const newest = [...batches].sort((a, b) => b.id - a.id);
  return newest.find((b) => b.status?.startsWith("Đang thực hiện")) ?? newest[0];
};

export function TemperatureCard() {
  const [chosenId, setChosenId] = useState<number | null>(null);
  const { data: batches = [] } = useQuery<Batch[]>({
    queryKey: ["batches", "all"],
    queryFn: getAllBatchesAPI,
  });
  const batchId = chosenId ?? defaultBatch(batches)?.id ?? null;

  const temps = useQuery({
    queryKey: ["temperature", "batch", batchId],
    queryFn: () => getAllTempsAPI(batchId!),
    enabled: batchId != null,
    refetchInterval: REFRESH_MS,
  });
  const latest = useQuery({
    queryKey: ["temperature", "latest"],
    queryFn: () => getLatestTempAPI(),
    refetchInterval: REFRESH_MS,
  });

  const points = temps.data ?? [];
  // Số đo dày (dưới 10 phút) thì trục thời gian hiện cả giây.
  const first = points[0];
  const last = points[points.length - 1];
  const spanMs =
    first && last
      ? new Date(last.timestamp).getTime() - new Date(first.timestamp).getTime()
      : 0;
  const showSeconds = spanMs < 10 * 60_000;

  return (
    <Card className="w-full sm:col-span-2">
      <CardHeader>
        <CardTitle className="text-lg font-bold">Nhiệt độ nước</CardTitle>
        <CardDescription>
          {latest.data ? (
            <>
              Cảm biến đo lần cuối:{" "}
              <strong className="text-foreground">{latest.data.temperature} °C</strong>{" "}
              lúc {formatDateTime(latest.data.timestamp)}
            </>
          ) : latest.isPending ? (
            "Đang tải số đo…"
          ) : (
            "Cảm biến chưa gửi số đo nào"
          )}
        </CardDescription>
        <CardAction>
          <Select
            value={batchId != null ? String(batchId) : ""}
            onValueChange={(v) => setChosenId(Number(v))}
            disabled={batches.length === 0}
          >
            <SelectTrigger className="w-[240px]" aria-label="Chọn mẻ để xem nhiệt độ">
              <SelectValue placeholder="Chưa có mẻ nào" />
            </SelectTrigger>
            <SelectContent>
              {[...batches]
                .sort((a, b) => b.id - a.id)
                .map((b) => (
                  <SelectItem key={b.id} value={String(b.id)}>
                    {b.code} · {b.beerName}
                  </SelectItem>
                ))}
            </SelectContent>
          </Select>
        </CardAction>
      </CardHeader>
      <CardContent>
        {batchId != null && temps.isPending ? (
          <Skeleton className="h-[250px] w-full" />
        ) : points.length === 0 ? (
          <div className="flex h-[250px] flex-col items-center justify-center gap-2 text-center text-muted-foreground">
            <Thermometer className="size-6" aria-hidden />
            {batchId == null
              ? "Chưa có mẻ nào để theo dõi nhiệt độ"
              : temps.isError
                ? "Không tải được lịch sử nhiệt độ"
                : "Mẻ này chưa có số đo nhiệt độ"}
          </div>
        ) : (
          <ChartContainer config={chartConfig} className="aspect-auto h-[250px] w-full">
            <AreaChart data={points}>
              <defs>
                <linearGradient id="fillTemperature" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="var(--color-temperature)" stopOpacity={0.8} />
                  <stop offset="95%" stopColor="var(--color-temperature)" stopOpacity={0.1} />
                </linearGradient>
              </defs>
              <CartesianGrid vertical={false} />
              <XAxis
                dataKey="timestamp"
                tickLine={false}
                axisLine={false}
                tickMargin={8}
                minTickGap={32}
                tickFormatter={(v) => formatTime(v, showSeconds)}
              />
              <YAxis
                width={40}
                tickLine={false}
                axisLine={false}
                unit="°"
                domain={["auto", "auto"]}
              />
              <ChartTooltip
                cursor={false}
                content={
                  <ChartTooltipContent
                    labelFormatter={(_, payload) =>
                      payload?.[0] ? formatDateTime(payload[0].payload.timestamp) : ""
                    }
                    indicator="dot"
                  />
                }
              />
              <Area
                type="monotone"
                dataKey="temperature"
                stroke="var(--color-temperature)"
                fill="url(#fillTemperature)"
                isAnimationActive={false}
              />
            </AreaChart>
          </ChartContainer>
        )}
      </CardContent>
    </Card>
  );
}
