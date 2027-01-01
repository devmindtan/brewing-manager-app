import { Settings } from "lucide-react";
import {
  Card,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

export default function SettingManager() {
  return (
    <div className="space-y-4">
      <h1 className="text-xl font-semibold">Cài đặt</h1>
      <Card>
        <CardHeader className="items-center text-center">
          <Settings className="size-8 text-muted-foreground" aria-hidden />
          <CardTitle>Tính năng đang được phát triển</CardTitle>
          <CardDescription>
            Trang cài đặt hệ thống sẽ có trong phiên bản sau.
          </CardDescription>
        </CardHeader>
      </Card>
    </div>
  );
}
