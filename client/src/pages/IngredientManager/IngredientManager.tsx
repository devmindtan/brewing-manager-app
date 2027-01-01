import { useState } from "react";
import { getIngredientByIdAPI } from "../../services/CRUD/CRUD_API_Ingredient";
import IngredientDetailModal from "./IngredientDetailModal";
import { getIngredientIcon, getBadgeClass } from "./IngredientUtils";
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

import { Separator } from "@/components/ui/separator";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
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
        getIngredientIcon={getIngredientIcon}
        handleGetAllIngredientsAPI={list.refresh}
        handlePaginationAPI={list.refresh}
      />

      <div className="mt-3 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <p className="text-2xl sm:text-3xl font-bold whitespace-nowrap">
          Kho nguyên liệu:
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
              aria-label="Tìm nguyên liệu"
            />
          </div>
          <Button
            onClick={() => setShowAddIngredientModal(true)}
            title="Thêm nguyên liệu mới"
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
              <TableHead className="px-4 py-3 text-left">ID</TableHead>
              <TableHead className="px-4 py-3 text-left">
                Tên nguyên liệu
              </TableHead>
              <TableHead className="px-4 py-3 text-left hidden 2xl:table-cell">
                Loại
              </TableHead>
              <TableHead className="px-4 py-3 text-left">
                Số lượng tồn
              </TableHead>
              <TableHead className="px-4 py-3 text-left hidden lg:table-cell">
                Đơn vị
              </TableHead>
              <TableHead className="px-4 py-3 text-left ">
                Giá nhập (VNĐ/1)
              </TableHead>
              <TableHead className="px-4 py-3 text-left hidden lg:table-cell">
                Trạng thái
              </TableHead>
              <TableHead className="px-4 py-3 text-left hidden 2xl:table-cell">
                Ngày nhập kho gần nhất
              </TableHead>
              <TableHead
                className="px-4 py-3 text-left"
                style={{ width: "5%" }}
              ></TableHead>
            </TableRow>
          </TableHeader>
          <TableBody className="divide-y divide-gray-200">
            <TableStatus
              colSpan={9}
              isLoading={list.isLoading}
              isError={list.isError}
              isEmpty={ingredients.length === 0}
              emptyText={list.searching ? "Không tìm thấy nguyên liệu nào khớp" : "Chưa có nguyên liệu nào"}
              onRetry={list.retry}
            />
            {!list.isLoading && !list.isError && (
              ingredients.map((i, idx) => (
                <TableRow key={i.id}>
                  <TableCell className="px-4 py-3">{i.id}</TableCell>
                  <TableCell className="px-4 py-3">{i.name}</TableCell>
                  <TableCell className="px-4 py-3 hidden 2xl:table-cell">
                    {getIngredientIcon(i.type)}
                    {i.type}
                  </TableCell>
                  <TableCell className="px-4 py-3">
                    {Number(i.quantity).toFixed(2)}
                  </TableCell>
                  <TableCell className="px-4 py-3 hidden lg:table-cell">
                    {i.unit}
                  </TableCell>
                  <TableCell className="px-4 py-3">
                    {i.cost?.toFixed(2) || "Chưa có"}
                  </TableCell>
                  <TableCell className="px-4 py-3 hidden lg:table-cell">
                    <Badge
                      className={`me-1 ${getBadgeClass(i.status)}`}
                      key={idx}
                    >
                      {i.status}
                    </Badge>
                  </TableCell>

                  <TableCell className="px-4 py-3 hidden 2xl:table-cell">
                    {i.lastImportDate &&
                      new Date(i.lastImportDate).toLocaleString("vi-VN", {
                        timeZone: "Asia/Ho_Chi_Minh",
                        hour12: false,
                        day: "2-digit",
                        month: "2-digit",
                        year: "numeric",
                        hour: "2-digit",
                        minute: "2-digit",
                      })}
                  </TableCell>

                  <TableCell className="px-4 py-3 flex gap-2">
                    <Button
                      title="Xem chi tiết nguyên liệu"
                      variant="outline"
                      onClick={() => handleGetIngredientByIdAPI(i.id)}
                      style={{ padding: "5px 10px", fontSize: "14px" }}
                    >
                      📋 <span className="hidden sm:inline">Chi tiết</span>
                    </Button>
                    <Button
                      variant="outline"
                      onClick={() => handleSelectIngredientToImport(i.id)}
                      title="Thêm nguyên liệu mới"
                      className=""
                    >
                      <Plus className="size-4" />
                      <span className="hidden sm:inline">Nhập kho</span>
                    </Button>
                  </TableCell>
                </TableRow>
              ))
            )}
          </TableBody>
        </Table>
      </div>
      <div className="text-center text-sm text-gray-500  mt-5">
        - - - Kho nguyên liệu - - -
      </div>

      {!list.searching && (
        <PaginationBar page={list.page} totalPages={list.totalPages} onChange={list.setPage} />
      )}
    </div>
  );
}
