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
import { Search, Plus } from "lucide-react";
import { Input } from "@/components/ui/input";
import {
  getAllProductsAPI,
  getProductByIdAPI,
  type Product,
} from "@/services/CRUD/CRUD_API_Product";
import ProductDetailModal from "./ProductDetailModal";
import AddNewProductModal from "./AddNewProductModal";
import { useList } from "@/hooks/useList";
import { useSelection } from "@/hooks/useSelection";
import { TableStatus } from "@/components/table-status";
import { toast } from "sonner";

export default function ProductManager() {
  const list = useList<Product>("products", async () => (await getAllProductsAPI()).data);
  const products = list.items;
  const [showAddNewProductModal, setShowAddNewProductModal] = useState(false);
  const [showDetailModal, setShowDetailModal] = useState(false);
  const [selectedProduct, setSelectedProduct] = useSelection(list.all);



  const handleGetAllProductsAPI = list.refresh;

  const handleGetProductByIdAPI = async (id: number) => {
    try {
      const data = await getProductByIdAPI(id);
      setSelectedProduct(data.data);
      setShowDetailModal(true);
    } catch {
      toast.error("Không tải được chi tiết sản phẩm");
    }
  };

  return (
    <>
      <AddNewProductModal
        showAddNewProductModal={showAddNewProductModal}
        handleClose={() => setShowAddNewProductModal(false)}
        selectedProduct={selectedProduct}
        handleGetAllProductsAPI={handleGetAllProductsAPI}
      />
      <ProductDetailModal
        showDetailModal={showDetailModal}
        handleClose={() => setShowDetailModal(false)}
        selectedProduct={selectedProduct}
        handleGetAllProductsAPI={handleGetAllProductsAPI}
      />
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-xl font-semibold">Danh mục sản phẩm</h1>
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
              aria-label="Tìm loại sản phẩm"
            />
          </div>
          <Button
            onClick={() => setShowAddNewProductModal(true)}
          >
            <Plus className="size-4" aria-hidden />
            Thêm sản phẩm
          </Button>
        </div>
      </div>

      <div className="mt-4 overflow-hidden rounded-md border bg-card">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>ID</TableHead>
              <TableHead>
                Tên loại bia
              </TableHead>
              <TableHead className="hidden 2xl:table-cell">
                Thể tích (ml/lít)
              </TableHead>
              <TableHead>Đơn vị</TableHead>
              <TableHead className="hidden lg:table-cell">
                Mô tả
              </TableHead>
              <TableHead>Ngày tạo</TableHead>
              <TableHead></TableHead>
            </TableRow>
          </TableHeader>
          <TableBody className="divide-y divide-border">
            <TableStatus
              colSpan={7}
              isLoading={list.isLoading}
              isError={list.isError}
              isEmpty={products.length === 0}
              emptyText={list.searching ? "Không tìm thấy loại sản phẩm nào khớp" : "Chưa có loại sản phẩm nào"}
              onRetry={list.retry}
            />
            {!list.isLoading && !list.isError && (
              products.map((i) => (
                <TableRow key={i.id}>
                  <TableCell>{i.id}</TableCell>
                  <TableCell>{i.name}</TableCell>
                  <TableCell className="hidden 2xl:table-cell">
                    {i.volume}
                  </TableCell>
                  <TableCell>{i.unitType}</TableCell>
                  <TableCell>{i.description}</TableCell>
                  <TableCell className="hidden 2xl:table-cell">
                    {i.createdAt &&
                      new Date(i.createdAt).toLocaleString("vi-VN", {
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
                      onClick={() => handleGetProductByIdAPI(i.id ?? 0)}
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
