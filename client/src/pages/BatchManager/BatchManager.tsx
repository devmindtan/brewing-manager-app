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
import { Separator } from "@/components/ui/separator";
import { Button } from "@/components/ui/button";
import { Search, Plus } from "lucide-react";
import { Input } from "@/components/ui/input";
import { toast } from "sonner";
import { searchBatchAPI } from "@/services/search_API";
import { usePagedList } from "@/hooks/usePagedList";
import { useSelection } from "@/hooks/useSelection";
import { TableStatus } from "@/components/table-status";
import { PaginationBar } from "@/components/pagination-bar";
import { formatDateTime } from "@/lib/format";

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

      <div className="mt-3 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <p className="text-2xl sm:text-3xl font-bold whitespace-nowrap">
          Danh sách mẻ:
        </p>

        <div className="relative w-full sm:w-72 flex gap-3">
          <div>
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <Input
              type="text"
              placeholder="Tìm kiếm..."
              className="pl-9"
              value={list.searchTerm}
              onChange={(e) => list.setSearchTerm(e.target.value)}
              aria-label="Tìm mẻ"
            />
          </div>
          <Button
            onClick={() => setShowAddModal(true)}
            title="Thêm mẻ mới"
            className="flex items-center gap-2 px-4 py-2 bg-primary text-white hover:bg-primary/90 transition"
          >
            <Plus className="size-4" />
            <span className="hidden sm:inline">Thêm</span>
          </Button>
        </div>
      </div>

      <Separator className="my-2" />
      <div className="bg-white text-base rounded-2xl shadow-md border border-gray-200 overflow-hidden my-3">
        <Table className="table-auto w-full text-base ">
          <TableHeader className="bg-gray-100 text-gray-800">
            <TableRow>
              <TableHead className="px-4 py-3 text-left">Mã mẻ</TableHead>
              <TableHead className="px-4 py-3 text-left">Tên mẻ</TableHead>
              <TableHead className="px-4 py-3 text-left">Trạng thái</TableHead>
              <TableHead className="px-4 py-3 text-left">
                Thể tích (lít)
              </TableHead>
              <TableHead className="px-4 py-3 text-left">Công thức</TableHead>
              <TableHead className="px-4 py-3 text-left hidden 2xl:table-cell">
                Ngày tạo
              </TableHead>
              <TableHead className="px-4 py-3 text-left">Người tạo</TableHead>
              <TableHead className="px-4 py-3 text-left"></TableHead>
            </TableRow>
          </TableHeader>
          <TableBody className="divide-y divide-gray-200">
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
                  <TableCell className="px-4 py-3">{i.code}</TableCell>
                  <TableCell className="px-4 py-3">{i.beerName}</TableCell>
                  <TableCell className="px-4 py-3">{i.status}</TableCell>
                  <TableCell className="px-4 py-3">{i.volume}</TableCell>
                  <TableCell className="px-4 py-3">
                    {i.recipe?.name || "Chưa có công thức nào"}
                  </TableCell>
                  <TableCell className="px-4 py-3 hidden 2xl:table-cell">
                    {i.createdAt && formatDateTime(i.createdAt)}
                  </TableCell>
                  <TableCell className="px-4 py-3">
                    {i.createdBy?.username}
                  </TableCell>
                  <TableCell className="px-4 py-3">
                    <Button
                      title="Xem chi tiết mẻ"
                      variant="outline"
                      onClick={() => handleGetBatchesByIdAPI(i.id)}
                      style={{ padding: "5px 10px", fontSize: "14px" }}
                    >
                      📋 <span className="hidden sm:inline">Chi tiết</span>
                    </Button>
                  </TableCell>
                </TableRow>
              ))
            )}
          </TableBody>
        </Table>
      </div>
      <div className="text-center text-sm text-gray-500  mt-5">
        - - - Danh sách mẻ - - -
      </div>
      {!list.searching && (
        <PaginationBar page={list.page} totalPages={list.totalPages} onChange={list.setPage} />
      )}
    </>
  );
}
