import { useState } from "react";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";

import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Search, Plus } from "lucide-react";
import { Input } from "@/components/ui/input";
import {
  type BeerProduct,
  getAllBeerProductsAPI,
  getBeerProductByIdAPI,
  BeerProductStatusMapToUI,
  BeerProductStatusDB,
} from "@/services/CRUD/CRUD_API_BeerProduct";
import BeerProductDetailModal from "./BeerProductDetailModal";
import AddNewBeerProductModal from "./AddNewBeerProductModal";
import { useList } from "@/hooks/useList";
import { useSelection } from "@/hooks/useSelection";
import { TableStatus } from "@/components/table-status";
import { toast } from "sonner";

export default function BeerProductManager() {
  const list = useList<BeerProduct>("beer-products", async () => (await getAllBeerProductsAPI()).data);
  const beerProducts = list.items;
  const [showAddNewBeerProductModal, setShowAddNewBeerProductModal] =
    useState(false);
  const [showDetailModal, setShowDetailModal] = useState(false);
  const [selectedBeerProduct, setSelectedBeerProduct] = useSelection(list.all);


  const handleGetAllBeerProductsAPI = list.refresh;

  const handleGetBeerProductByIdAPI = async (id: number) => {
    try {
      const data = await getBeerProductByIdAPI(id);
      setSelectedBeerProduct(data.data);
      setShowDetailModal(true);
    } catch {
      toast.error("Không tải được chi tiết lô thành phẩm");
    }
  };

  return (
    <>
      <AddNewBeerProductModal
        showAddNewBeerProductModal={showAddNewBeerProductModal}
        handleClose={() => setShowAddNewBeerProductModal(false)}
        handleGetAllBeerProductsAPI={handleGetAllBeerProductsAPI}
      />

      <BeerProductDetailModal
        showDetailModal={showDetailModal}
        handleClose={() => setShowDetailModal(false)}
        selectedBeerProduct={selectedBeerProduct}
        handleGetAllBeerProductsAPI={handleGetAllBeerProductsAPI}
      />
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-xl font-semibold">Danh sách lô thành phẩm</h1>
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
              aria-label="Tìm lô thành phẩm"
            />
          </div>
          <Button
            onClick={() => setShowAddNewBeerProductModal(true)}
          >
            <Plus className="size-4" aria-hidden />
            Thêm lô
          </Button>
        </div>
      </div>

      <div className="mt-4 overflow-hidden rounded-md border bg-card">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>ID</TableHead>
              <TableHead>Mã lô</TableHead>
              <TableHead>Số lượng</TableHead>
              <TableHead>Đơn vị</TableHead>
              <TableHead>Trạng thái</TableHead>
              <TableHead>
                Ngày sản xuất
              </TableHead>
              <TableHead></TableHead>
            </TableRow>
          </TableHeader>
          <TableBody className="divide-y divide-border">
            <TableStatus
              colSpan={7}
              isLoading={list.isLoading}
              isError={list.isError}
              isEmpty={beerProducts.length === 0}
              emptyText={list.searching ? "Không tìm thấy lô thành phẩm nào khớp" : "Chưa có lô thành phẩm nào"}
              onRetry={list.retry}
            />
            {!list.isLoading && !list.isError && (
              beerProducts.map((i, idx) => (
                <TableRow key={i.id}>
                  <TableCell>{i.id}</TableCell>
                  <TableCell>{i.code}</TableCell>
                  <TableCell>{i.quantity}</TableCell>
                  <TableCell>
                    {i.product?.unitType}
                  </TableCell>
                  <TableCell className="hidden lg:table-cell">
                    <Badge key={idx}>
                      {
                        BeerProductStatusMapToUI[
                          i.status as BeerProductStatusDB
                        ]
                      }
                    </Badge>
                  </TableCell>
                  <TableCell className="hidden lg:table-cell">
                    {i.productionDate &&
                      new Date(i.productionDate).toLocaleString("vi-VN", {
                        timeZone: "Asia/Ho_Chi_Minh",
                        hour12: false,
                        day: "2-digit",
                        month: "2-digit",
                        year: "numeric",
                        hour: "2-digit",
                        minute: "2-digit",
                      })}
                  </TableCell>

                  <TableCell className="text-right">
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={() => handleGetBeerProductByIdAPI(i.id ?? 0)}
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
    </>
  );
}
