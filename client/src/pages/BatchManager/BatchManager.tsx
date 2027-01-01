import { getBatchByIdAPI } from "../../services/CRUD/CRUD_API_Batch";
import { useState } from "react";
import BatchDetailModal from "./BatchDetailModal";
import AddNewBatchModal from "./AddNewBatchModal";
import { paginationBatchAPI } from "../../services/pagination_API";
import { type Batch } from "../../services/CRUD/CRUD_API_Batch";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Button } from "@/components/ui/button";
import { Search, Plus } from "lucide-react";
import { Input } from "@/components/ui/input";
import { toast } from "sonner";
import { searchBatchAPI } from "@/services/search_API";
import { usePagedList } from "@/hooks/usePagedList";
import { useSelection } from "@/hooks/useSelection";
import { TableStatus } from "@/components/table-status";
import { PaginationBar } from "@/components/pagination-bar";
import { formatDateTime, formatNumber } from "@/lib/format";
import { StatusTag } from "@/components/status-tag";
import { batchTone } from "@/lib/status";

export default function BatchManager() {
  const list = usePagedList<Batch>({
    key: "batches",
    fetchPage: paginationBatchAPI,
    search: searchBatchAPI,
    limit: 9,
    storageKey: "batch",
    // Trạng thái mẻ tính từ các bước nấu nên tải lại định kỳ.
    refetchInterval: 10_000,
  });
  const batches = list.items;
  const [selectedBatch, setSelectedBatch] = useSelection(batches);
  const [showDetailModal, setShowDetailModal] = useState(false);
  const [showAddModal, setShowAddModal] = useState(false);

  const handleGetBatchesByIdAPI = async (id: number) => {
    try {
      setSelectedBatch(await getBatchByIdAPI(id));
      setShowDetailModal(true);
    } catch {
      toast.error("Không tải được chi tiết mẻ");
    }
  };

  return (
    <>
      <BatchDetailModal
        showDetailModal={showDetailModal}
        handleClose={() => setShowDetailModal(false)}
        selectedBatch={selectedBatch}
        setSelectedBatch={setSelectedBatch}
        handleGetAllBatchesAPI={list.refresh}
        handlePaginationAPI={list.refresh}
      />

      <AddNewBatchModal
        showAddModal={showAddModal}
        handleClose={() => setShowAddModal(false)}
        handlePaginationAPI={list.refresh}
      />

      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-xl font-semibold">Danh sách mẻ</h1>
          <p className="text-muted-foreground">Theo dõi mẻ đang nấu và đã hoàn thành</p>
        </div>

        <div className="flex w-full gap-2 sm:w-auto">
          <div className="relative flex-1 sm:w-64">
            <Search className="pointer-events-none absolute left-2.5 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
            <Input
              type="text"
              placeholder="Tìm kiếm…"
              className="pl-8"
              value={list.searchTerm}
              onChange={(e) => list.setSearchTerm(e.target.value)}
              aria-label="Tìm mẻ"
            />
          </div>
          <Button
            onClick={() => setShowAddModal(true)}
          >
            <Plus className="size-4" aria-hidden />
            Thêm mẻ
          </Button>
        </div>
      </div>
      <div className="mt-4 overflow-hidden rounded-md border bg-card">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Mã mẻ</TableHead>
              <TableHead>Tên mẻ</TableHead>
              <TableHead>Trạng thái</TableHead>
              <TableHead className="text-right">
                Thể tích (lít)
              </TableHead>
              <TableHead>Công thức</TableHead>
              <TableHead className="hidden 2xl:table-cell">
                Ngày tạo
              </TableHead>
              <TableHead>Người tạo</TableHead>
              <TableHead></TableHead>
            </TableRow>
          </TableHeader>
          <TableBody className="divide-y divide-border">
            <TableStatus
              colSpan={8}
              isLoading={list.isLoading}
              isError={list.isError}
              isEmpty={batches.length === 0}
              emptyText={list.searching ? "Không tìm thấy mẻ nào khớp" : "Chưa có mẻ nào"}
              onRetry={list.retry}
            />
            {!list.isLoading && !list.isError && (
              batches.map((i) => (
                <TableRow key={i.id}>
                  <TableCell>{i.code}</TableCell>
                  <TableCell>{i.beerName}</TableCell>
                  <TableCell>
                    <StatusTag tone={batchTone(i.status)}>{i.status}</StatusTag>
                  </TableCell>
                  <TableCell className="text-right">{formatNumber(i.volume)}</TableCell>
                  <TableCell>
                    {i.recipe?.name || "Chưa có công thức nào"}
                  </TableCell>
                  <TableCell className="hidden 2xl:table-cell">
                    {i.createdAt && formatDateTime(i.createdAt)}
                  </TableCell>
                  <TableCell>
                    {i.createdBy?.username}
                  </TableCell>
                  <TableCell className="text-right">
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={() => handleGetBatchesByIdAPI(i.id)}
                    >
                      Chi tiết
                    </Button>
                  </TableCell>
                </TableRow>
              ))
            )}
          </TableBody>
        </Table>
      </div>
      {!list.searching && (
        <PaginationBar page={list.page} totalPages={list.totalPages} onChange={list.setPage} />
      )}
    </>
  );
}
