import { useCallback, useEffect, useState } from "react";
import { Link } from "react-router-dom";
import {
  ShoppingBag,
  MessageSquare,
  Clock,
  CheckCircle2,
  XCircle,
  ArrowRight,
  RefreshCw,
  Sprout,
  MapPin,
  User,
  AlertCircle,
  Package,
} from "lucide-react";
import api from "../../services/api";
import { useAuth } from "../../context/AuthContext";
import { useLanguage } from "../../context/LanguageContext";

const BuyerDashboard = () => {
  const { user } = useAuth();
  const { language, t } = useLanguage();

  const [inquiries, setInquiries] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const fetchInquiries = useCallback(async () => {
    try {
      setError("");
      const { data } = await api.get("/inquiries/my-inquiries");
      setInquiries(data.inquiries || []);
    } catch (err) {
      setError(
        err.response?.data?.message ||
          "Unable to load your inquiries. Please try again."
      );
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchInquiries();
  }, [fetchInquiries]);

  const pending = inquiries.filter(
    (item) => item.status === "pending"
  ).length;

  const responded = inquiries.filter(
    (item) => item.status === "responded"
  ).length;

  const closed = inquiries.filter(
    (item) => item.status === "closed"
  ).length;

  const statusConfig = {
    pending: {
      label: language === "am" ? "በመጠባበቅ ላይ" : "Pending",
      icon: Clock,
      className: "bg-amber-50 text-amber-700 border-amber-200",
    },
    responded: {
      label: language === "am" ? "ምላሽ ተሰጥቷል" : "Responded",
      icon: CheckCircle2,
      className: "bg-green-50 text-green-700 border-green-200",
    },
    closed: {
      label: language === "am" ? "ተዘግቷል" : "Closed",
      icon: XCircle,
      className: "bg-gray-100 text-gray-600 border-gray-200",
    },
  };

  const formatDate = (date) =>
    new Date(date).toLocaleDateString(
      language === "am" ? "am-ET" : "en-ET",
      { year: "numeric", month: "short", day: "numeric" }
    );

  return (
    <div className="min-h-screen bg-[#faf9f4] py-8 sm:py-12">
      <div className="container-main">
        {/* Welcome section */}
        <div className="mb-8 flex flex-col justify-between gap-5 sm:flex-row sm:items-center">
          <div>
            <p className="mb-2 text-sm font-semibold uppercase tracking-wider text-green-700">
              {language === "am" ? "የገዢ ዳሽቦርድ" : "Buyer Dashboard"}
            </p>
            <h1 className="text-2xl font-bold text-green-950 sm:text-3xl">
              {language === "am" ? "እንኳን ደህና መጡ" : "Welcome back"},{" "}
              {user?.name?.split(" ")[0]}!
            </h1>
            <p className="mt-2 text-sm text-gray-500 sm:text-base">
              {language === "am"
                ? "የምርት ጥያቄዎችዎን እና ከአርሶ አደሮች ጋር ያለዎትን ግንኙነት ይከታተሉ።"
                : "Track your product inquiries and stay connected with farmers."}
            </p>
          </div>

          <Link
            to="/marketplace"
            className="btn-primary w-fit"
          >
            <ShoppingBag size={18} />
            {t("findProducts")}
            <ArrowRight size={17} />
          </Link>
        </div>

        {/* Statistics */}
        <div className="mb-8 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {[
            {
              title: language === "am" ? "ጠቅላላ ጥያቄዎች" : "Total Inquiries",
              value: inquiries.length,
              icon: MessageSquare,
              color: "bg-green-100 text-green-700",
            },
            {
              title: language === "am" ? "በመጠባበቅ ላይ" : "Pending",
              value: pending,
              icon: Clock,
              color: "bg-amber-100 text-amber-700",
            },
            {
              title: language === "am" ? "ምላሽ የተሰጣቸው" : "Responded",
              value: responded,
              icon: CheckCircle2,
              color: "bg-blue-100 text-blue-700",
            },
            {
              title: language === "am" ? "የተዘጉ" : "Closed",
              value: closed,
              icon: XCircle,
              color: "bg-gray-100 text-gray-600",
            },
          ].map((stat) => (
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
                  <stat.icon size={22} />
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Inquiries section */}
        <section className="overflow-hidden rounded-2xl border border-gray-100 bg-white shadow-sm">
          <div className="flex flex-col justify-between gap-4 border-b border-gray-100 p-5 sm:flex-row sm:items-center sm:p-6">
            <div>
              <h2 className="text-xl font-bold text-green-950">
                {language === "am" ? "የእኔ ጥያቄዎች" : "My Inquiries"}
              </h2>
              <p className="mt-1 text-sm text-gray-500">
                {language === "am"
                  ? "ለአርሶ አደሮች የላኳቸው መልዕክቶች"
                  : "Messages you have sent to farmers"}
              </p>
            </div>

            <button
              onClick={fetchInquiries}
              disabled={loading}
              className="btn-secondary w-fit"
            >
              <RefreshCw
                size={16}
                className={loading ? "animate-spin" : ""}
              />
              {language === "am" ? "አድስ" : "Refresh"}
            </button>
          </div>

          <div className="p-5 sm:p-6">
            {error && (
              <div className="mb-5 flex items-center gap-3 rounded-xl bg-red-50 p-4 text-sm text-red-700">
                <AlertCircle size={19} />
                <span>{error}</span>
                <button
                  onClick={fetchInquiries}
                  className="ml-auto font-semibold underline"
                >
                  {language === "am" ? "እንደገና" : "Retry"}
                </button>
              </div>
            )}

            {loading ? (
              <div className="flex min-h-48 items-center justify-center">
                <RefreshCw className="animate-spin text-green-700" size={28} />
              </div>
            ) : inquiries.length === 0 ? (
              <div className="flex min-h-64 flex-col items-center justify-center text-center">
                <div className="mb-4 rounded-2xl bg-green-50 p-5 text-green-700">
                  <MessageSquare size={32} />
                </div>
                <h3 className="text-lg font-bold text-green-950">
                  {language === "am"
                    ? "ገና ምንም ጥያቄ የለዎትም"
                    : "No inquiries yet"}
                </h3>
                <p className="mt-2 max-w-sm text-sm text-gray-500">
                  {language === "am"
                    ? "የሚፈልጉትን ምርት ያግኙ እና ከአርሶ አደሩ ጋር ይገናኙ።"
                    : "Explore agricultural products and contact farmers directly."}
                </p>
                <Link to="/marketplace" className="btn-primary mt-5">
                  {t("findProducts")}
                  <ArrowRight size={17} />
                </Link>
              </div>
            ) : (
              <div className="space-y-4">
                {inquiries.map((inquiry) => {
                  const status =
                    statusConfig[inquiry.status] || statusConfig.pending;
                  const StatusIcon = status.icon;

                  return (
                    <div
                      key={inquiry._id}
                      className="rounded-xl border border-gray-100 p-4 transition hover:border-green-200 sm:p-5"
                    >
                      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-start">
                        <div className="flex gap-4">
                          <div className="hidden h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-green-50 text-green-700 sm:flex">
                            <Sprout size={23} />
                          </div>

                          <div>
                            <h3 className="font-bold text-green-950">
                              {inquiry.product?.name ||
                                (language === "am"
                                  ? "ምርት አይገኝም"
                                  : "Product unavailable")}
                            </h3>

                            <p className="mt-1 text-sm text-gray-500">
                              {inquiry.product
                                ? `${Number(inquiry.product.price || 0).toLocaleString()} ETB / ${inquiry.product.unit || ""}`
                                : ""}
                            </p>

                            <div className="mt-2 flex flex-wrap gap-3 text-xs text-gray-500">
                              <span className="flex items-center gap-1">
                                <User size={14} />
                                {inquiry.farmer?.name || "—"}
                              </span>
                              <span className="flex items-center gap-1">
                                <MapPin size={14} />
                                {inquiry.farmer?.location || "—"}
                              </span>
                            </div>
                          </div>
                        </div>

                        <span
                          className={`flex w-fit items-center gap-1.5 rounded-full border px-3 py-1.5 text-xs font-semibold ${status.className}`}
                        >
                          <StatusIcon size={14} />
                          {status.label}
                        </span>
                      </div>

                      <div className="mt-4 rounded-xl bg-gray-50 p-4">
                        <p className="mb-1 text-xs font-semibold uppercase tracking-wide text-gray-400">
                          {language === "am" ? "የላኩት መልዕክት" : "Your message"}
                        </p>
                        <p className="whitespace-pre-wrap text-sm leading-6 text-gray-700">
                          {inquiry.message}
                        </p>
                      </div>

                      <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
                        <span className="text-xs text-gray-400">
                          {formatDate(inquiry.createdAt)}
                        </span>

                        {inquiry.product?._id && (
                          <Link
                            to={`/products/${inquiry.product._id}`}
                            className="inline-flex items-center gap-1 text-sm font-semibold text-green-700 transition hover:text-green-900"
                          >
                            {language === "am"
                              ? "ምርቱን ይመልከቱ"
                              : "View product"}
                            <ArrowRight size={15} />
                          </Link>
                        )}
                      </div>
                    </div>
                  );
                })}
              </div>
            )}
          </div>
        </section>

        {/* Bottom marketplace CTA */}
        <div className="mt-8 flex flex-col justify-between gap-4 rounded-2xl bg-green-900 p-6 text-white sm:flex-row sm:items-center sm:p-8">
          <div className="flex items-center gap-4">
            <div className="hidden rounded-xl bg-white/10 p-3 sm:block">
              <Package size={27} />
            </div>
            <div>
              <h3 className="text-lg font-bold">
                {language === "am"
                  ? "ተጨማሪ ምርቶችን ያግኙ"
                  : "Looking for more products?"}
              </h3>
              <p className="mt-1 text-sm text-green-100">
                {language === "am"
                  ? "ከኢትዮጵያ አርሶ አደሮች የተለያዩ ምርቶችን ያስሱ።"
                  : "Discover more products from farmers across Ethiopia."}
              </p>
            </div>
          </div>
          <Link
            to="/marketplace"
            className="inline-flex w-fit items-center gap-2 rounded-lg bg-white px-5 py-3 text-sm font-bold text-green-900 transition hover:bg-green-50"
          >
            {t("findProducts")}
            <ArrowRight size={17} />
          </Link>
        </div>
      </div>
    </div>
  );
};

export default BuyerDashboard;