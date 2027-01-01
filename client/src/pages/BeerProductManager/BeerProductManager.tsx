import { useState } from "react";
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
      <div className="mt-3 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <p className="text-2xl sm:text-3xl font-bold whitespace-nowrap">
          Danh sách lô thành phẩm:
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
              aria-label="Tìm lô thành phẩm"
            />
          </div>
          <Button
            onClick={() => setShowAddNewBeerProductModal(true)}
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
              <TableHead className="px-4 py-3 text-left">Mã lô</TableHead>
              <TableHead className="px-4 py-3 text-left ">Số lượng</TableHead>
              <TableHead className="px-4 py-3 text-left">Đơn vị</TableHead>
              <TableHead className="px-4 py-3 text-left ">Trạng thái</TableHead>
              <TableHead className="px-4 py-3 text-left ">
                Ngày sản xuất
              </TableHead>
              <TableHead className="px-4 py-3 text-left"></TableHead>
            </TableRow>
          </TableHeader>
          <TableBody className="divide-y divide-gray-200">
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
                  <TableCell className="px-4 py-3">{i.id}</TableCell>
                  <TableCell className="px-4 py-3">{i.code}</TableCell>
                  <TableCell className="px-4 py-3">{i.quantity}</TableCell>
                  <TableCell className="px-4 py-3">
                    {i.product?.unitType}
                  </TableCell>
                  <TableCell className="px-4 py-3 hidden lg:table-cell">
                    <Badge key={idx}>
                      {
                        BeerProductStatusMapToUI[
                          i.status as BeerProductStatusDB
                        ]
                      }
                    </Badge>
                  </TableCell>
                  <TableCell className="px-4 py-3 hidden lg:table-cell">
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

                  <TableCell className="px-4 py-3">
                    <Button
                      title="Xem chi tiết nguyên liệu"
                      variant="outline"
                      onClick={() => handleGetBeerProductByIdAPI(i.id ?? 0)}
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
        - - - Danh sách lô thành phẩm - - -
      </div>
    </>
  );
}
