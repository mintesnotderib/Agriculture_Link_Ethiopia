
import { useEffect, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import {
  ArrowLeft,
  MapPin,
  Package,
  Sprout,
  User,
  Phone,
  MessageSquare,
  CheckCircle,
  AlertCircle,
  LoaderCircle,
  Copy,
  Check,
  MessageCircle,
} from "lucide-react";

import api from "../services/api";
import { useAuth } from "../context/AuthContext";
import { useLanguage } from "../context/LanguageContext";

const categoryTranslations = {
  Cereals: "cereals",
  Vegetables: "vegetables",
  Fruits: "fruits",
  Pulses: "pulses",
  Coffee: "coffee",
  Livestock: "livestock",
  Dairy: "dairy",
  Other: "other",
};

// Convert Ethiopian phone numbers to WhatsApp format.
const getWhatsAppNumber = (phone) => {
  let number = phone.replace(/\D/g, "");

  if (number.startsWith("0")) {
    number = `251${number.substring(1)}`;
  } else if (number.startsWith("9") && number.length === 9) {
    number = `251${number}`;
  }

  return number;
};

const ProductDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();

  const { user } = useAuth();
  const { t } = useLanguage();

  const [product, setProduct] = useState(null);
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(true);
  const [sending, setSending] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    const fetchProduct = async () => {
      try {
        setLoading(true);
        setError("");

        const { data } = await api.get(`/products/${id}`);
        setProduct(data.product);
      } catch (err) {
        setError(
          err.response?.status === 404
            ? t("productNotFound")
            : err.response?.data?.message || t("loadProductsError")
        );
      } finally {
        setLoading(false);
      }
    };

    fetchProduct();
  }, [id]);

  const handleCopyPhone = async (phone) => {
    try {
      await navigator.clipboard.writeText(phone);
      setCopied(true);
    } catch (err) {
      console.error("Could not copy phone number:", err);
      setError("Could not copy the phone number. Please copy it manually.");
    }
  };

  const handleInquiry = async (e) => {
    e.preventDefault();

    if (!user || user.role !== "buyer") {
      navigate("/login");
      return;
    }

    if (!message.trim()) return;

    try {
      setSending(true);
      setError("");
      setSuccess("");

      const { data } = await api.post("/inquiries", {
        productId: product._id,
        message: message.trim(),
      });

      setSuccess(data.message || t("inquirySuccess"));
      setMessage("");
    } catch (err) {
      setError(err.response?.data?.message || t("inquiryError"));
    } finally {
      setSending(false);
    }
  };

  if (loading) {
    return (
      <div className="flex min-h-[60vh] items-center justify-center">
        <div className="flex items-center gap-3 text-green-800">
          <LoaderCircle size={24} className="animate-spin" />
          {t("loadingProduct")}
        </div>
      </div>
    );
  }

  if (error && !product) {
    return (
      <div className="container-main flex min-h-[60vh] flex-col items-center justify-center text-center">
        <AlertCircle size={42} className="mb-4 text-red-500" />
        <h2 className="mb-4 text-xl font-bold text-green-950">{error}</h2>
        <Link to="/marketplace" className="btn-primary">
          {t("backToMarketplace")}
        </Link>
      </div>
    );
  }

  if (!product) return null;

  const farmer =
    typeof product.farmer === "object" ? product.farmer : null;

  const isFarmer = user?.role === "farmer";
  const isOwner = farmer?._id === user?.id || farmer?._id === user?._id;

  const canInquire =
    user?.role === "buyer" && !isOwner && product.status === "available";

  const whatsappNumber = farmer?.phone
    ? getWhatsAppNumber(farmer.phone)
    : "";

  return (
    <div className="min-h-screen bg-[#faf9f4] py-10">
      <div className="container-main">
        <Link
          to="/marketplace"
          className="mb-8 inline-flex items-center gap-2 text-sm font-semibold text-green-700 transition hover:text-green-950"
        >
          <ArrowLeft size={18} />
          {t("backToMarketplace")}
        </Link>

        <div className="grid gap-8 lg:grid-cols-3">
          {/* Product information */}
          <div className="space-y-6 lg:col-span-2">
            <section className="overflow-hidden rounded-2xl border border-gray-200 bg-white">
              <div className="flex h-52 items-center justify-center bg-green-50">
                <div className="rounded-3xl bg-white p-8 text-green-700 shadow-sm">
                  <Sprout size={64} />
                </div>
              </div>

              <div className="p-6 md:p-8">
                <div className="mb-4 flex flex-wrap items-center gap-3">
                  <span className="rounded-full bg-green-100 px-3 py-1 text-xs font-semibold text-green-800">
                    {t(categoryTranslations[product.category]) ||
                      product.category}
                  </span>

                  <span
                    className={`rounded-full px-3 py-1 text-xs font-semibold ${
                      product.status === "available"
                        ? "bg-green-100 text-green-800"
                        : "bg-gray-100 text-gray-600"
                    }`}
                  >
                    {product.status === "available"
                      ? t("available")
                      : t("unavailable")}
                  </span>
                </div>

                <h1 className="text-3xl font-bold text-green-950">
                  {product.name}
                </h1>

                <p className="mt-4 flex items-center gap-2 text-sm text-gray-500">
                  <MapPin size={18} />
                  {product.location}
                </p>

                <div className="my-7 border-t border-gray-100" />

                <h2 className="mb-3 text-lg font-bold text-green-950">
                  {t("productDescription")}
                </h2>

                <p className="whitespace-pre-line text-sm leading-8 text-gray-600">
                  {product.description || "—"}
                </p>
              </div>
            </section>

            {/* Product specifications */}
            <section className="rounded-2xl border border-gray-200 bg-white p-6 md:p-8">
              <h2 className="mb-6 text-xl font-bold text-green-950">
                {t("productInformation")}
              </h2>

              <div className="grid gap-6 sm:grid-cols-2">
                <div className="flex items-start gap-3">
                  <div className="rounded-xl bg-green-50 p-3 text-green-700">
                    <Package size={21} />
                  </div>

                  <div>
                    <p className="text-sm text-gray-500">
                      {t("availableQuantity")}
                    </p>
                    <p className="mt-1 font-semibold text-green-950">
                      {product.quantity} {product.unit}
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <div className="rounded-xl bg-green-50 p-3 text-green-700">
                    <MapPin size={21} />
                  </div>

                  <div>
                    <p className="text-sm text-gray-500">
                      {t("productLocation")}
                    </p>
                    <p className="mt-1 font-semibold text-green-950">
                      {product.location}
                    </p>
                  </div>
                </div>
              </div>
            </section>

            {/* Farmer information and contact */}
            {farmer && (
              <section className="rounded-2xl border border-gray-200 bg-white p-6 md:p-8">
                <h2 className="mb-6 text-xl font-bold text-green-950">
                  {t("farmerInformation")}
                </h2>

                <div className="mb-6 flex items-center gap-4">
                  <div className="rounded-full bg-green-100 p-4 text-green-800">
                    <User size={28} />
                  </div>

                  <div>
                    <p className="text-xs text-gray-500">
                      {t("farmerName")}
                    </p>

                    <h3 className="font-bold text-green-950">
                      {farmer.name}
                    </h3>

                    {farmer.location && (
                      <p className="mt-1 flex items-center gap-1 text-sm text-gray-500">
                        <MapPin size={14} />
                        {farmer.location}
                      </p>
                    )}
                  </div>
                </div>

                {farmer.phone ? (
                  <div className="space-y-3">
                    <div className="rounded-xl border border-gray-200 bg-gray-50 p-4">
                      <p className="mb-2 text-xs font-semibold uppercase tracking-wider text-gray-500">
                        Phone Number
                      </p>

                      <div className="flex flex-wrap items-center justify-between gap-3">
                        <p className="text-xl font-bold tracking-wide text-gray-900">
                          {farmer.phone}
                        </p>

                        <button
                          type="button"
                          onClick={() => handleCopyPhone(farmer.phone)}
                          className="flex items-center gap-2 rounded-lg border border-gray-200 bg-white px-3 py-2 text-sm font-semibold text-gray-700 transition hover:bg-green-50 hover:text-green-800"
                        >
                          {copied ? (
                            <>
                              <Check size={16} />
                              Copied!
                            </>
                          ) : (
                            <>
                              <Copy size={16} />
                              Copy Number
                            </>
                          )}
                        </button>
                      </div>
                    </div>

                    <a
                      href={`tel:${farmer.phone}`}
                      className="flex w-full items-center justify-center gap-2 rounded-xl bg-green-700 px-4 py-3.5 text-sm font-bold text-white transition hover:bg-green-800"
                    >
                      <Phone size={19} />
                      Call Farmer
                    </a>

                    <a
                      href={`https://wa.me/${whatsappNumber}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex w-full items-center justify-center gap-2 rounded-xl bg-[#25D366] px-4 py-3.5 text-sm font-bold text-white transition hover:bg-[#1da851]"
                    >
                      <MessageCircle size={19} />
                      Contact on WhatsApp
                    </a>
                  </div>
                ) : (
                  <div className="rounded-xl bg-gray-50 p-4 text-sm text-gray-500">
                    The farmer has not provided a phone number.
                  </div>
                )}
              </section>
            )}
          </div>

          {/* Price and inquiry */}
          <aside className="space-y-6">
            <section className="rounded-2xl border border-gray-200 bg-white p-6 shadow-sm">
              <p className="text-sm text-gray-500">
                {t("priceLabel")}
              </p>

              <h2 className="mt-2 text-3xl font-bold text-green-800">
                {Number(product.price).toLocaleString()} ETB
              </h2>

              <p className="mt-1 text-sm text-gray-500">
                / {product.unit}
              </p>

              <div className="my-6 border-t border-gray-100" />

              <div className="flex items-center justify-between text-sm">
                <span className="text-gray-500">
                  {t("availableQuantity")}
                </span>

                <span className="font-semibold text-green-950">
                  {product.quantity} {product.unit}
                </span>
              </div>
            </section>

            {/* Buyer inquiry */}
            <section className="rounded-2xl border border-gray-200 bg-white p-6 shadow-sm">
              <div className="mb-5 flex items-center gap-3">
                <div className="rounded-xl bg-green-100 p-3 text-green-800">
                  <MessageSquare size={22} />
                </div>

                <div>
                  <h2 className="font-bold text-green-950">
                    {t("inquiryTitle")}
                  </h2>

                  <p className="mt-1 text-xs text-gray-500">
                    {t("inquiryDescription")}
                  </p>
                </div>
              </div>

              {success && (
                <div className="mb-4 flex gap-2 rounded-xl bg-green-50 p-3 text-sm text-green-800">
                  <CheckCircle size={18} className="shrink-0" />
                  {success}
                </div>
              )}

              {error && product && (
                <div className="mb-4 rounded-xl bg-red-50 p-3 text-sm text-red-700">
                  {error}
                </div>
              )}

              {canInquire ? (
                <form onSubmit={handleInquiry}>
                  <label className="mb-2 block text-sm font-semibold text-gray-700">
                    {t("inquiryMessage")}
                  </label>

                  <textarea
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder={t("inquiryPlaceholder")}
                    maxLength={1000}
                    rows={5}
                    required
                    className="w-full resize-none rounded-xl border border-gray-200 p-3 text-sm outline-none transition focus:border-green-600 focus:ring-2 focus:ring-green-100"
                  />

                  <p className="mt-1 text-right text-xs text-gray-400">
                    {message.length}/1000
                  </p>

                  <button
                    type="submit"
                    disabled={sending || !message.trim()}
                    className="btn-primary mt-4 flex w-full items-center justify-center gap-2 disabled:cursor-not-allowed disabled:opacity-60"
                  >
                    {sending ? (
                      <LoaderCircle size={18} className="animate-spin" />
                    ) : (
                      <MessageSquare size={18} />
                    )}

                    {sending
                      ? t("sendingMessage")
                      : t("sendMessage")}
                  </button>
                </form>
              ) : (
                <div className="rounded-xl bg-green-50 p-4 text-sm leading-6 text-green-800">
                  {isOwner
                    ? t("ownProductInquiry")
                    : isFarmer
                      ? t("buyerOnlyInquiry")
                      : !user
                        ? t("loginToInquire")
                        : t("unavailable")}

                  {!user && (
                    <Link
                      to="/login"
                      className="mt-3 block font-bold underline"
                    >
                      {t("loginRequired")}
                    </Link>
                  )}
                </div>
              )}
            </section>
          </aside>
        </div>
      </div>
    </div>
  );
};

export default ProductDetails;
