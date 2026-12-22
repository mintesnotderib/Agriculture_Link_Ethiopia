
import { useEffect, useState } from "react";
import { Link, useSearchParams } from "react-router-dom";
import {
  Search,
  MapPin,
  Package,
  SlidersHorizontal,
  Sprout,
  ArrowUpRight,
  RefreshCw,
} from "lucide-react";
import api from "../services/api";
import { useLanguage } from "../context/LanguageContext";

const categories = [
  "All Categories",
  "Cereals",
  "Vegetables",
  "Fruits",
  "Pulses",
  "Coffee",
  "Livestock",
  "Dairy",
  "Other",
];

const categoryTranslations = {
  "All Categories": "allCategories",
  Cereals: "cereals",
  Vegetables: "vegetables",
  Fruits: "fruits",
  Pulses: "pulses",
  Coffee: "coffee",
  Livestock: "livestock",
  Dairy: "dairy",
  Other: "other",
};

const Marketplace = () => {
  const { t } = useLanguage();
  const [searchParams, setSearchParams] = useSearchParams();

  const [products, setProducts] = useState([]);
  const [search, setSearch] = useState(searchParams.get("search") || "");
  const [category, setCategory] = useState("");
  const [location, setLocation] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const fetchProducts = async (filters = {}) => {
    try {
      setLoading(true);
      setError("");

      const params = {};

      if (filters.search?.trim()) params.search = filters.search.trim();
      if (filters.category) params.category = filters.category;
      if (filters.location?.trim()) params.location = filters.location.trim();

      const { data } = await api.get("/products", { params });

      setProducts(data.products || []);
    } catch (err) {
      setError(err.response?.data?.message || t("loadProductsError"));
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    const initialSearch = searchParams.get("search") || "";
    setSearch(initialSearch);

    fetchProducts({
      search: initialSearch,
      category,
      location,
    });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const handleSearch = (e) => {
    e.preventDefault();

    setSearchParams(search.trim() ? { search: search.trim() } : {});

    fetchProducts({
      search,
      category,
      location,
    });
  };

  const handleCategoryChange = (value) => {
    setCategory(value);
    fetchProducts({ search, category: value, location });
  };

  const handleLocationChange = (e) => {
    setLocation(e.target.value);
  };

  const clearFilters = () => {
    setSearch("");
    setCategory("");
    setLocation("");
    setSearchParams({});
    fetchProducts({});
  };

  return (
    <div className="min-h-screen bg-[#faf9f4]">
      <section className="bg-green-950 py-16 text-white">
        <div className="container-main">
          <span className="mb-4 inline-block rounded-full border border-white/20 px-4 py-2 text-xs font-semibold tracking-wider text-green-200">
            {t("marketplaceLabel")}
          </span>

          <h1 className="max-w-3xl text-3xl font-bold leading-tight md:text-5xl">
            {t("marketplaceTitle")}
          </h1>

          <p className="mt-5 max-w-2xl text-sm leading-7 text-green-100/75 md:text-base">
            {t("marketplaceDescription")}
          </p>
        </div>
      </section>

      <section className="container-main py-12">
        <div className="mb-8">
          <div className="mb-5 flex items-center gap-3">
            <div className="rounded-xl bg-green-100 p-3 text-green-800">
              <SlidersHorizontal size={22} />
            </div>
            <div>
              <h2 className="text-xl font-bold text-green-950">
                {t("findProducts")}
              </h2>
              <p className="text-sm text-gray-500">
                {t("marketplaceDescription")}
              </p>
            </div>
          </div>

          <form
            onSubmit={handleSearch}
            className="grid gap-3 rounded-2xl border border-gray-200 bg-white p-4 shadow-sm md:grid-cols-12"
          >
            <div className="relative md:col-span-5">
              <Search
                size={19}
                className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400"
              />
              <input
                type="text"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder={t("searchProducts")}
                className="w-full rounded-xl border border-gray-200 py-3 pl-11 pr-4 outline-none transition focus:border-green-600 focus:ring-2 focus:ring-green-100"
              />
            </div>

            <div className="md:col-span-3">
              <select
                value={category}
                onChange={(e) => handleCategoryChange(e.target.value)}
                className="w-full rounded-xl border border-gray-200 bg-white px-4 py-3 outline-none focus:border-green-600"
              >
                {categories.map((item) => (
                  <option
                    key={item}
                    value={item === "All Categories" ? "" : item}
                  >
                    {t(categoryTranslations[item])}
                  </option>
                ))}
              </select>
            </div>

            <div className="relative md:col-span-2">
              <MapPin
                size={18}
                className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
              />
              <input
                type="text"
                value={location}
                onChange={handleLocationChange}
                placeholder={t("locationPlaceholder")}
                className="w-full rounded-xl border border-gray-200 py-3 pl-9 pr-3 outline-none focus:border-green-600"
              />
            </div>

            <button
              type="submit"
              className="btn-primary flex items-center justify-center gap-2 md:col-span-2"
            >
              <Search size={18} />
              {t("searchButton")}
            </button>
          </form>

          <button
            onClick={clearFilters}
            className="mt-4 flex items-center gap-2 text-sm font-semibold text-green-700 hover:text-green-900"
          >
            <RefreshCw size={15} />
            {t("clearFilters")}
          </button>
        </div>

        <div className="mb-6 flex flex-wrap items-end justify-between gap-3">
          <div>
            <h2 className="text-2xl font-bold text-green-950">
              {t("availableProducts")}
            </h2>
            <p className="mt-1 text-sm text-gray-500">
              {t("listedByFarmers")}
            </p>
          </div>

          <span className="rounded-full bg-green-100 px-4 py-2 text-sm font-semibold text-green-800">
            {products.length} {t("productsCount")}
          </span>
        </div>

        {loading ? (
          <div className="flex min-h-64 items-center justify-center">
            <div className="flex items-center gap-3 text-green-800">
              <RefreshCw className="animate-spin" size={22} />
              <span>{t("loadingProducts")}</span>
            </div>
          </div>
        ) : error ? (
          <div className="rounded-2xl border border-red-200 bg-red-50 p-8 text-center">
            <p className="mb-4 text-red-700">{error}</p>
            <button
              onClick={() => fetchProducts({ search, category, location })}
              className="btn-primary"
            >
              {t("tryAgain")}
            </button>
          </div>
        ) : products.length === 0 ? (
          <div className="rounded-2xl border border-dashed border-gray-300 bg-white px-6 py-16 text-center">
            <Package size={42} className="mx-auto mb-4 text-gray-400" />
            <h3 className="text-xl font-bold text-green-950">
              {t("noProductsFound")}
            </h3>
            <p className="mt-2 text-sm text-gray-500">
              {t("noProductsDescription")}
            </p>
          </div>
        ) : (
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {products.map((product) => (
              <article
                key={product._id}
                className="card-hover overflow-hidden rounded-2xl border border-gray-200 bg-white"
              >
                <div className="flex h-36 items-center justify-center bg-green-50">
                  <div className="rounded-2xl bg-white p-5 text-green-700 shadow-sm">
                    <Sprout size={42} />
                  </div>
                </div>

                <div className="p-5">
                  <span className="rounded-full bg-green-100 px-3 py-1 text-xs font-semibold text-green-800">
                    {t(categoryTranslations[product.category]) ||
                      product.category}
                  </span>

                  <h3 className="mt-4 text-lg font-bold text-green-950">
                    {product.name}
                  </h3>

                  <p className="mt-2 flex items-center gap-1 text-sm text-gray-500">
                    <MapPin size={15} />
                    {product.location}
                  </p>

                  <div className="mt-5 flex items-end justify-between border-t border-gray-100 pt-4">
                    <div>
                      <p className="text-xs text-gray-500">
                        {t("priceLabel")}
                      </p>
                      <p className="text-xl font-bold text-green-800">
                        {Number(product.price).toLocaleString()} ETB
                      </p>
                      <p className="text-xs text-gray-500">
                        / {product.unit}
                      </p>
                    </div>

                    <Link
                      to={`/products/${product._id}`}
                      className="flex items-center gap-1 text-sm font-semibold text-green-700 hover:text-green-900"
                    >
                      {t("viewDetails")}
                      <ArrowUpRight size={16} />
                    </Link>
                  </div>
                </div>
              </article>
            ))}
          </div>
        )}
      </section>
    </div>
  );
};

export default Marketplace;
