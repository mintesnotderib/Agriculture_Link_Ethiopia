import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import { AuthProvider } from "./context/AuthContext";
import ProtectedRoute from "./components/common/ProtectedRoute";
import MainLayout from "./components/layout/MainLayout";
import { LanguageProvider } from "./context/LanguageContext";
import Home from "./pages/Home";
import Marketplace from "./pages/Marketplace";
import ProductDetails from "./pages/ProductDetails";
import Login from "./pages/auth/Login";
import Register from "./pages/auth/Register";
import FarmerDashboard from "./pages/farmer/FarmerDashboard";
import BuyerDashboard from "./pages/buyer/Dashboard";
import AdminDashboard from "./pages/admin/Dashboard";
import ManageProducts from "./pages/farmer/ManageProducts";


function Placeholder({ title }) {
  return (
    <div className="container-main flex min-h-[60vh] items-center justify-center">
      <h1 className="text-3xl font-bold text-green-950">{title}</h1>
    </div>
  );
}

function App() {
  return (
    <BrowserRouter>
     <LanguageProvider>
      <AuthProvider>
        <Routes>
          <Route element={<MainLayout />}>
            <Route path="/" element={<Home />} />
            <Route path="/marketplace" element={<Marketplace />} />
            <Route path="/products/:id" element={<ProductDetails />} />
            <Route path="/login" element={<Login />} />
            <Route path="/register" element={<Register />} />
            <Route path="/farmer/products" element={<ManageProducts />} />
            

            <Route element={<ProtectedRoute allowedRoles={["farmer"]} />}>
<Route
  path="/farmer/dashboard"
  element={<FarmerDashboard />}
/>            </Route>

            <Route element={<ProtectedRoute allowedRoles={["buyer"]} />}>
              <Route path="/buyer/dashboard" element={<BuyerDashboard />} />
            </Route>

            <Route element={<ProtectedRoute allowedRoles={["admin"]} />}>
              <Route path="/admin/dashboard" element={<AdminDashboard />} />
            </Route>
          </Route>

          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </AuthProvider>
      </LanguageProvider>
    </BrowserRouter>
  );
}

export default App;