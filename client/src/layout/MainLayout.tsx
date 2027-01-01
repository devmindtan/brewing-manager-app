import { Suspense } from "react";
import { SidebarProvider, SidebarTrigger } from "@/components/ui/sidebar";
import { Skeleton } from "@/components/ui/skeleton";
import { Outlet } from "react-router-dom";
import AppSidebar from "../components/AppSidebar";

// Hiện trong lúc tải file JS của trang (các trang được lazy-load trong App.tsx).
function PageLoading() {
  return (
    <div className="space-y-4 pt-2" aria-busy="true" aria-label="Đang tải trang">
      <Skeleton className="h-9 w-64" />
      <Skeleton className="h-64 w-full" />
    </div>
  );
}

// import { Toaster } from "sonner";
export default function Layout() {
  return (
    <div className="flex h-screen">
      <SidebarProvider>
        {/* Container ngang, chiếm toàn màn hình */}
        <AppSidebar />
        <SidebarTrigger className="w-10 h-10" />
        <main className="flex-1 pl-1 pt-14 p-10 overflow-auto ">
          <Suspense fallback={<PageLoading />}>
            <Outlet />
          </Suspense>
          {/* <Toaster
            position="top-right"
            richColors
            expand={true}
            closeButton
            toastOptions={{
              duration: 3000, // Thời gian hiển thị
            }}
          /> */}
        </main>
      </SidebarProvider>
    </div>
  );
}
