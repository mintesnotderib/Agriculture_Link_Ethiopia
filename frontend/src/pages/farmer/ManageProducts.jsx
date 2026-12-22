
import { useCallback, useEffect, useState } from "react";
import { Link } from "react-router-dom";
import {
  Plus,
  Search,
  Sprout,
  Edit3,
  Trash2,
  X,
  Save,
  RefreshCw,
  Package,
  MapPin,
  AlertCircle,
  CheckCircle2,
  ArrowLeft,
} from "lucide-react";
import api from "../../services/api";
import { useLanguage } from "../../context/LanguageContext";

const initialForm = {
  name: "",
  category: "Cereals",
  description: "",
  price: "",
  quantity: "",
  unit: "kg",
  location: "",
};

const ManageProducts = () => {
  const { language, t } = useLanguage();
  const isAmharic = language === "am";

  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("all");
  const [modalOpen, setModalOpen] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [form, setForm] = useState(initialForm);

  const text = {
    title: isAmharic ? "የእኔ ምርቶች" : "Manage Products",
    subtitle: isAmharic
      ? "የግብርና ምርቶችዎን ያስተዳድሩ።"
      : "Create, update and manage your agricultural listings.",
    add: isAmharic ? "አዲስ ምርት ጨምር" : "Add Product",
    search: isAmharic ? "ምርቶችን ፈልግ..." : "Search products...",
    all: isAmharic ? "ሁሉም" : "All",
    available: isAmharic ? "የሚገኝ" : "Available",
    unavailable: isAmharic ? "የማይገኝ" : "Unavailable",
    name: isAmharic ? "የምርት ስም" : "Product Name",
    category: isAmharic ? "ምድብ" : "Category",
    description: isAmharic ? "መግለጫ" : "Description",
    price: isAmharic ? "ዋጋ (ብር)" : "Price (ETB)",
    quantity: isAmharic ? "መጠን" : "Quantity",
    unit: isAmharic ? "መለኪያ" : "Unit",
    location: isAmharic ? "አካባቢ" : "Location",
    save: isAmharic ? "አስቀምጥ" : "Save Product",
    update: isAmharic ? "አዘምን" : "Update Product",
    cancel: isAmharic ? "ሰርዝ" : "Cancel",
    edit: isAmharic ? "አስተካክል" : "Edit",
    delete: isAmharic ? "ሰርዝ" : "Delete",
    loading: isAmharic ? "በመጫን ላይ..." : "Loading products...",
    empty: isAmharic ? "ምንም ምርት የለም" : "No products found",
    emptyDescription: isAmharic
      ? "የመጀመሪያውን ምርት ይጨምሩ።"
      : "Start by adding your first agricultural product.",
    confirmDelete: isAmharic
      ? "ይህን ምርት መሰረዝ ይፈልጋሉ?"
      : "Are you sure you want to delete this product?",
    createSuccess: isAmharic
      ? "ምርት በተሳካ ሁኔታ ተጨምሯል።"
      : "Product created successfully.",
    updateSuccess: isAmharic
      ? "ምርት በተሳካ ሁኔታ ተዘምኗል።"
      : "Product updated successfully.",
    deleteSuccess: isAmharic ? "ምርት ተሰርዟል።" : "Product deleted successfully.",
    saveError: isAmharic
      ? "ምርቱን ማስቀመጥ አልተቻለም።"
      : "Unable to save product.",
    required: isAmharic
      ? "እባክዎ ሁሉንም መስኮች ይሙሉ።"
      : "Please complete all required fields.",
    back: isAmharic ? "ወደ ዳሽቦርድ" : "Back to Dashboard",
    newTitle: isAmharic ? "አዲስ ምርት ይፍጠሩ" : "Create New Product",
    editTitle: isAmharic ? "ምርት ያስተካክሉ" : "Edit Product",
    cereals: isAmharic ? "እህሎች" : "Cereals",
    vegetables: isAmharic ? "አትክልቶች" : "Vegetables",
    fruits: isAmharic ? "ፍራፍሬዎች" : "Fruits",
    pulses: isAmharic ? "ጥራጥሬዎች" : "Pulses",
    coffee: isAmharic ? "ቡና" : "Coffee",
    livestock: isAmharic ? "እንስሳት" : "Livestock",
    dairy: isAmharic ? "የወተት ተዋጽኦዎች" : "Dairy",
    other: isAmharic ? "ሌሎች" : "Other",
  };

  const categories = [
    { value: "Cereals", label: text.cereals },
    { value: "Vegetables", label: text.vegetables },
    { value: "Fruits", label: text.fruits },
    { value: "Pulses", label: text.pulses },
    { value: "Coffee", label: text.coffee },
    { value: "Livestock", label: text.livestock },
    { value: "Dairy", label: text.dairy },
    { value: "Other", label: text.other },
  ];

  // Keep stored values in English; translate only displayed labels.
  const units = [
    { value: "kg", label: t("unitKg") },
    { value: "quintal", label: t("unitQuintal") },
    { value: "ton", label: t("unitTon") },
    { value: "piece", label: t("unitPiece") },
    { value: "liter", label: t("unitLiter") },
    { value: "bag", label: t("unitBag") },
  ];

  const getUnitLabel = (value) =>
    units.find((unit) => unit.value === value)?.label || value;

  const fetchProducts = useCallback(async () => {
    try {
      setError("");
      const { data } = await api.get("/products/my-products");
      setProducts(data.products || []);
    } catch (err) {
      setError(err.response?.data?.message || "Unable to load products.");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchProducts();
  }, [fetchProducts]);

  const openCreateModal = () => {
    setEditingId(null);
    setForm(initialForm);
    setError("");
    setSuccess("");
    setModalOpen(true);
  };

  const openEditModal = (product) => {
    setEditingId(product._id);
    setForm({
      name: product.name || "",
      category: product.category || "Cereals",
      description: product.description || "",
      price: product.price ?? "",
      quantity: product.quantity ?? "",
      unit: product.unit || "kg",
      location: product.location || "",
    });
    setError("");
    setSuccess("");
    setModalOpen(true);
  };

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setSuccess("");

    if (
      !form.name.trim() ||
      !form.description.trim() ||
      !form.price ||
      !form.quantity ||
      !form.location.trim() ||
      Number(form.price) <= 0 ||
      Number(form.quantity) <= 0
    ) {
      setError(text.required);
      return;
    }

    try {
      setSaving(true);

      if (editingId) {
        await api.put(`/products/${editingId}`, form);
        setSuccess(text.updateSuccess);
      } else {
        await api.post("/products", form);
        setSuccess(text.createSuccess);
      }

      setModalOpen(false);
      setForm(initialForm);
      setEditingId(null);
      await fetchProducts();
    } catch (err) {
      setError(err.response?.data?.message || text.saveError);
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm(text.confirmDelete)) return;

    try {
      setError("");
      setSuccess("");
      await api.delete(`/products/${id}`);
      setSuccess(text.deleteSuccess);
      await fetchProducts();
    } catch (err) {
      setError(err.response?.data?.message || "Unable to delete product.");
    }
  };

  const toggleAvailability = async (product) => {
    try {
      setError("");
      await api.put(`/products/${product._id}`, {
        status: product.status === "available" ? "unavailable" : "available",
      });
      await fetchProducts();
    } catch (err) {
      setError(err.response?.data?.message || "Unable to update product.");
    }
  };

  const filteredProducts = products.filter((product) => {
    const matchesSearch =
      product.name?.toLowerCase().includes(search.toLowerCase()) ||
      product.category?.toLowerCase().includes(search.toLowerCase()) ||
      product.location?.toLowerCase().includes(search.toLowerCase());

    const matchesFilter =
      filter === "all" || product.status === filter;

    return matchesSearch && matchesFilter;
  });

  return (
    <div className="min-h-screen bg-[#faf9f4] py-8 sm:py-12">
      <div className="container-main">
        <div className="mb-6">
          <Link
            to="/farmer/dashboard"
            className="mb-5 inline-flex items-center gap-2 text-sm font-semibold text-green-700 hover:text-green-900"
          >
            <ArrowLeft size={17} />
            {text.back}
          </Link>

          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
            <div>
              <p className="mb-2 text-sm font-semibold uppercase tracking-wider text-green-700">
                {isAmharic ? "የአርሶ አደር ፓነል" : "FARMER PORTAL"}
              </p>
              <h1 className="text-2xl font-bold text-green-950 sm:text-3xl">
                {text.title}
              </h1>
              <p className="mt-2 text-sm text-gray-500">{text.subtitle}</p>
            </div>

            <button onClick={openCreateModal} className="btn-primary w-fit">
              <Plus size={19} />
              {text.add}
            </button>
          </div>
        </div>

        {error && !modalOpen && (
          <div className="mb-5 flex items-center gap-3 rounded-xl bg-red-50 p-4 text-sm text-red-700">
            <AlertCircle size={19} />
            {error}
          </div>
        )}

        {success && (
          <div className="mb-5 flex items-center gap-3 rounded-xl bg-green-50 p-4 text-sm text-green-700">
            <CheckCircle2 size={19} />
            {success}
            <button
              onClick={() => setSuccess("")}
              className="ml-auto font-bold"
              aria-label="Close"
            >
              <X size={17} />
            </button>
          </div>
        )}

        <div className="mb-6 grid grid-cols-1 gap-4 sm:grid-cols-3">
          <div className="rounded-2xl border border-gray-100 bg-white p-5 shadow-sm">
            <p className="text-sm text-gray-500">{text.all}</p>
            <p className="mt-2 text-3xl font-bold text-green-950">
              {products.length}
            </p>
          </div>
          <div className="rounded-2xl border border-gray-100 bg-white p-5 shadow-sm">
            <p className="text-sm text-gray-500">{text.available}</p>
            <p className="mt-2 text-3xl font-bold text-green-700">
              {products.filter((p) => p.status === "available").length}
            </p>
          </div>
          <div className="rounded-2xl border border-gray-100 bg-white p-5 shadow-sm">
            <p className="text-sm text-gray-500">{text.unavailable}</p>
            <p className="mt-2 text-3xl font-bold text-gray-600">
              {products.filter((p) => p.status === "unavailable").length}
            </p>
          </div>
        </div>

        <section className="overflow-hidden rounded-2xl border border-gray-100 bg-white shadow-sm">
          <div className="flex flex-col justify-between gap-4 border-b border-gray-100 p-5 sm:flex-row sm:items-center">
            <h2 className="text-lg font-bold text-green-950">
              {isAmharic ? "የምርት ዝርዝር" : "Your Listings"}
            </h2>

            <div className="relative w-full sm:max-w-xs">
              <Search
                size={18}
                className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
              />
              <input
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder={text.search}
                className="w-full rounded-lg border border-gray-200 py-2.5 pl-10 pr-4 text-sm outline-none focus:border-green-600 focus:ring-2 focus:ring-green-100"
              />
            </div>
          </div>

          <div className="flex flex-wrap gap-2 px-5 pt-5">
            {[
              { value: "all", label: text.all },
              { value: "available", label: text.available },
              { value: "unavailable", label: text.unavailable },
            ].map((item) => (
              <button
                key={item.value}
                onClick={() => setFilter(item.value)}
                className={`rounded-lg px-4 py-2 text-sm font-semibold transition ${
                  filter === item.value
                    ? "bg-green-900 text-white"
                    : "bg-gray-100 text-gray-600 hover:bg-green-50"
                }`}
              >
                {item.label}
              </button>
            ))}
          </div>

          {loading ? (
            <div className="flex min-h-56 items-center justify-center">
              <RefreshCw size={27} className="animate-spin text-green-700" />
            </div>
          ) : filteredProducts.length === 0 ? (
            <div className="flex min-h-64 flex-col items-center justify-center px-5 text-center">
              <div className="mb-4 rounded-2xl bg-green-50 p-5 text-green-700">
                <Package size={32} />
              </div>
              <h3 className="text-lg font-bold text-green-950">{text.empty}</h3>
              <p className="mt-2 text-sm text-gray-500">{text.emptyDescription}</p>
              <button onClick={openCreateModal} className="btn-primary mt-5">
                <Plus size={17} />
                {text.add}
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 gap-4 p-5 md:grid-cols-2 xl:grid-cols-3">
              {filteredProducts.map((product) => (
                <article
                  key={product._id}
                  className="rounded-xl border border-gray-100 p-5 transition hover:border-green-200 hover:shadow-md"
                >
                  <div className="mb-4 flex items-start justify-between gap-3">
                    <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-green-50 text-green-700">
                      <Sprout size={24} />
                    </div>
                    <span
                      className={`rounded-full px-3 py-1 text-xs font-semibold ${
                        product.status === "available"
                          ? "bg-green-50 text-green-700"
                          : "bg-gray-100 text-gray-600"
                      }`}
                    >
                      {product.status === "available"
                        ? text.available
                        : text.unavailable}
                    </span>
                  </div>

                  <h3 className="text-lg font-bold text-green-950">
                    {product.name}
                  </h3>
                  <p className="mt-1 text-sm text-gray-500">
                    {categories.find((c) => c.value === product.category)?.label ||
                      product.category}
                  </p>

                  <p className="mt-4 text-xl font-bold text-green-800">
                    {Number(product.price).toLocaleString()} ETB
                    <span className="ml-1 text-xs font-normal text-gray-500">
                      / {getUnitLabel(product.unit)}
                    </span>
                  </p>

                  <div className="mt-3 flex flex-wrap gap-3 text-xs text-gray-500">
                    <span>
                      {isAmharic ? "መጠን:" : "Quantity:"} {product.quantity}{" "}
                      {getUnitLabel(product.unit)}
                    </span>
                    <span className="flex items-center gap-1">
                      <MapPin size={13} />
                      {product.location}
                    </span>
                  </div>

                  <p className="mt-4 line-clamp-2 min-h-10 text-sm leading-6 text-gray-500">
                    {product.description}
                  </p>

                  <div className="mt-5 flex flex-wrap gap-2 border-t border-gray-100 pt-4">
                    <button
                      onClick={() => openEditModal(product)}
                      className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-lg bg-green-50 px-3 py-2.5 text-sm font-semibold text-green-800 hover:bg-green-100"
                    >
                      <Edit3 size={15} />
                      {text.edit}
                    </button>

                    <button
                      onClick={() => toggleAvailability(product)}
                      className="rounded-lg bg-amber-50 px-3 py-2.5 text-sm font-semibold text-amber-800 hover:bg-amber-100"
                    >
                      {product.status === "available"
                        ? text.unavailable
                        : text.available}
                    </button>

                    <button
                      onClick={() => handleDelete(product._id)}
                      aria-label={text.delete}
                      className="rounded-lg bg-red-50 p-2.5 text-red-700 hover:bg-red-100"
                    >
                      <Trash2 size={17} />
                    </button>
                  </div>
                </article>
              ))}
            </div>
          )}
        </section>
      </div>

      {modalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center overflow-y-auto bg-black/50 p-4">
          <div className="my-auto w-full max-w-2xl rounded-2xl bg-white shadow-2xl">
            <div className="flex items-center justify-between border-b border-gray-100 p-5 sm:p-6">
              <div>
                <h2 className="text-xl font-bold text-green-950">
                  {editingId ? text.editTitle : text.newTitle}
                </h2>
                <p className="mt-1 text-sm text-gray-500">
                  {text.subtitle}
                </p>
              </div>
              <button
                onClick={() => setModalOpen(false)}
                className="rounded-lg p-2 text-gray-500 hover:bg-gray-100"
                aria-label="Close"
              >
                <X size={21} />
              </button>
            </div>

            <form onSubmit={handleSubmit} className="space-y-4 p-5 sm:p-6">
              {error && (
                <div className="flex items-center gap-2 rounded-lg bg-red-50 p-3 text-sm text-red-700">
                  <AlertCircle size={17} />
                  {error}
                </div>
              )}

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label className="mb-2 block text-sm font-semibold text-gray-700">
                    {text.name} *
                  </label>
                  <input
                    name="name"
                    value={form.name}
                    onChange={handleChange}
                    required
                    maxLength={100}
                    placeholder={isAmharic ? "ለምሳሌ፦ ነጭ ጤፍ" : "e.g. White Teff"}
                    className="w-full rounded-lg border border-gray-200 px-4 py-3 outline-none focus:border-green-600 focus:ring-2 focus:ring-green-100"
                  />
                </div>

                <div>
                  <label className="mb-2 block text-sm font-semibold text-gray-700">
                    {text.category} *
                  </label>
                  <select
                    name="category"
                    value={form.category}
                    onChange={handleChange}
                    className="w-full rounded-lg border border-gray-200 bg-white px-4 py-3 outline-none focus:border-green-600 focus:ring-2 focus:ring-green-100"
                  >
                    {categories.map((category) => (
                      <option key={category.value} value={category.value}>
                        {category.label}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="mb-2 block text-sm font-semibold text-gray-700">
                    {text.price} *
                  </label>
                  <input
                    type="number"
                    name="price"
                    value={form.price}
                    onChange={handleChange}
                    required
                    min="0.01"
                    step="0.01"
                    placeholder="e.g. 120"
                    className="w-full rounded-lg border border-gray-200 px-4 py-3 outline-none focus:border-green-600 focus:ring-2 focus:ring-green-100"
                  />
                </div>

                <div>
                  <label className="mb-2 block text-sm font-semibold text-gray-700">
                    {text.quantity} *
                  </label>
                  <input
                    type="number"
                    name="quantity"
                    value={form.quantity}
                    onChange={handleChange}
                    required
                    min="0.01"
                    step="0.01"
                    placeholder="e.g. 100"
                    className="w-full rounded-lg border border-gray-200 px-4 py-3 outline-none focus:border-green-600 focus:ring-2 focus:ring-green-100"
                  />
                </div>

                <div>
                  <label className="mb-2 block text-sm font-semibold text-gray-700">
                    {text.unit} *
                  </label>
                  <select
                    name="unit"
                    value={form.unit}
                    onChange={handleChange}
                    className="w-full rounded-lg border border-gray-200 bg-white px-4 py-3 outline-none focus:border-green-600 focus:ring-2 focus:ring-green-100"
                  >
                    {units.map((unit) => (
                      <option key={unit.value} value={unit.value}>
                        {unit.label}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="mb-2 block text-sm font-semibold text-gray-700">
                    {text.location} *
                  </label>
                  <input
                    name="location"
                    value={form.location}
                    onChange={handleChange}
                    required
                    placeholder={
                      isAmharic
                        ? "ለምሳሌ፦ ባህር ዳር፣ አማራ"
                        : "e.g. Bahir Dar, Amhara"
                    }
                    className="w-full rounded-lg border border-gray-200 px-4 py-3 outline-none focus:border-green-600 focus:ring-2 focus:ring-green-100"
                  />
                </div>
              </div>

              <div>
                <label className="mb-2 block text-sm font-semibold text-gray-700">
                  {text.description} *
                </label>
                <textarea
                  name="description"
                  value={form.description}
                  onChange={handleChange}
                  required
                  rows={4}
                  maxLength={2000}
                  placeholder={
                    isAmharic
                      ? "ስለ ምርቱ፣ ጥራቱና ሌሎች ዝርዝሮች ይግለጹ..."
                      : "Describe your product, quality and other details..."
                  }
                  className="w-full resize-y rounded-lg border border-gray-200 px-4 py-3 outline-none focus:border-green-600 focus:ring-2 focus:ring-green-100"
                />
              </div>

              <div className="flex flex-col-reverse gap-3 border-t border-gray-100 pt-5 sm:flex-row sm:justify-end">
                <button
                  type="button"
                  onClick={() => setModalOpen(false)}
                  className="btn-secondary"
                >
                  {text.cancel}
                </button>
                <button
                  type="submit"
                  disabled={saving}
                  className="btn-primary disabled:cursor-not-allowed disabled:opacity-60"
                >
                  {saving ? (
                    <RefreshCw size={17} className="animate-spin" />
                  ) : (
                    <Save size={17} />
                  )}
                  {saving
                    ? text.save
                    : editingId
                      ? text.update
                      : text.save}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default ManageProducts;
