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

      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-xl font-semibold">Danh sách nhà cung cấp</h1>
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
              aria-label="Tìm nhà cung cấp"
            />
          </div>
          <Button
            onClick={() => setShowAddNewSupplierModal(true)}
          >
            <Plus className="size-4" aria-hidden />
            Thêm nhà cung cấp
          </Button>
        </div>
      </div>
      <div className="mt-4 overflow-hidden rounded-md border bg-card">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>ID</TableHead>
              <TableHead>
                Tên nhà cung cấp
              </TableHead>
              <TableHead className="hidden 2xl:table-cell">
                Tên liên hệ
              </TableHead>
              <TableHead>
                Số điện thoại
              </TableHead>
              <TableHead className="hidden lg:table-cell">
                Email
              </TableHead>
              <TableHead className="hidden lg:table-cell">
                Địa chỉ
              </TableHead>

              <TableHead></TableHead>
            </TableRow>
          </TableHeader>
          <TableBody className="divide-y divide-border">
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
                  <TableCell>{i.id}</TableCell>
                  <TableCell>{i.name}</TableCell>
                  <TableCell className="hidden 2xl:table-cell">
                    {i.contactName}
                  </TableCell>
                  <TableCell>{i.phone}</TableCell>
                  <TableCell className="hidden lg:table-cell">
                    {i.email}
                  </TableCell>
                  <TableCell className="hidden lg:table-cell">
                    {i.address}
                  </TableCell>
                  <TableCell className="text-right">
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={() => handleGetSupplierByIdAPI(i.id ? i.id : 0)}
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
