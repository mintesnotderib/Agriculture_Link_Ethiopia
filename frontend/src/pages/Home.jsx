import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import {
  ArrowRight,
  Search,
  Sprout,
  ShoppingBasket,
  Handshake,
  TrendingUp,
  MapPin,
  Wheat,
  ShieldCheck,
  Users,
  LoaderCircle
} from "lucide-react";
import api from "../services/api";
import { useLanguage } from "../context/LanguageContext";

const heroImage ="/hero-farm.png";

const Home = () => {
  const { t } = useLanguage();
  const navigate = useNavigate();

  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const response = await api.get("/products");
        const result = response.data.products || response.data.data || [];
        setProducts(result.slice(0, 4));
      } catch (error) {
        console.error("Failed to load featured products:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchProducts();
  }, []);

  const handleSearch = (e) => {
    e.preventDefault();
    navigate(`/marketplace${search.trim() ? `?search=${encodeURIComponent(search.trim())}` : ""}`);
  };

  const steps = [
    {
      number: "01",
      icon: Search,
      title: t("stepOneTitle"),
      description: t("stepOneDescription")
    },
    {
      number: "02",
      icon: Handshake,
      title: t("stepTwoTitle"),
      description: t("stepTwoDescription")
    },
    {
      number: "03",
      icon: ShoppingBasket,
      title: t("stepThreeTitle"),
      description: t("stepThreeDescription")
    }
  ];

  const benefits = [
    {
      icon: TrendingUp,
      title: t("benefitOneTitle"),
      description: t("benefitOneDescription")
    },
    {
      icon: Sprout,
      title: t("benefitTwoTitle"),
      description: t("benefitTwoDescription")
    },
    {
      icon: ShieldCheck,
      title: t("benefitThreeTitle"),
      description: t("benefitThreeDescription")
    }
  ];

  return (
    <div className="overflow-hidden">
      {/* Hero */}
      <section className="relative min-h-[620px] bg-green-950">
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{ backgroundImage: `url("${heroImage}")` }}
        />
        <div className="absolute inset-0 bg-gradient-to-r from-green-950 via-green-950/85 to-green-950/30" />

        <div className="container-main relative z-10 flex min-h-[620px] items-center py-20">
          <div className="max-w-3xl fade-up">
            <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 py-2 text-sm text-green-50 backdrop-blur-sm">
              <Sprout size={17} />
              {t("trustedPlatform")}
            </div>

            <h1 className="max-w-3xl text-4xl font-bold leading-tight tracking-tight text-white sm:text-5xl lg:text-6xl">
              {t("heroTitle")}
            </h1>

            <p className="mt-6 max-w-2xl text-base leading-8 text-green-50/80 sm:text-lg">
              {t("heroDescription")}
            </p>

            <div className="mt-9 flex flex-col gap-4 sm:flex-row">
              <Link
                to="/marketplace"
                className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#d7a65b] px-7 py-4 font-semibold text-green-950 transition hover:-translate-y-1 hover:bg-[#e6b96f]"
              >
                {t("exploreProducts")}
                <ArrowRight size={19} />
              </Link>

              <Link
                to="/register"
                className="inline-flex items-center justify-center rounded-xl border border-white/40 px-7 py-4 font-semibold text-white transition hover:bg-white/10"
              >
                {t("joinAsFarmer")}
              </Link>
            </div>

            <div className="mt-12 grid max-w-xl grid-cols-3 gap-5 border-t border-white/20 pt-7">
              <div>
                <Users className="mb-2 text-[#d7a65b]" size={22} />
                <p className="text-sm font-semibold text-white">{t("farmers")}</p>
              </div>
              <div>
                <Wheat className="mb-2 text-[#d7a65b]" size={22} />
                <p className="text-sm font-semibold text-white">{t("products")}</p>
              </div>
              <div>
                <Handshake className="mb-2 text-[#d7a65b]" size={22} />
                <p className="text-sm font-semibold text-white">{t("directTrade")}</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Search */}
      <section className="relative z-20 -mt-8">
        <div className="container-main">
          <form
            onSubmit={handleSearch}
            className="flex flex-col gap-3 rounded-2xl border border-gray-100 bg-white p-4 shadow-xl sm:flex-row sm:items-center"
          >
            <div className="flex flex-1 items-center gap-3 px-3">
              <Search className="shrink-0 text-green-700" size={22} />
              <input
                type="text"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder={t("searchPlaceholder")}
                className="w-full border-0 bg-transparent py-3 text-sm text-gray-800 outline-none placeholder:text-gray-400 focus:ring-0"
              />
            </div>
            <button type="submit" className="btn-primary flex items-center justify-center gap-2">
              <Search size={18} />
              {t("browseProducts")}
            </button>
          </form>
        </div>
      </section>

      {/* Featured products */}
      <section className="section-padding">
        <div className="container-main">
          <div className="mb-10 flex flex-col justify-between gap-5 sm:flex-row sm:items-end">
            <div>
              <span className="text-sm font-bold uppercase tracking-widest text-green-700">
                AgriLink Market
              </span>
              <h2 className="mt-3 text-3xl font-bold tracking-tight text-green-950 sm:text-4xl">
                {t("featuredProducts")}
              </h2>
              <p className="mt-3 max-w-xl text-gray-500">
                {t("featuredDescription")}
              </p>
            </div>

            <Link
              to="/marketplace"
              className="inline-flex items-center gap-2 font-semibold text-green-800 transition hover:text-green-600"
            >
              {t("viewAll")}
              <ArrowRight size={18} />
            </Link>
          </div>

          {loading ? (
            <div className="flex justify-center py-16">
              <LoaderCircle className="animate-spin text-green-700" size={34} />
            </div>
          ) : products.length === 0 ? (
            <div className="rounded-2xl border border-dashed border-green-900/20 bg-white py-16 text-center">
              <ShoppingBasket className="mx-auto mb-4 text-green-700" size={38} />
              <p className="font-medium text-gray-600">{t("noProducts")}</p>
              <Link to="/marketplace" className="mt-4 inline-block font-semibold text-green-800">
                {t("browseProducts")}
              </Link>
            </div>
          ) : (
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {products.map((product) => (
                <Link
                  to={`/products/${product._id}`}
                  key={product._id}
                  className="group overflow-hidden rounded-2xl border border-gray-100 bg-white shadow-sm transition duration-300 hover:-translate-y-2 hover:shadow-xl"
                >
                  <div className="relative h-52 overflow-hidden bg-green-50">
                    {product.image ? (
                      <img
                        src={product.image}
                        alt={product.name}
                        className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                      />
                    ) : (
                      <div className="flex h-full items-center justify-center text-green-700">
                        <Wheat size={48} />
                      </div>
                    )}
                    <span className="absolute left-3 top-3 rounded-full bg-white px-3 py-1 text-xs font-semibold text-green-800 shadow-sm">
                      {product.category}
                    </span>
                  </div>

                  <div className="p-5">
                    <h3 className="truncate text-lg font-bold text-green-950">
                      {product.name}
                    </h3>

                    <p className="mt-2 flex items-center gap-1 text-sm text-gray-500">
                      <MapPin size={15} />
                      {product.location}
                    </p>

                    <div className="mt-5 flex items-center justify-between border-t border-gray-100 pt-4">
                      <div>
                        <p className="text-xl font-bold text-green-800">
                          {Number(product.price).toLocaleString()} ETB
                        </p>
                        <p className="text-xs text-gray-400">
                          / {product.unit}
                        </p>
                      </div>
                      <ArrowRight className="text-green-700 transition group-hover:translate-x-1" size={20} />
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* How it works */}
      <section className="bg-[#f0f4ed] section-padding">
        <div className="container-main">
          <div className="mx-auto mb-14 max-w-2xl text-center">
            <span className="text-sm font-bold uppercase tracking-widest text-green-700">
              Simple Process
            </span>
            <h2 className="mt-3 text-3xl font-bold text-green-950 sm:text-4xl">
              {t("howItWorks")}
            </h2>
            <p className="mt-4 text-gray-500">{t("howDescription")}</p>
          </div>

          <div className="grid gap-7 md:grid-cols-3">
            {steps.map((step) => {
              const Icon = step.icon;

              return (
                <div key={step.number} className="rounded-2xl bg-white p-8 shadow-sm transition hover:-translate-y-1 hover:shadow-lg">
                  <div className="mb-7 flex items-center justify-between">
                    <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-green-100 text-green-800">
                      <Icon size={27} />
                    </div>
                    <span className="text-3xl font-bold text-green-100">
                      {step.number}
                    </span>
                  </div>
                  <h3 className="text-xl font-bold text-green-950">
                    {step.title}
                  </h3>
                  <p className="mt-3 leading-7 text-gray-500">
                    {step.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Benefits */}
      <section className="section-padding">
        <div className="container-main">
          <div className="mb-12 max-w-2xl">
            <span className="text-sm font-bold uppercase tracking-widest text-green-700">
              Built for Agriculture
            </span>
            <h2 className="mt-3 text-3xl font-bold text-green-950 sm:text-4xl">
              {t("whyAgriLink")}
            </h2>
            <p className="mt-4 text-gray-500">{t("whyDescription")}</p>
          </div>

          <div className="grid gap-8 md:grid-cols-3">
            {benefits.map((benefit) => {
              const Icon = benefit.icon;

              return (
                <div key={benefit.title} className="flex gap-5">
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-green-100 text-green-800">
                    <Icon size={24} />
                  </div>
                  <div>
                    <h3 className="font-bold text-green-950">
                      {benefit.title}
                    </h3>
                    <p className="mt-2 text-sm leading-7 text-gray-500">
                      {benefit.description}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Call to action */}
      <section className="bg-green-950 py-20">
        <div className="container-main text-center">
          <Sprout className="mx-auto mb-5 text-[#d7a65b]" size={42} />
          <h2 className="text-3xl font-bold text-white sm:text-4xl">
            {t("ctaTitle")}
          </h2>
          <p className="mx-auto mt-5 max-w-2xl leading-7 text-green-100/70">
            {t("ctaDescription")}
          </p>
          <Link
            to="/register"
            className="mt-8 inline-flex items-center gap-2 rounded-xl bg-[#d7a65b] px-7 py-4 font-semibold text-green-950 transition hover:-translate-y-1 hover:bg-[#e6b96f]"
          >
            {t("startToday")}
            <ArrowRight size={19} />
          </Link>
        </div>
      </section>
    </div>
  );
};

export default Home;