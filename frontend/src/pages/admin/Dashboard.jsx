import { useCallback, useEffect, useMemo, useState } from "react";
import {
  Users,
  Sprout,
  ShoppingBag,
  RefreshCw,
  Search,
  ShieldCheck,
  UserCheck,
  UserX,
  Trash2,
  CheckCircle2,
  XCircle,
  AlertCircle,
  Package,
  LayoutDashboard,
} from "lucide-react";
import api from "../../services/api";
import { useLanguage } from "../../context/LanguageContext";

const AdminDashboard = () => {
  const { language } = useLanguage();
  const isAmharic = language === "am";

  const [stats, setStats] = useState(null);
  const [users, setUsers] = useState([]);
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [actionLoading, setActionLoading] = useState("");
  const [activeTab, setActiveTab] = useState("users");
  const [userSearch, setUserSearch] = useState("");
  const [productSearch, setProductSearch] = useState("");

  const text = {
    dashboard: isAmharic ? "የአስተዳዳሪ ዳሽቦርድ" : "Admin Dashboard",
    overview: isAmharic ? "የመድረኩ አጠቃላይ እይታ" : "Platform overview",
    totalUsers: isAmharic ? "ጠቅላላ ተጠቃሚዎች" : "Total Users",
    farmers: isAmharic ? "አርሶ አደሮች" : "Farmers",
    buyers: isAmharic ? "ገዢዎች" : "Buyers",
    products: isAmharic ? "ጠቅላላ ምርቶች" : "Total Products",
    users: isAmharic ? "ተጠቃሚዎች" : "Users",
    listings: isAmharic ? "የምርት ዝርዝሮች" : "Product Listings",
    searchUsers: isAmharic ? "ተጠቃሚዎችን ፈልግ..." : "Search users...",
    searchProducts: isAmharic ? "ምርቶችን ፈልግ..." : "Search products...",
    name: isAmharic ? "ስም" : "Name",
    email: isAmharic ? "ኢሜይል" : "Email",
    role: isAmharic ? "ሚና" : "Role",
    status: isAmharic ? "ሁኔታ" : "Status",
    action: isAmharic ? "ተግባር" : "Action",
    farmer: isAmharic ? "አርሶ አደር" : "Farmer",
    buyer: isAmharic ? "ገዢ" : "Buyer",
    admin: isAmharic ? "አስተዳዳሪ" : "Admin",
    active: isAmharic ? "ንቁ" : "Active",
    inactive: isAmharic ? "የቦዘነ" : "Inactive",
    available: isAmharic ? "የሚገኝ" : "Available",
    unavailable: isAmharic ? "የማይገኝ" : "Unavailable",
    activate: isAmharic ? "አንቃ" : "Activate",
    deactivate: isAmharic ? "አቦዝን" : "Deactivate",
    delete: isAmharic ? "ሰርዝ" : "Delete",
    refresh: isAmharic ? "አድስ" : "Refresh",
    loading: isAmharic ? "በመጫን ላይ..." : "Loading dashboard...",
    noUsers: isAmharic ? "ምንም ተጠቃሚ አልተገኘም" : "No users found",
    noProducts: isAmharic ? "ምንም ምርት አልተገኘም" : "No products found",
    loadError: isAmharic ? "ዳሽቦርዱን መጫን አልተቻለም" : "Unable to load dashboard data",
    confirmDelete: isAmharic ? "ይህን ምርት መሰረዝ ይፈልጋሉ?" : "Are you sure you want to delete this product?",
    confirmStatus: isAmharic ? "የምርቱን ሁኔታ መቀየር ይፈልጋሉ?" : "Change this product's status?",
    all: isAmharic ? "ሁሉም" : "All",
  };

  const fetchDashboard = useCallback(async () => {
    try {
      setError("");
      const [statsResponse, usersResponse, productsResponse] =
        await Promise.all([
          api.get("/admin/stats"),
          api.get("/admin/users"),
          api.get("/admin/products"),
        ]);

      setStats(statsResponse.data.stats || statsResponse.data);
      setUsers(usersResponse.data.users || []);
      setProducts(productsResponse.data.products || []);
    } catch (err) {
      setError(
        err.response?.data?.message ||
          "Unable to load dashboard data. Please try again."
      );
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchDashboard();
  }, [fetchDashboard]);

  const handleUserStatus = async (user) => {
    const actionId = `user-${user._id}`;

    try {
      setActionLoading(actionId);
      await api.patch(`/admin/users/${user._id}/status`);
      await fetchDashboard();
    } catch (err) {
      alert(err.response?.data?.message || "Unable to update user status.");
    } finally {
      setActionLoading("");
    }
  };

  const handleProductStatus = async (product) => {
    if (!window.confirm(text.confirmStatus)) return;

    try {
      setActionLoading(`product-${product._id}`);
      const newStatus =
        product.status === "available" ? "unavailable" : "available";

      await api.patch(`/admin/products/${product._id}/status`, {
        status: newStatus,
      });

      await fetchDashboard();
    } catch (err) {
      alert(err.response?.data?.message || "Unable to update product status.");
    } finally {
      setActionLoading("");
    }
  };

  const handleDeleteProduct = async (productId) => {
    if (!window.confirm(text.confirmDelete)) return;

    try {
      setActionLoading(`delete-${productId}`);
      await api.delete(`/admin/products/${productId}`);
      await fetchDashboard();
    } catch (err) {
      alert(err.response?.data?.message || "Unable to delete product.");
    } finally {
      setActionLoading("");
    }
  };

  const filteredUsers = useMemo(
    () =>
      users.filter((user) => {
        const search = userSearch.toLowerCase();
        return (
          user.name?.toLowerCase().includes(search) ||
          user.email?.toLowerCase().includes(search)
        );
      }),
    [users, userSearch]
  );

  const filteredProducts = useMemo(
    () =>
      products.filter((product) =>
        product.name?.toLowerCase().includes(productSearch.toLowerCase())
      ),
    [products, productSearch]
  );

  const statCards = [
    {
      title: text.totalUsers,
      value: stats?.totalUsers ?? stats?.users ?? users.length,
      icon: Users,
      color: "bg-blue-50 text-blue-700",
    },
    {
      title: text.farmers,
      value: stats?.totalFarmers ?? stats?.farmers ?? users.filter((u) => u.role === "farmer").length,
      icon: Sprout,
      color: "bg-green-50 text-green-700",
    },
    {
      title: text.buyers,
      value: stats?.totalBuyers ?? stats?.buyers ?? users.filter((u) => u.role === "buyer").length,
      icon: ShoppingBag,
      color: "bg-amber-50 text-amber-700",
    },
    {
      title: text.products,
      value: stats?.totalProducts ?? stats?.products ?? products.length,
      icon: Package,
      color: "bg-purple-50 text-purple-700",
    },
  ];

  if (loading) {
    return (
      <div className="flex min-h-[70vh] items-center justify-center bg-[#faf9f4]">
        <RefreshCw className="animate-spin text-green-700" size={32} />
        <span className="ml-3 text-gray-600">{text.loading}</span>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#faf9f4] py-8 sm:py-12">
      <div className="container-main">
        <div className="mb-8 flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
          <div>
            <div className="mb-2 flex items-center gap-2 text-sm font-semibold uppercase tracking-wider text-green-700">
              <ShieldCheck size={17} />
              {text.dashboard}
            </div>
            <h1 className="text-2xl font-bold text-green-950 sm:text-3xl">
              {isAmharic ? "መድረኩን ያስተዳድሩ" : "Manage your platform"}
            </h1>
            <p className="mt-2 text-sm text-gray-500">
              {text.overview}
            </p>
          </div>

          <button
            onClick={fetchDashboard}
            className="btn-secondary w-fit"
          >
            <RefreshCw size={17} />
            {text.refresh}
          </button>
        </div>

        {error && (
          <div className="mb-6 flex flex-wrap items-center gap-3 rounded-xl bg-red-50 p-4 text-red-700">
            <AlertCircle size={20} />
            <span className="text-sm">{error}</span>
            <button onClick={fetchDashboard} className="ml-auto font-semibold underline">
              {isAmharic ? "እንደገና ሞክር" : "Retry"}
            </button>
          </div>
        )}

        <div className="mb-8 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {statCards.map((stat) => (
            <div
              key={stat.title}
              className="rounded-2xl border border-gray-100 bg-white p-5 shadow-sm"
            >
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-500">{stat.title}</p>
                  <p className="mt-2 text-3xl font-bold text-green-950">
                    {stat.value}
                  </p>
                </div>
                <div className={`rounded-xl p-3 ${stat.color}`}>
                  <stat.icon size={23} />
                </div>
              </div>
            </div>
          ))}
        </div>

        <section className="overflow-hidden rounded-2xl border border-gray-100 bg-white shadow-sm">
          <div className="flex flex-wrap gap-2 border-b border-gray-100 p-4 sm:p-6">
            <button
              onClick={() => setActiveTab("users")}
              className={`rounded-lg px-5 py-3 text-sm font-semibold transition ${
                activeTab === "users"
                  ? "bg-green-900 text-white"
                  : "bg-gray-50 text-gray-600 hover:bg-green-50"
              }`}
            >
              <Users size={16} className="mr-2 inline" />
              {text.users} ({users.length})
            </button>

            <button
              onClick={() => setActiveTab("products")}
              className={`rounded-lg px-5 py-3 text-sm font-semibold transition ${
                activeTab === "products"
                  ? "bg-green-900 text-white"
                  : "bg-gray-50 text-gray-600 hover:bg-green-50"
              }`}
            >
              <Package size={16} className="mr-2 inline" />
              {text.listings} ({products.length})
            </button>
          </div>

          {activeTab === "users" ? (
            <div>
              <div className="flex flex-col justify-between gap-4 p-4 sm:flex-row sm:items-center sm:p-6">
                <h2 className="text-lg font-bold text-green-950">{text.users}</h2>
                <div className="relative w-full sm:max-w-xs">
                  <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
                  <input
                    value={userSearch}
                    onChange={(e) => setUserSearch(e.target.value)}
                    placeholder={text.searchUsers}
                    className="w-full rounded-lg border border-gray-200 py-2.5 pl-10 pr-4 text-sm outline-none focus:border-green-600 focus:ring-2 focus:ring-green-100"
                  />
                </div>
              </div>

              {filteredUsers.length === 0 ? (
                <div className="p-12 text-center text-gray-500">{text.noUsers}</div>
              ) : (
                <div className="overflow-x-auto">
                  <table className="w-full min-w-[650px] text-left text-sm">
                    <thead className="bg-gray-50 text-xs uppercase text-gray-500">
                      <tr>
                        <th className="px-6 py-4">{text.name}</th>
                        <th className="px-6 py-4">{text.email}</th>
                        <th className="px-6 py-4">{text.role}</th>
                        <th className="px-6 py-4">{text.status}</th>
                        <th className="px-6 py-4">{text.action}</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-gray-100">
                      {filteredUsers.map((user) => (
                        <tr key={user._id} className="hover:bg-green-50/40">
                          <td className="px-6 py-4 font-semibold text-green-950">{user.name}</td>
                          <td className="px-6 py-4 text-gray-500">{user.email}</td>
                          <td className="px-6 py-4 capitalize text-gray-600">
                            {user.role === "farmer" ? text.farmer : user.role === "buyer" ? text.buyer : text.admin}
                          </td>
                          <td className="px-6 py-4">
                            <span className={`rounded-full px-3 py-1 text-xs font-semibold ${
                              user.isActive
                                ? "bg-green-50 text-green-700"
                                : "bg-red-50 text-red-700"
                            }`}>
                              {user.isActive ? text.active : text.inactive}
                            </span>
                          </td>
                          <td className="px-6 py-4">
                            {user.role !== "admin" && (
                              <button
                                disabled={actionLoading === `user-${user._id}`}
                                onClick={() => handleUserStatus(user)}
                                className={`inline-flex items-center gap-1 rounded-lg px-3 py-2 text-xs font-semibold disabled:opacity-50 ${
                                  user.isActive
                                    ? "bg-red-50 text-red-700 hover:bg-red-100"
                                    : "bg-green-50 text-green-700 hover:bg-green-100"
                                }`}
                              >
                                {user.isActive ? <UserX size={15} /> : <UserCheck size={15} />}
                                {user.isActive ? text.deactivate : text.activate}
                              </button>
                            )}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}
            </div>
          ) : (
            <div>
              <div className="flex flex-col justify-between gap-4 p-4 sm:flex-row sm:items-center sm:p-6">
                <h2 className="text-lg font-bold text-green-950">{text.listings}</h2>
                <div className="relative w-full sm:max-w-xs">
                  <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
                  <input
                    value={productSearch}
                    onChange={(e) => setProductSearch(e.target.value)}
                    placeholder={text.searchProducts}
                    className="w-full rounded-lg border border-gray-200 py-2.5 pl-10 pr-4 text-sm outline-none focus:border-green-600 focus:ring-2 focus:ring-green-100"
                  />
                </div>
              </div>

              {filteredProducts.length === 0 ? (
                <div className="p-12 text-center text-gray-500">{text.noProducts}</div>
              ) : (
                <div className="overflow-x-auto">
                  <table className="w-full min-w-[650px] text-left text-sm">
                    <thead className="bg-gray-50 text-xs uppercase text-gray-500">
                      <tr>
                        <th className="px-6 py-4">{text.name}</th>
                        <th className="px-6 py-4">{text.farmer}</th>
                        <th className="px-6 py-4">{text.status}</th>
                        <th className="px-6 py-4">{text.action}</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-gray-100">
                      {filteredProducts.map((product) => (
                        <tr key={product._id} className="hover:bg-green-50/40">
                          <td className="px-6 py-4">
                            <p className="font-semibold text-green-950">{product.name}</p>
                            <p className="mt-1 text-xs text-gray-500">
                              {Number(product.price || 0).toLocaleString()} ETB / {product.unit}
                            </p>
                          </td>
                          <td className="px-6 py-4 text-gray-600">
                            {product.farmer?.name || "—"}
                          </td>
                          <td className="px-6 py-4">
                            <span className={`rounded-full px-3 py-1 text-xs font-semibold ${
                              product.status === "available"
                                ? "bg-green-50 text-green-700"
                                : "bg-gray-100 text-gray-600"
                            }`}>
                              {product.status === "available" ? text.available : text.unavailable}
                            </span>
                          </td>
                          <td className="px-6 py-4">
                            <div className="flex items-center gap-2">
                              <button
                                disabled={actionLoading === `product-${product._id}`}
                                onClick={() => handleProductStatus(product)}
                                title={product.status === "available" ? text.unavailable : text.available}
                                className="rounded-lg bg-amber-50 p-2 text-amber-700 hover:bg-amber-100 disabled:opacity-50"
                              >
                                {product.status === "available" ? <XCircle size={17} /> : <CheckCircle2 size={17} />}
                              </button>
                              <button
                                disabled={actionLoading === `delete-${product._id}`}
                                onClick={() => handleDeleteProduct(product._id)}
                                title={text.delete}
                                className="rounded-lg bg-red-50 p-2 text-red-700 hover:bg-red-100 disabled:opacity-50"
                              >
                                <Trash2 size={17} />
                              </button>
                            </div>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}
            </div>
          )}
        </section>

        <div className="mt-6 flex items-center gap-3 rounded-xl border border-green-100 bg-green-50 p-4 text-sm text-green-800">
          <LayoutDashboard size={19} />
          {isAmharic
            ? "የAgriLink Ethiopia አስተዳደር ፓነል"
            : "AgriLink Ethiopia platform administration panel"}
        </div>
      </div>
    </div>
  );
};

export default AdminDashboard;