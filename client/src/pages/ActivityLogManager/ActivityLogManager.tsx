import { useState } from "react";
import type { ActivityLog } from "../../services/CRUD/CRUD_API_ActivityLog";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Separator } from "@/components/ui/separator";
import { Button } from "@/components/ui/button";
import { paginationActivityLogAPI } from "@/services/pagination_API";
import ActivityLogDetailModal from "./ActivityLogDetailModal";
import { getActivityLogByIdAPI } from "../../services/CRUD/CRUD_API_ActivityLog";
import { usePagedList } from "@/hooks/usePagedList";
import { TableStatus } from "@/components/table-status";
import { PaginationBar } from "@/components/pagination-bar";
import { toast } from "sonner";
export default function ActivityLogManager() {
  const list = usePagedList<ActivityLog>({
    key: "activity-logs",
    fetchPage: paginationActivityLogAPI,
    limit: 9,
    storageKey: "activity_log",
  });
  const activityLogs = list.items;
  const [selectedActivityLog, setSelectedActivityLog] =
    useState<ActivityLog | null>(null);
  const [showDetailModal, setShowDetailModal] = useState(false);

  const handleGetActivityLogByIdAPI = async (id: number) => {
    try {
      setSelectedActivityLog(await getActivityLogByIdAPI(id));
      setShowDetailModal(true);
    } catch {
      toast.error("Không tải được chi tiết nhật ký");
    }
  };

  return (
    <>
      <ActivityLogDetailModal
        showDetailModal={showDetailModal}
        handleClose={() => setShowDetailModal(false)}
        selectedActivityLog={selectedActivityLog}
      />

      <div className="mt-3 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <p className="text-2xl sm:text-3xl font-bold whitespace-nowrap">
          Nhật kí hoạt động:
        </p>

      </div>

      <Separator className="my-3" />
      <div className="bg-white text-base rounded-2xl shadow-md border border-gray-200 overflow-hidden">
        <Table className="text-base">
          <TableHeader className="bg-gray-100 text-gray-800">
            <TableRow>
              <TableHead
                className="px-4 py-3 text-left"
                style={{ width: "5%" }}
              >
                ID
              </TableHead>
              <TableHead
                className="px-4 py-3 text-left"
                style={{ width: "5%" }}
              >
                Mã công thức
              </TableHead>
              <TableHead
                className="px-4 py-3 text-left"
                style={{ width: "5%" }}
              >
                Bảng
              </TableHead>
              <TableHead
                className="px-4 py-3 text-left"
                style={{ width: "5%" }}
              >
                Mô tả
              </TableHead>
              <TableHead
                className="px-4 py-3 text-left"
                style={{ width: "5%" }}
              >
                Ngày thực hiện
              </TableHead>
            </TableRow>
          </TableHeader>
          <TableBody className="divide-y divide-gray-200">
            <TableStatus
              colSpan={5}
              isLoading={list.isLoading}
              isError={list.isError}
              isEmpty={activityLogs.length === 0}
              emptyText="Chưa có hoạt động nào"
              onRetry={list.retry}
            />
            {!list.isLoading && !list.isError && activityLogs.map((e, idx) => {
              return (
                <TableRow key={idx}>
                  <TableCell className="px-4 py-3">{e.id}</TableCell>
                  <TableCell className="px-4 py-3">{e.entityId}</TableCell>
                  <TableCell className="px-4 py-3">{e.entity}</TableCell>
                  <TableCell className="px-4 py-3">
                    <Button
                      variant={"outline"}
                      onClick={() => handleGetActivityLogByIdAPI(e.id)}
                    >
                      Xem chi tiết
                    </Button>
                  </TableCell>
                  <TableCell className="px-4 py-3">
                    {e.timestamp &&
                      new Date(e.timestamp).toLocaleString("vi-VN", {
                        timeZone: "Asia/Ho_Chi_Minh",
                        hour12: false,
                        day: "2-digit",
                        month: "2-digit",
                        year: "numeric",
                        hour: "2-digit",
                        minute: "2-digit",
                      })}
                  </TableCell>
                </TableRow>
              );
            })}
          </TableBody>
        </Table>
      </div>
      <div className="text-center text-sm text-gray-500  mt-5">
        - - - Nhật kí hoạt động - - -
      </div>
      <PaginationBar page={list.page} totalPages={list.totalPages} onChange={list.setPage} />
    </>
  );
}
