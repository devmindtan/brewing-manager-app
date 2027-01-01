import { useState } from "react";
import { getIngredientByIdAPI } from "../../services/CRUD/CRUD_API_Ingredient";
import IngredientDetailModal from "./IngredientDetailModal";
import { AddNewIngredient } from "./AddNewIngredient";
import { paginationIngredientAPI } from "../../services/pagination_API";
import { type Ingredient } from "../../services/CRUD/CRUD_API_Ingredient";
import { ImportIngredient } from "./ImportIngredient/ImportIngredient";
import { searchIngredientAPI } from "@/services/search_API";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";

import { Button } from "@/components/ui/button";
import { StatusTag } from "@/components/status-tag";
import { stockTone } from "@/lib/status";
import { formatDateTime, formatMoney, formatNumber } from "@/lib/format";
import { Search, Plus } from "lucide-react";
import { Input } from "@/components/ui/input";
import { toast } from "sonner";
import { usePagedList } from "@/hooks/usePagedList";
import { useSelection } from "@/hooks/useSelection";
import { TableStatus } from "@/components/table-status";
import { PaginationBar } from "@/components/pagination-bar";

export default function IngredientManager() {
  const list = usePagedList<Ingredient>({
    key: "ingredients",
    fetchPage: paginationIngredientAPI,
    search: searchIngredientAPI,
    limit: 10,
    storageKey: "ingredient",
  });
  const ingredients = list.items;
  const [selectedIngredient, setSelectedIngredient] = useSelection(ingredients);
  const [showDetailModal, setShowDetailModal] = useState(false);
  const [showAddIngredientModal, setShowAddIngredientModal] = useState(false);
  const [showImportIngredientModal, setShowImportIngredientModal] =
    useState(false);

  const openIngredient = async (id: number, open: (v: boolean) => void) => {
    try {
      setSelectedIngredient(await getIngredientByIdAPI(id));
      open(true);
    } catch {
      toast.error("Không tải được chi tiết nguyên liệu");
    }
  };
  const handleGetIngredientByIdAPI = (id: number) =>
    openIngredient(id, setShowDetailModal);
  const handleSelectIngredientToImport = (id: number) =>
    openIngredient(id, setShowImportIngredientModal);

  return (
    <div className="">
      <ImportIngredient
        showImportIngredientModal={showImportIngredientModal}
        handleClose={() => setShowImportIngredientModal(false)}
        selectedIngredient={selectedIngredient}
        handlePaginationAPI={list.refresh}
      />
      <AddNewIngredient
        showAddIngredientModal={showAddIngredientModal}
        handleClose={() => setShowAddIngredientModal(false)}
        handlePaginationAPI={list.refresh}
      />

      <IngredientDetailModal
        showDetailModal={showDetailModal}
        setShowDetailModal={setShowDetailModal}
        handleClose={() => setShowDetailModal(false)}
        selectedIngredient={selectedIngredient}
        handleGetAllIngredientsAPI={list.refresh}
        handlePaginationAPI={list.refresh}
      />

      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-xl font-semibold">Kho nguyên liệu</h1>
          <p className="text-muted-foreground">Tồn kho, giá nhập và mức cảnh báo</p>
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
              aria-label="Tìm nguyên liệu"
            />
          </div>
          <Button
            onClick={() => setShowAddIngredientModal(true)}
          >
            <Plus className="size-4" aria-hidden />
            Thêm nguyên liệu
          </Button>
        </div>
      </div>

      <div className="mt-4 overflow-hidden rounded-md border bg-card">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>ID</TableHead>
              <TableHead>
                Tên nguyên liệu
              </TableHead>
              <TableHead className="hidden 2xl:table-cell">
                Loại
              </TableHead>
              <TableHead className="text-right">
                Số lượng tồn
              </TableHead>
              <TableHead className="hidden lg:table-cell">
                Đơn vị
              </TableHead>
              <TableHead className="text-right">
                Giá nhập (VNĐ)
              </TableHead>
              <TableHead className="hidden lg:table-cell">
                Trạng thái
              </TableHead>
              <TableHead className="hidden 2xl:table-cell">
                Ngày nhập kho gần nhất
              </TableHead>
              <TableHead
               
                style={{ width: "5%" }}
              ></TableHead>
            </TableRow>
          </TableHeader>
          <TableBody className="divide-y divide-border">
            <TableStatus
              colSpan={9}
              isLoading={list.isLoading}
              isError={list.isError}
              isEmpty={ingredients.length === 0}
              emptyText={list.searching ? "Không tìm thấy nguyên liệu nào khớp" : "Chưa có nguyên liệu nào"}
              onRetry={list.retry}
            />
            {!list.isLoading && !list.isError && (
              ingredients.map((i) => (
                <TableRow key={i.id}>
                  <TableCell>{i.id}</TableCell>
                  <TableCell>{i.name}</TableCell>
                  <TableCell className="hidden 2xl:table-cell">
                    {i.type}
                  </TableCell>
                  <TableCell className="text-right">
                    {formatNumber(i.quantity)}
                  </TableCell>
                  <TableCell className="hidden lg:table-cell">
                    {i.unit}
                  </TableCell>
                  <TableCell className="text-right">
                    {i.cost ? formatMoney(i.cost) : "—"}
                  </TableCell>
                  <TableCell className="hidden lg:table-cell">
                    <StatusTag tone={stockTone(i.status)}>{i.status}</StatusTag>
                  </TableCell>

                  <TableCell className="hidden 2xl:table-cell">
                    {i.lastImportDate && formatDateTime(i.lastImportDate)}
                  </TableCell>

                  <TableCell className="text-right">
                    <div className="flex justify-end gap-1">
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={() => handleSelectIngredientToImport(i.id)}
                      >
                        Nhập kho
                      </Button>
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={() => handleGetIngredientByIdAPI(i.id)}
                      >
                        Chi tiết
                      </Button>
                    </div>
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
    </div>
  );
}
