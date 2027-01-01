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
import { Search, Plus } from "lucide-react";
import { Input } from "@/components/ui/input";
import type { Supplier } from "@/services/CRUD/CRUD_API_Supplier";
import {
  getAllSuppliersAPI,
  getSupplierByIdAPI,
} from "@/services/CRUD/CRUD_API_Supplier";
import AddNewSupplier from "./AddNewSupplier";
import SupplierDetailModal from "./SupplierDetailModal";
import { useList } from "@/hooks/useList";
import { useSelection } from "@/hooks/useSelection";
import { TableStatus } from "@/components/table-status";
import { toast } from "sonner";

export default function SupplierManager() {
  const list = useList<Supplier>("suppliers", async () => (await getAllSuppliersAPI()).data);
  const suppliers = list.items;
  const [showAddNewSupplierModal, setShowAddNewSupplierModal] = useState(false);
  const [showDetailModal, setShowDetailModal] = useState(false);
  const [selectedSupplier, setSelectedSupplier] = useSelection(list.all);

  const handleGetAllSuppliersAPI = list.refresh;

  const handleGetSupplierByIdAPI = async (id: number) => {
    try {
      const data = await getSupplierByIdAPI(id);
      setSelectedSupplier(data.data);
      setShowDetailModal(true);
    } catch {
      toast.error("Không tải được chi tiết nhà cung cấp");
    }
  };
  return (
    <>
      <SupplierDetailModal
        showDetailModal={showDetailModal}
        handleClose={() => setShowDetailModal(false)}
        handleGetAllSuppliersAPI={handleGetAllSuppliersAPI}
        selectedSupplier={selectedSupplier}
      />
      <AddNewSupplier
        showAddNewSupplierModal={showAddNewSupplierModal}
        handleClose={() => setShowAddNewSupplierModal(false)}
        handleGetAllSuppliersAPI={handleGetAllSuppliersAPI}
      />

      <div className="mt-3 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <p className="text-2xl sm:text-3xl font-bold whitespace-nowrap">
          Danh sách nhà cung cấp:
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
              aria-label="Tìm nhà cung cấp"
            />
          </div>
          <Button
            onClick={() => setShowAddNewSupplierModal(true)}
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
                Tên nhà cung cấp
              </TableHead>
              <TableHead className="px-4 py-3 text-left hidden 2xl:table-cell">
                Tên liên hệ
              </TableHead>
              <TableHead className="px-4 py-3 text-left ">
                Số điện thoại
              </TableHead>
              <TableHead className="px-4 py-3 text-left hidden lg:table-cell">
                Email
              </TableHead>
              <TableHead className="px-4 py-3 text-left hidden lg:table-cell">
                Địa chỉ
              </TableHead>

              <TableHead className="px-4 py-3 text-left "></TableHead>
            </TableRow>
          </TableHeader>
          <TableBody className="divide-y divide-gray-200">
            <TableStatus
              colSpan={7}
              isLoading={list.isLoading}
              isError={list.isError}
              isEmpty={suppliers.length === 0}
              emptyText={list.searching ? "Không tìm thấy nhà cung cấp nào khớp" : "Chưa có nhà cung cấp nào"}
              onRetry={list.retry}
            />
            {!list.isLoading && !list.isError && (
              suppliers.map((i) => (
                <TableRow key={i.id}>
                  <TableCell className="px-4 py-3">{i.id}</TableCell>
                  <TableCell className="px-4 py-3">{i.name}</TableCell>
                  <TableCell className="px-4 py-3 hidden 2xl:table-cell">
                    {i.contactName}
                  </TableCell>
                  <TableCell className="px-4 py-3">{i.phone}</TableCell>
                  <TableCell className="px-4 py-3 hidden lg:table-cell">
                    {i.email}
                  </TableCell>
                  <TableCell className="px-4 py-3 hidden lg:table-cell">
                    {i.address}
                  </TableCell>
                  <TableCell className="px-4 py-3">
                    <Button
                      title="Xem chi tiết nguyên liệu"
                      variant="outline"
                      onClick={() => handleGetSupplierByIdAPI(i.id ? i.id : 0)}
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
        - - - Danh sách nhà cung cấp - - -
      </div>
    </>
  );
}
