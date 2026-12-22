
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import {
  Sprout,
  Package,
  MessageSquare,
  MapPin,
  Clock,
  CheckCircle2,
  XCircle,
  LoaderCircle,
  AlertCircle,
  X,
  ChevronRight,
  LayoutDashboard,
  Leaf,
  ArrowRight,
  ExternalLink
} from "lucide-react";

import api from "../../services/api";
import { useAuth } from "../../context/AuthContext";
import { useLanguage } from "../../context/LanguageContext";

const translations = {
  en: {
    welcome: "Welcome back",
    subtitle: "Manage your agricultural business in one place.",
    overview: "Overview",
    manageProducts: "Manage Products",
    totalProducts: "Total Products",
    available: "Available",
    unavailable: "Unavailable",
    pendingInquiries: "Pending Inquiries",
    recentProducts: "Recent Products",
    recentInquiries: "Recent Inquiries",
    viewAll: "View all",
    noProducts: "You haven't listed any products yet.",
    createFirst: "Start by adding your first product.",
    noInquiries: "No inquiries yet.",
    inquiriesDescription: "Buyer messages about your products will appear here.",
    buyer: "Buyer",
    message: "Message",
    product: "Product",
    respond: "Mark Responded",
    close: "Close Inquiry",
    responded: "Responded",
    closed: "Closed",
    pending: "Pending",
    loading: "Loading dashboard...",
    retry: "Try Again",
    error: "Something went wrong. Please try again.",
    updateError: "Could not update inquiry.",
    noLocation: "Location not provided",
    etb: "ETB",
    myBusiness: "My Agricultural Business",
    inquiriesReceived: "inquiries received",
    productCount: "products listed",
    connecting: "Connecting Ethiopian farmers and buyers",
    updating: "Updating..."
  },

  am: {
    welcome: "እንኳን ደህና መጡ",
    subtitle: "የግብርና ንግድዎን በአንድ ቦታ ያስተዳድሩ።",
    overview: "አጠቃላይ እይታ",
    manageProducts: "ምርቶችን ያስተዳድሩ",
    totalProducts: "ጠቅላላ ምርቶች",
    available: "የሚገኙ",
    unavailable: "የማይገኙ",
    pendingInquiries: "በመጠባበቅ ላይ ያሉ ጥያቄዎች",
    recentProducts: "የቅርብ ጊዜ ምርቶች",
    recentInquiries: "የቅርብ ጊዜ ጥያቄዎች",
    viewAll: "ሁሉንም ይመልከቱ",
    noProducts: "እስካሁን ምንም ምርት አላስመዘገቡም።",
    createFirst: "የመጀመሪያ ምርትዎን ይመዝግቡ።",
    noInquiries: "እስካሁን ምንም ጥያቄ የለም።",
    inquiriesDescription: "ከገዢዎች የሚመጡ መልዕክቶች እዚህ ይታያሉ።",
    buyer: "ገዢ",
    message: "መልዕክት",
    product: "ምርት",
    respond: "ተመልሷል ብለው ያድርጉ",
    close: "ጥያቄውን ዝጋ",
    responded: "ምላሽ ተሰጥቷል",
    closed: "ተዘግቷል",
    pending: "በመጠባበቅ ላይ",
    loading: "ዳሽቦርዱ በመጫን ላይ...",
    retry: "እንደገና ይሞክሩ",
    error: "ችግር ተፈጥሯል። እንደገና ይሞክሩ።",
    updateError: "ጥያቄውን ማዘመን አልተቻለም።",
    noLocation: "አካባቢ አልተገለጸም",
    etb: "ብር",
    myBusiness: "የግብርና ንግዴ",
    inquiriesReceived: "የተቀበሉ ጥያቄዎች",
    productCount: "የተመዘገቡ ምርቶች",
    connecting: "የኢትዮጵያ አርሶ አደሮችን እና ገዢዎችን ማገናኘት",
    updating: "በማዘመን ላይ..."
  }
};

const FarmerDashboard = () => {
  const { user } = useAuth();
  const { language } = useLanguage();

  const t = (key) =>
    translations[language]?.[key] || translations.en[key] || key;

  const [products, setProducts] = useState([]);
  const [inquiries, setInquiries] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [updatingInquiry, setUpdatingInquiry] = useState("");

  const loadDashboard = async () => {
    try {
      setLoading(true);
      setError("");

      const [productResponse, inquiryResponse] = await Promise.all([
        api.get("/products/my-products"),
        api.get("/inquiries/my-inquiries")
      ]);

      setProducts(productResponse.data.products || []);
      setInquiries(inquiryResponse.data.inquiries || []);
    } catch (err) {
      setError(err.response?.data?.message || t("error"));
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadDashboard();
  }, []);

  const availableProducts = products.filter(
    (product) => product.status === "available"
  ).length;

  const unavailableProducts = products.length - availableProducts;

  const pendingInquiries = inquiries.filter(
    (inquiry) => inquiry.status === "pending"
  ).length;

  const formatPrice = (price) =>
    new Intl.NumberFormat(
      language === "am" ? "am-ET" : "en-ET"
    ).format(price);

  const formatDate = (date) =>
    new Date(date).toLocaleDateString(
      language === "am" ? "am-ET" : "en-ET",
      {
        year: "numeric",
        month: "short",
        day: "numeric"
      }
    );

  const handleInquiryStatus = async (inquiryId, status) => {
    try {
      setUpdatingInquiry(inquiryId);
      setError("");

      await api.patch(`/inquiries/${inquiryId}/status`, { status });

      setInquiries((current) =>
        current.map((inquiry) =>
          inquiry._id === inquiryId
            ? { ...inquiry, status }
            : inquiry
        )
      );
    } catch (err) {
      setError(err.response?.data?.message || t("updateError"));
    } finally {
      setUpdatingInquiry("");
    }
  };

  const stats = [
    {
      title: t("totalProducts"),
      value: products.length,
      icon: Package,
      color: "bg-blue-50 text-blue-700"
    },
    {
      title: t("available"),
      value: availableProducts,
      icon: CheckCircle2,
      color: "bg-green-50 text-green-700"
    },
    {
      title: t("unavailable"),
      value: unavailableProducts,
      icon: XCircle,
      color: "bg-orange-50 text-orange-700"
    },
    {
      title: t("pendingInquiries"),
      value: pendingInquiries,
      icon: MessageSquare,
      color: "bg-purple-50 text-purple-700"
    }
  ];

  if (loading) {
    return (
      <div className="flex min-h-[60vh] items-center justify-center gap-3 text-green-800">
        <LoaderCircle className="animate-spin" size={24} />
        <span>{t("loading")}</span>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#f7f8f5] py-8 sm:py-10">
      <div className="container-main">

        {/* Dashboard Header */}
        <div className="mb-8 flex flex-col justify-between gap-5 sm:flex-row sm:items-center">
          <div>
            <div className="mb-2 flex items-center gap-2 text-sm font-semibold text-green-700">
              <Sprout size={17} />
              AGRILINK ETHIOPIA
            </div>

            <h1 className="text-2xl font-bold text-green-950 sm:text-3xl">
              {t("welcome")}, {user?.name?.split(" ")[0]}!
            </h1>

            <p className="mt-2 text-sm text-gray-500 sm:text-base">
              {t("subtitle")}
            </p>
          </div>

          {/* Manage Products Navigation */}
          <Link
            to="/farmer/products"
            className="btn-primary w-full justify-center sm:w-auto"
          >
            <Package size={19} />
            {t("manageProducts")}
            <ArrowRight size={17} />
          </Link>
        </div>

        {/* Error Message */}
        {error && (
          <div className="mb-5 flex items-center justify-between rounded-xl border border-red-200 bg-red-50 p-4 text-sm text-red-700">
            <span className="flex items-center gap-2">
              <AlertCircle size={18} />
              {error}
            </span>

            <div className="flex items-center gap-3">
              <button
                onClick={loadDashboard}
                className="font-semibold underline"
              >
                {t("retry")}
              </button>

              <button onClick={() => setError("")}>
                <X size={17} />
              </button>
            </div>
          </div>
        )}

        {/* Welcome Banner */}
        <div className="relative mb-8 overflow-hidden rounded-2xl bg-gradient-to-r from-green-950 via-green-800 to-green-700 p-6 text-white shadow-lg sm:p-8">
          <div className="relative z-10 max-w-xl">
            <p className="mb-2 text-sm font-medium text-green-200">
              {t("myBusiness")}
            </p>

            <h2 className="text-2xl font-bold sm:text-3xl">
              {t("welcome")}, {user?.name?.split(" ")[0]}!
            </h2>

            <p className="mt-3 text-sm leading-6 text-green-100 sm:text-base">
              {t("subtitle")}
            </p>

            <div className="mt-5 flex flex-wrap gap-5 text-sm text-green-100">
              <span className="flex items-center gap-2">
                <Package size={17} />
                {products.length} {t("productCount")}
              </span>

              <span className="flex items-center gap-2">
                <MessageSquare size={17} />
                {inquiries.length} {t("inquiriesReceived")}
              </span>
            </div>

            <Link
              to="/farmer/products"
              className="mt-6 inline-flex items-center gap-2 rounded-lg bg-white px-4 py-2.5 text-sm font-semibold text-green-900 transition hover:bg-green-50"
            >
              {t("manageProducts")}
              <ExternalLink size={16} />
            </Link>
          </div>

          <Sprout
            className="absolute -right-4 -bottom-12 text-white/10"
            size={230}
            strokeWidth={1}
          />
        </div>

        {/* Overview */}
        <div className="space-y-8 fade-up">

          {/* Statistics */}
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
            {stats.map((stat) => {
              const Icon = stat.icon;

              return (
                <div
                  key={stat.title}
                  className="rounded-2xl border border-gray-100 bg-white p-5 shadow-sm transition hover:-translate-y-1 hover:shadow-md"
                >
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm font-medium text-gray-500">
                        {stat.title}
                      </p>

                      <h3 className="mt-3 text-3xl font-bold text-gray-900">
                        {stat.value}
                      </h3>
                    </div>

                    <div className={`rounded-xl p-3 ${stat.color}`}>
                      <Icon size={23} />
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Recent Products Preview */}
          <div className="rounded-2xl border border-gray-100 bg-white p-5 shadow-sm sm:p-6">
            <div className="mb-6 flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
              <div>
                <h2 className="text-lg font-bold text-green-950">
                  {t("recentProducts")}
                </h2>

                <p className="mt-1 text-sm text-gray-500">
                  {t("manageProducts")}
                </p>
              </div>

              <Link
                to="/farmer/products"
                className="flex items-center gap-2 text-sm font-semibold text-green-700 transition hover:text-green-950"
              >
                {t("manageProducts")}
                <ChevronRight size={17} />
              </Link>
            </div>

            {products.length === 0 ? (
              <EmptyState
                icon={Package}
                title={t("noProducts")}
                description={t("createFirst")}
              />
            ) : (
              <div className="space-y-3">
                {products.slice(0, 4).map((product) => (
                  <ProductRow
                    key={product._id}
                    product={product}
                    t={t}
                    formatPrice={formatPrice}
                  />
                ))}
              </div>
            )}

            <Link
              to="/farmer/products"
              className="mt-5 flex w-full items-center justify-center gap-2 rounded-xl border border-green-200 py-3 text-sm font-semibold text-green-800 transition hover:bg-green-50"
            >
              {t("manageProducts")}
              <ArrowRight size={17} />
            </Link>
          </div>

          {/* Recent Inquiries */}
          <div className="rounded-2xl border border-gray-100 bg-white p-5 shadow-sm sm:p-6">
            <div className="mb-6">
              <h2 className="text-lg font-bold text-green-950">
                {t("recentInquiries")}
              </h2>

              <p className="mt-1 text-sm text-gray-500">
                {t("inquiriesDescription")}
              </p>
            </div>

            {inquiries.length === 0 ? (
              <EmptyState
                icon={MessageSquare}
                title={t("noInquiries")}
                description={t("inquiriesDescription")}
              />
            ) : (
              <div className="space-y-4">
                {inquiries.slice(0, 4).map((inquiry) => (
                  <InquiryCard
                    key={inquiry._id}
                    inquiry={inquiry}
                    t={t}
                    formatDate={formatDate}
                    onStatusChange={handleInquiryStatus}
                    updating={updatingInquiry === inquiry._id}
                  />
                ))}
              </div>
            )}

            {inquiries.length > 4 && (
              <p className="mt-4 text-center text-xs text-gray-400">
                Showing the latest 4 inquiries.
              </p>
            )}
          </div>
        </div>

        {/* Footer */}
        <div className="mt-8 flex flex-col items-center justify-between gap-3 border-t border-gray-200 pt-6 text-xs text-gray-400 sm:flex-row">
          <span>AgriLink Ethiopia · {t("myBusiness")}</span>

          <span className="flex items-center gap-1">
            <Leaf size={13} />
            {t("connecting")}
          </span>
        </div>
      </div>
    </div>
  );
};

/* Product Preview */
const ProductRow = ({ product, t, formatPrice }) => (
  <div className="flex flex-col justify-between gap-4 rounded-xl border border-gray-100 bg-white p-4 sm:flex-row sm:items-center">
    <div className="flex min-w-0 items-center gap-3">
      <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-green-50 text-green-700">
        <Sprout size={25} />
      </div>

      <div className="min-w-0">
        <h3 className="truncate font-bold text-gray-900">
          {product.name}
        </h3>

        <p className="mt-1 text-xs text-gray-500">
          {product.category}
        </p>

        <p className="mt-1 flex items-center gap-1 text-xs text-gray-400">
          <MapPin size={12} />
          {product.location || t("noLocation")}
        </p>

        <p className="mt-2 text-sm font-bold text-green-800">
          {formatPrice(product.price)} {t("etb")} / {product.unit}
        </p>
      </div>
    </div>

    <StatusBadge status={product.status} t={t} />
  </div>
);

/* Inquiry Card */
const InquiryCard = ({
  inquiry,
  t,
  formatDate,
  onStatusChange,
  updating
}) => (
  <div className="rounded-xl border border-gray-100 p-4 sm:p-5">
    <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-start">
      <div className="min-w-0">
        <div className="mb-3 flex flex-wrap items-center gap-2">
          <span className="rounded-lg bg-green-50 px-3 py-1 text-sm font-semibold text-green-800">
            {inquiry.product?.name || t("product")}
          </span>

          <StatusBadge status={inquiry.status} t={t} />
        </div>

        <h3 className="font-bold text-gray-900">
          {inquiry.buyer?.name || t("buyer")}
        </h3>

        <p className="mt-1 text-xs text-gray-500">
          {inquiry.buyer?.email}
        </p>

        {inquiry.buyer?.phone && (
          <p className="mt-1 text-xs text-gray-500">
            {inquiry.buyer.phone}
          </p>
        )}
      </div>

      <span className="flex shrink-0 items-center gap-1 text-xs text-gray-500">
        <Clock size={14} />
        {formatDate(inquiry.createdAt)}
      </span>
    </div>

    <div className="mt-5 rounded-xl bg-gray-50 p-4">
      <p className="mb-2 text-xs font-semibold uppercase tracking-wide text-gray-400">
        {t("message")}
      </p>

      <p className="text-sm leading-6 text-gray-700">
        {inquiry.message}
      </p>
    </div>

    {inquiry.status === "pending" && (
      <div className="mt-4 flex flex-wrap gap-3">
        <button
          disabled={updating}
          onClick={() => onStatusChange(inquiry._id, "responded")}
          className="inline-flex items-center gap-2 rounded-lg bg-green-700 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-green-800 disabled:opacity-50"
        >
          {updating ? (
            <LoaderCircle size={16} className="animate-spin" />
          ) : (
            <CheckCircle2 size={16} />
          )}
          {t("respond")}
        </button>

        <button
          disabled={updating}
          onClick={() => onStatusChange(inquiry._id, "closed")}
          className="inline-flex items-center gap-2 rounded-lg border border-gray-200 px-4 py-2.5 text-sm font-semibold text-gray-600 transition hover:bg-gray-100 disabled:opacity-50"
        >
          <XCircle size={16} />
          {t("close")}
        </button>
      </div>
    )}
  </div>
);

/* Status Badge */
const StatusBadge = ({ status, t }) => {
  const styles = {
    available: "bg-green-50 text-green-700",
    pending: "bg-orange-50 text-orange-700",
    responded: "bg-blue-50 text-blue-700",
    closed: "bg-gray-100 text-gray-600",
    unavailable: "bg-red-50 text-red-600"
  };

  return (
    <span
      className={`inline-flex shrink-0 rounded-full px-3 py-1 text-xs font-semibold ${
        styles[status] || "bg-gray-100 text-gray-600"
      }`}
    >
      {t(status) || status}
    </span>
  );
};

/* Empty State */
const EmptyState = ({ icon: Icon, title, description }) => (
  <div className="flex flex-col items-center justify-center rounded-xl border border-dashed border-gray-200 px-5 py-12 text-center">
    <div className="mb-4 rounded-2xl bg-green-50 p-4 text-green-700">
      <Icon size={30} />
    </div>

    <h3 className="font-bold text-gray-900">
      {title}
    </h3>

    <p className="mt-2 max-w-sm text-sm text-gray-500">
      {description}
    </p>
  </div>
);

export default FarmerDashboard;
