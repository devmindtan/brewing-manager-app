import {
  getAllUsersAPI,
  getUserByIdAPI,
  type User,
} from "@/services/CRUD/CRUD_API_User";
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
import AddNewUserModal from "./AddNewUserModal";
import UserDetailModal from "./UserDetailModal";
import { useList } from "@/hooks/useList";
import { useSelection } from "@/hooks/useSelection";
import { TableStatus } from "@/components/table-status";
import { toast } from "sonner";
export default function UserManager() {
  const list = useList<User>("users", async () => (await getAllUsersAPI()).data);
  const users = list.items;
  const [showAddNewUserModal, setShowAddNewUserModal] = useState(false);
  const [showDetailModal, setShowDetailModal] = useState(false);
  const [selectedUser, setSelectedUser] = useSelection(list.all);

  const handleGetAllUserAPI = list.refresh;

  const handleGetUserByIdAPI = async (id: number) => {
    try {
      const data = await getUserByIdAPI(id);
      setSelectedUser(data.data);
      setShowDetailModal(true);
    } catch {
      toast.error("Không tải được chi tiết người dùng");
    }
  };
  return (
    <>
      <AddNewUserModal
        showAddNewUserModal={showAddNewUserModal}
        handleClose={() => setShowAddNewUserModal(false)}
        handleGetAllUserAPI={handleGetAllUserAPI}
      />
      <UserDetailModal
        selectedUser={selectedUser}
        handleClose={() => setShowDetailModal(false)}
        showDetailModal={showDetailModal}
        handleGetAllUserAPI={handleGetAllUserAPI}
        setSelectedUser={setSelectedUser}
      />

      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-xl font-semibold">Danh sách người dùng</h1>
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
              aria-label="Tìm người dùng"
            />
          </div>
          <Button
            onClick={() => setShowAddNewUserModal(true)}
          >
            <Plus className="size-4" aria-hidden />
            Thêm người dùng
          </Button>
        </div>
      </div>
      <div className="mt-4 overflow-hidden rounded-md border bg-card">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>ID</TableHead>
              <TableHead>
                Tên người dùng
              </TableHead>
              <TableHead className="hidden 2xl:table-cell">
                Vai trò
              </TableHead>
              <TableHead>
                Số điện thoại
              </TableHead>
              <TableHead className="hidden lg:table-cell">
                Chi nhánh
              </TableHead>
              <TableHead className="hidden lg:table-cell">
                Ngày tạo
              </TableHead>
              <TableHead className="hidden 2xl:table-cell">
                Ngày cập nhật
              </TableHead>
              <TableHead></TableHead>
            </TableRow>
          </TableHeader>
          <TableBody className="divide-y divide-border">
            <TableStatus
              colSpan={8}
              isLoading={list.isLoading}
              isError={list.isError}
              isEmpty={users.length === 0}
              emptyText={list.searching ? "Không tìm thấy người dùng nào khớp" : "Chưa có người dùng nào"}
              onRetry={list.retry}
            />
            {!list.isLoading && !list.isError && (
              users.map((i) => (
                <TableRow key={i.id}>
                  <TableCell>{i.id}</TableCell>
                  <TableCell>{i.username}</TableCell>
                  <TableCell className="hidden 2xl:table-cell">
                    {i.role}
                  </TableCell>
                  <TableCell>{i.phone}</TableCell>
                  <TableCell className="hidden lg:table-cell">
                    {i.branch}
                  </TableCell>
                  <TableCell className="hidden lg:table-cell">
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
                  <TableCell className="hidden 2xl:table-cell">
                    {i.updatedAt &&
                      new Date(i.updatedAt).toLocaleString("vi-VN", {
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
                      onClick={() => handleGetUserByIdAPI(i.id ? i.id : 0)}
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
