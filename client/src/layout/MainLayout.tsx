import { Suspense } from "react";
import { SidebarInset, SidebarProvider, SidebarTrigger } from "@/components/ui/sidebar";
import { Skeleton } from "@/components/ui/skeleton";
import { Outlet } from "react-router-dom";
import AppSidebar from "../components/AppSidebar";

// Hiện trong lúc tải file JS của trang (các trang được lazy-load trong App.tsx).
function PageLoading() {
  return (
    <div className="space-y-4" aria-busy="true" aria-label="Đang tải trang">
      <Skeleton className="h-7 w-56" />
      <Skeleton className="h-64 w-full" />
    </div>
  );
}

export default function Layout() {
  return (
    <SidebarProvider>
      <AppSidebar />
      <SidebarInset className="min-w-0 bg-canvas">
        <header className="sticky top-0 z-10 flex h-12 shrink-0 items-center border-b bg-card px-3">
          <SidebarTrigger aria-label="Ẩn / hiện menu" />
        </header>
        <div className="mx-auto w-full max-w-[1600px] flex-1 p-4 sm:p-6">
          <Suspense fallback={<PageLoading />}>
            <Outlet />
          </Suspense>
        </div>
      </SidebarInset>
    </SidebarProvider>
  );
}
