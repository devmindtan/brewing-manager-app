import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Gauge } from "lucide-react";

// Chỗ dành cho cảm biến chưa lắp (áp suất, pH): nói rõ thay vì để thẻ trống.
export function SensorPendingCard({ sensors }: { sensors: string[] }) {
  return (
    <Card className="w-full">
      <CardHeader>
        <CardTitle className="text-lg font-bold">Cảm biến khác</CardTitle>
        <CardDescription>{sensors.join(" · ")}</CardDescription>
      </CardHeader>
      <CardContent className="flex h-[250px] flex-col items-center justify-center gap-2 text-center text-muted-foreground">
        <Gauge className="size-6" aria-hidden />
        <p>Chưa kết nối cảm biến</p>
        <p className="text-sm">Số đo sẽ hiện ở đây khi thiết bị được lắp và gửi dữ liệu.</p>
      </CardContent>
    </Card>
  );
}
