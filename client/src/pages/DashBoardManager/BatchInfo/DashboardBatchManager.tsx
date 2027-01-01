import { TemperatureCard } from "./TemperatureCard";
import { SensorPendingCard } from "./SensorPendingCard";
import { MonthlyBatchStats } from "./MonthlyBatchStats";

export default function DashboardBatchManager() {
  return (
    <>
      <div className="mb-4">
        <h1 className="text-xl font-semibold">Thống kê mẻ</h1>
        <p className="text-muted-foreground">Nhiệt độ theo thời gian thực và số mẻ theo tháng</p>
      </div>
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
        <TemperatureCard />
        <SensorPendingCard sensors={["Áp suất", "pH"]} />
      </div>
      <MonthlyBatchStats />
    </>
  );
}
