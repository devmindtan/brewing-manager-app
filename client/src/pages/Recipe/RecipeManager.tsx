import type {
  Recipe,
  RecipeIngredient,
  RecipeUpate,
} from "../../services/CRUD/CRUD_API_Recipe";
import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import AddNewRecipeModal from "./AddNewRecipeModal";
import {
  getAllIngredientsAPI,
  type Ingredient,
} from "../../services/CRUD/CRUD_API_Ingredient";
import { getRecipeByIdAPI } from "../../services/CRUD/CRUD_API_Recipe";
import RecipeDetailModal from "./RecipeDetailModal";
import { paginationRecipeAPI } from "../../services/pagination_API";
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
import { searchRecipeAPI } from "@/services/search_API";
import { usePagedList } from "@/hooks/usePagedList";
import { TableStatus } from "@/components/table-status";
import { PaginationBar } from "@/components/pagination-bar";

export default function RecipeManager() {
  const list = usePagedList<Recipe>({
    key: "recipes",
    fetchPage: paginationRecipeAPI,
    search: searchRecipeAPI,
    limit: 5,
    storageKey: "recipe",
  });
  const recipes = list.items;
  // Nguyên liệu để chọn khi thêm / sửa công thức.
  const { data: ingredients = [] } = useQuery<Ingredient[]>({
    queryKey: ["ingredients", "all"],
    queryFn: getAllIngredientsAPI,
  });
  const [showDetailModal, setShowDetailModal] = useState(false);
  const [selectedRecipe, setSelectedRecipe] = useState<RecipeUpate | null>(
    null
  );
  const [showAddModal, setShowAddModal] = useState(false);
  const [selectedRecipeIngredient, setSelectedRecipeIngredient] = useState<
    RecipeIngredient[] | null
  >(null);

  const handleGetRecipeByIdAPI = async (id: number) => {
    try {
      const data = await getRecipeByIdAPI(id);
      setSelectedRecipe(data);
      setSelectedRecipeIngredient(data.recipeIngredients);
      setShowDetailModal(true);
    } catch {
      toast.error("Không tải được chi tiết công thức");
    }
  };

  return (
    <>
      <RecipeDetailModal
        showDetailModal={showDetailModal}
        handleClose={() => setShowDetailModal(false)}
        selectedRecipe={selectedRecipe}
        setSelectedRecipe={setSelectedRecipe}
        selectedRecipeIngredient={selectedRecipeIngredient}
        setSelectedRecipeIngredient={setSelectedRecipeIngredient}
        ingredients={ingredients}
        handlePaginationAPI={list.refresh}
      />
      <AddNewRecipeModal
        showAddModal={showAddModal}
        handleClose={() => setShowAddModal(false)}
        ingredients={ingredients}
        handlePaginationAPI={list.refresh}
      />

      <div className="mt-3 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <p className="text-2xl sm:text-3xl font-bold whitespace-nowrap">
          Danh sách công thức:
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
              aria-label="Tìm công thức"
            />
          </div>
          <Button
            onClick={() => setShowAddModal(true)}
            title="Thêm công thức mới"
            className="flex items-center gap-2 px-4 py-2 bg-primary text-white hover:bg-primary/90 transition"
          >
            <Plus className="size-4" />
            <span className="hidden sm:inline">Thêm</span>
          </Button>
        </div>
      </div>
      <Separator className="my-2" />
      <div className="bg-white text-base rounded-2xl shadow-md border border-gray-200 overflow-hidden my-3">
        <Table className="text-base">
          <TableHeader className="bg-gray-100 text-gray-800">
            <TableRow>
              <TableHead
                className="px-4 py-3 text-left"
                style={{ width: "5%" }}
              >
                ID
              </TableHead>
              <TableHead
                className="px-4 py-3 text-left"
                style={{ width: "10%" }}
              >
                Tên công thức
              </TableHead>
              <TableHead
                className="px-4 py-3 text-left"
                style={{ width: "8%" }}
              >
                Mô tả
              </TableHead>
              <TableHead
                className="px-4 py-3 text-left"
                style={{ width: "10%" }}
              >
                Ghi chú
              </TableHead>
              <TableHead
                className="px-4 py-3 text-left"
                style={{ width: "10%" }}
              >
                Ngày tạo
              </TableHead>
              <TableHead
                className="px-4 py-3 text-left"
                style={{ width: "10%" }}
              >
                Người tạo
              </TableHead>
              <TableHead
                className="px-4 py-3 text-left"
                style={{ width: "10%" }}
              ></TableHead>
            </TableRow>
          </TableHeader>
          <TableBody className="divide-y divide-gray-200">
            <TableStatus
              colSpan={7}
              isLoading={list.isLoading}
              isError={list.isError}
              isEmpty={recipes.length === 0}
              emptyText={list.searching ? "Không tìm thấy công thức nào khớp" : "Chưa có công thức nào"}
              onRetry={list.retry}
            />
            {!list.isLoading && !list.isError && (
              recipes.map((i) => (
                <TableRow key={i.id}>
                  <TableCell className="px-4 py-3">{i.id}</TableCell>
                  <TableCell className="px-4 py-3">{i.name}</TableCell>
                  <TableCell className="whitespace-normal break-words px-4 py-3">
                    {i.description}
                  </TableCell>
                  <TableCell className="whitespace-normal break-words px-4 py-3">
                    {i.notes}
                  </TableCell>
                  <TableCell className="px-4 py-3">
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
                  <TableCell className="whitespace-normal break-words px-4 py-3">
                    {i.createdBy?.username}
                  </TableCell>
                  <TableCell className="px-4 py-3">
                    <Button
                      title="Xem chi tiết nguyên liệu"
                      variant="outline"
                      onClick={() => handleGetRecipeByIdAPI(i.id)}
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
        - - - Danh sách công thức - - -
      </div>
      {!list.searching && (
        <PaginationBar page={list.page} totalPages={list.totalPages} onChange={list.setPage} />
      )}
    </>
  );
}
