import { lazy } from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Layout from "./layout/MainLayout";
import LoginPage from "./pages/Login/LoginPage";
import RequireAuth from "./components/Auth/RequireAuth";
import RedirectIfAuthenticated from "./components/Auth/RedirectIfAuthenticated";
import SuperAdminRoute from "./components/Auth/SuperAdminRoute";
import { Toaster } from "sonner";

// Mỗi trang tải riêng khi được mở (code splitting).
const DashBoardManager = lazy(() => import("./pages/DashBoardManager/DashboardManager"));
const IngredientManager = lazy(() => import("./pages/IngredientManager/IngredientManager"));
const BatchManager = lazy(() => import("./pages/BatchManager/BatchManager"));
const RecipeManager = lazy(() => import("./pages/Recipe/RecipeManager"));
const ActivityLogManager = lazy(() => import("./pages/ActivityLogManager/ActivityLogManager"));
const UserManager = lazy(() => import("./pages/UserManager/UserManager"));
const SettingManager = lazy(() => import("./pages/SettingManager"));
const SupplierManager = lazy(() => import("./pages/SupplierManager/SupplierManager"));
const BeerProductManager = lazy(() => import("./pages/BeerProductManager/BeerProductManager"));
const ProductManager = lazy(() => import("./pages/BeerProductManager/ProductManager/ProductManager"));
const DashboardBatchManager = lazy(() => import("./pages/DashBoardManager/BatchInfo/DashboardBatchManager"));
function App() {
  return (
    <>
      <Toaster
        position="top-right"
        richColors
        expand={true}
        closeButton
        toastOptions={{
          duration: 3000, // Thời gian hiển thị
        }}
      />
      <Router>
        <Routes>
          <Route
            path="/login"
            element={
              <RedirectIfAuthenticated>
                <LoginPage />
              </RedirectIfAuthenticated>
            }
          />
          <Route
            path="/"
            element={
              <RequireAuth>
                <Layout />
              </RequireAuth>
            }
          >
            <Route index element={<DashBoardManager />} />
            <Route path="dashboard-batch" element={<DashboardBatchManager />} />
            <Route path="ingredients" element={<IngredientManager />} />
            <Route path="batchs" element={<BatchManager />} />
            <Route path="recipes" element={<RecipeManager />} />
            <Route path="suppliers" element={<SupplierManager />} />
            <Route path="product-types" element={<ProductManager />} />
            <Route path="beer-products" element={<BeerProductManager />} />
            <Route path="activity-logs" element={<ActivityLogManager />} />
            <Route
              path="users"
              element={
                <SuperAdminRoute>
                  <UserManager />
                </SuperAdminRoute>
              }
            />
            <Route path="settings" element={<SettingManager />} />
          </Route>
        </Routes>
      </Router>
    </>
  );
}

export default App;
