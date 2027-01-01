import { Separator } from "@/components/ui/separator";
import { TemperatureCard } from "./TemperatureCard";
import { SensorPendingCard } from "./SensorPendingCard";
import { MonthlyBatchStats } from "./MonthlyBatchStats";

export default function DashboardBatchManager() {
  return (
    <>
      <div className="flex justify-between items-center flex-wrap gap-2 mt-2">
        <p className="text-3xl font-bold">Thống kê mẻ:</p>
      </div>
      <Separator className="my-3" />
      <div className="grid sm:grid-cols-3 grid-cols-1 gap-3">
        <TemperatureCard />
        <SensorPendingCard sensors={["Áp suất", "pH"]} />
      </div>
      <MonthlyBatchStats />
    </>
  );
}
