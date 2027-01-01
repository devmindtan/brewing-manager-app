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

import { Separator } from "@/components/ui/separator";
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

      <div className="mt-3 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <p className="text-2xl sm:text-3xl font-bold whitespace-nowrap">
          Danh sách người dùng:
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
              aria-label="Tìm người dùng"
            />
          </div>
          <Button
            onClick={() => setShowAddNewUserModal(true)}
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
                Tên người dùng
              </TableHead>
              <TableHead className="px-4 py-3 text-left hidden 2xl:table-cell">
                Vai trò
              </TableHead>
              <TableHead className="px-4 py-3 text-left ">
                Số điện thoại
              </TableHead>
              <TableHead className="px-4 py-3 text-left hidden lg:table-cell">
                Chi nhánh
              </TableHead>
              <TableHead className="px-4 py-3 text-left hidden lg:table-cell">
                Ngày tạo
              </TableHead>
              <TableHead className="px-4 py-3 text-left hidden 2xl:table-cell">
                Ngày cập nhật
              </TableHead>
              <TableHead className="px-4 py-3 text-left "></TableHead>
            </TableRow>
          </TableHeader>
          <TableBody className="divide-y divide-gray-200">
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
                  <TableCell className="px-4 py-3">{i.id}</TableCell>
                  <TableCell className="px-4 py-3">{i.username}</TableCell>
                  <TableCell className="px-4 py-3 hidden 2xl:table-cell">
                    {i.role}
                  </TableCell>
                  <TableCell className="px-4 py-3">{i.phone}</TableCell>
                  <TableCell className="px-4 py-3 hidden lg:table-cell">
                    {i.branch}
                  </TableCell>
                  <TableCell className="px-4 py-3 hidden lg:table-cell">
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
                  <TableCell className="px-4 py-3 hidden 2xl:table-cell">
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
                  <TableCell className="px-4 py-3">
                    <Button
                      title="Xem chi tiết nguyên liệu"
                      variant="outline"
                      onClick={() => handleGetUserByIdAPI(i.id ? i.id : 0)}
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
        - - - Danh sách người dùng - - -
      </div>
    </>
  );
}
