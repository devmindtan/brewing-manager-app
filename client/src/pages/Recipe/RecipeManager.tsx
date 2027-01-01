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

      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-xl font-semibold">Danh sách công thức</h1>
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
              aria-label="Tìm công thức"
            />
          </div>
          <Button
            onClick={() => setShowAddModal(true)}
          >
            <Plus className="size-4" aria-hidden />
            Thêm công thức
          </Button>
        </div>
      </div>
      <div className="mt-4 overflow-hidden rounded-md border bg-card">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead
               
                style={{ width: "5%" }}
              >
                ID
              </TableHead>
              <TableHead
               
                style={{ width: "10%" }}
              >
                Tên công thức
              </TableHead>
              <TableHead
               
                style={{ width: "8%" }}
              >
                Mô tả
              </TableHead>
              <TableHead
               
                style={{ width: "10%" }}
              >
                Ghi chú
              </TableHead>
              <TableHead
               
                style={{ width: "10%" }}
              >
                Ngày tạo
              </TableHead>
              <TableHead
               
                style={{ width: "10%" }}
              >
                Người tạo
              </TableHead>
              <TableHead
               
                style={{ width: "10%" }}
              ></TableHead>
            </TableRow>
          </TableHeader>
          <TableBody className="divide-y divide-border">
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
                  <TableCell>{i.id}</TableCell>
                  <TableCell>{i.name}</TableCell>
                  <TableCell className="whitespace-normal break-words px-4 py-3">
                    {i.description}
                  </TableCell>
                  <TableCell className="whitespace-normal break-words px-4 py-3">
                    {i.notes}
                  </TableCell>
                  <TableCell>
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
                  <TableCell className="text-right">
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={() => handleGetRecipeByIdAPI(i.id)}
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
      {!list.searching && (
        <PaginationBar page={list.page} totalPages={list.totalPages} onChange={list.setPage} />
      )}
    </>
  );
}
