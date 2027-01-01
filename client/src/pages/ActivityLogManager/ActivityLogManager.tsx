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
import { Button } from "@/components/ui/button";
import { paginationActivityLogAPI } from "@/services/pagination_API";
import ActivityLogDetailModal from "./ActivityLogDetailModal";
import { getActivityLogByIdAPI } from "../../services/CRUD/CRUD_API_ActivityLog";
import { usePagedList } from "@/hooks/usePagedList";
import { TableStatus } from "@/components/table-status";
import { PaginationBar } from "@/components/pagination-bar";
import { toast } from "sonner";
import { StatusTag } from "@/components/status-tag";
import { actionInfo, entityLabel } from "@/lib/status";
import { formatDateTime } from "@/lib/format";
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

      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-xl font-semibold">Nhật kí hoạt động</h1>
          <p className="text-muted-foreground">Thao tác thêm, sửa, xoá của mọi người dùng</p>
        </div>

      </div>
      <div className="mt-4 overflow-hidden rounded-md border bg-card">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead className="w-44">Thời gian</TableHead>
              <TableHead className="w-24">Thao tác</TableHead>
              <TableHead className="w-36">Đối tượng</TableHead>
              <TableHead>Mô tả</TableHead>
              <TableHead className="w-24" />
            </TableRow>
          </TableHeader>
          <TableBody className="divide-y divide-border">
            <TableStatus
              colSpan={5}
              isLoading={list.isLoading}
              isError={list.isError}
              isEmpty={activityLogs.length === 0}
              emptyText="Chưa có hoạt động nào"
              onRetry={list.retry}
            />
            {!list.isLoading && !list.isError && activityLogs.map((e) => {
              return (
                <TableRow key={e.id}>
                  <TableCell className="text-muted-foreground">
                    {e.timestamp && formatDateTime(e.timestamp)}
                  </TableCell>
                  <TableCell>
                    <StatusTag tone={actionInfo(e.action).tone}>
                      {actionInfo(e.action).label}
                    </StatusTag>
                  </TableCell>
                  <TableCell>
                    {entityLabel(e.entity)} #{e.entityId}
                  </TableCell>
                  <TableCell className="max-w-0 w-full">
                    <span className="block truncate" title={e.description}>
                      {e.description}
                    </span>
                  </TableCell>
                  <TableCell className="text-right">
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={() => handleGetActivityLogByIdAPI(e.id)}
                    >
                      Chi tiết
                    </Button>
                  </TableCell>
                </TableRow>
              );
            })}
          </TableBody>
        </Table>
      </div>
      <PaginationBar page={list.page} totalPages={list.totalPages} onChange={list.setPage} />
    </>
  );
}
