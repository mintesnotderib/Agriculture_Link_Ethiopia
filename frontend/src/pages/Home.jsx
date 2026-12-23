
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
  LoaderCircle,
  Leaf,
  Truck,
  CheckCircle2,
} from "lucide-react";

import api from "../services/api";
import { useLanguage } from "../context/LanguageContext";
import "./Home.css";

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
        const result =
          response.data.products || response.data.data || [];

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

    navigate(
      `/marketplace${
        search.trim()
          ? `?search=${encodeURIComponent(search.trim())}`
          : ""
      }`
    );
  };

  const steps = [
    {
      number: "01",
      icon: Search,
      title: t("stepOneTitle"),
      description: t("stepOneDescription"),
    },
    {
      number: "02",
      icon: Handshake,
      title: t("stepTwoTitle"),
      description: t("stepTwoDescription"),
    },
    {
      number: "03",
      icon: ShoppingBasket,
      title: t("stepThreeTitle"),
      description: t("stepThreeDescription"),
    },
  ];

  const benefits = [
    {
      icon: TrendingUp,
      title: t("benefitOneTitle"),
      description: t("benefitOneDescription"),
    },
    {
      icon: Sprout,
      title: t("benefitTwoTitle"),
      description: t("benefitTwoDescription"),
    },
    {
      icon: ShieldCheck,
      title: t("benefitThreeTitle"),
      description: t("benefitThreeDescription"),
    },
  ];

  return (
    <main className="home-page">

      {/* HERO */}
      <section className="home-hero">
        <div className="home-hero-decoration home-decoration-one" />
        <div className="home-hero-decoration home-decoration-two" />

        <div className="home-container home-hero-grid">

          <div className="home-hero-content">
            <div className="home-eyebrow">
              <Sprout size={17} />
              <span>{t("trustedPlatform")}</span>
            </div>

            <h1>
              {t("heroTitle")}
            </h1>

            <p className="home-hero-description">
              {t("heroDescription")}
            </p>

            <div className="home-hero-actions">
              <Link to="/marketplace" className="home-btn home-btn-primary">
                {t("exploreProducts")}
                <ArrowRight size={19} />
              </Link>

              <Link to="/register" className="home-btn home-btn-outline">
                {t("joinAsFarmer")}
              </Link>
            </div>

            <div className="home-trust-row">
              <div className="home-trust-item">
                <Users size={20} />
                <span>{t("farmers")}</span>
              </div>

              <div className="home-trust-item">
                <Wheat size={20} />
                <span>{t("products")}</span>
              </div>

              <div className="home-trust-item">
                <Handshake size={20} />
                <span>{t("directTrade")}</span>
              </div>
            </div>
          </div>

          {/* Hero visual – no mismatched background photo */}
          <div className="home-hero-visual">
            <div className="home-visual-card">
              <div className="home-visual-top">
                <span className="home-visual-icon">
                  <Leaf size={24} />
                </span>
                <span className="home-visual-label">
                  AGRILINK ETHIOPIA
                </span>
              </div>

              <div className="home-visual-main">
                <div className="home-visual-circle">
                  <Wheat size={90} strokeWidth={1.2} />
                </div>

                <h2>From Farm</h2>
                <span className="home-visual-arrow">
                  <ArrowRight size={24} />
                </span>
                <h2>To Market</h2>

                <p>
                  Connecting farmers and buyers through one marketplace.
                </p>
              </div>

              <div className="home-visual-footer">
                <span>
                  <CheckCircle2 size={16} />
                  Direct connections
                </span>
                <span>ETHIOPIA</span>
              </div>
            </div>

            <div className="home-floating-card">
              <div className="home-floating-icon">
                <Truck size={21} />
              </div>
              <div>
                <strong>Better connections</strong>
                <span>For farmers and buyers</span>
              </div>
            </div>
          </div>

        </div>
      </section>

      {/* SEARCH */}
      <section className="home-search-section">
        <div className="home-container">
          <form className="home-search-box" onSubmit={handleSearch}>
            <div className="home-search-input">
              <Search size={23} />
              <input
                type="text"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder={t("searchPlaceholder")}
              />
            </div>

            <button type="submit" className="home-search-button">
              {t("browseProducts")}
              <ArrowRight size={18} />
            </button>
          </form>
        </div>
      </section>

      {/* FEATURED PRODUCTS */}
      <section className="home-section home-products-section">
        <div className="home-container">

          <div className="home-section-heading">
            <div>
              <span className="home-section-label">
                AGRILINK MARKETPLACE
              </span>

              <h2>{t("featuredProducts")}</h2>

              <p>{t("featuredDescription")}</p>
            </div>

            <Link to="/marketplace" className="home-text-link">
              {t("viewAll")}
              <ArrowRight size={18} />
            </Link>
          </div>

          {loading ? (
            <div className="home-loading">
              <LoaderCircle size={34} className="home-spinner" />
            </div>
          ) : products.length === 0 ? (
            <div className="home-empty">
              <ShoppingBasket size={42} />
              <p>{t("noProducts")}</p>
              <Link to="/marketplace">
                {t("browseProducts")}
              </Link>
            </div>
          ) : (
            <div className="home-product-grid">
              {products.map((product) => (
                <Link
                  to={`/products/${product._id}`}
                  key={product._id}
                  className="home-product-card"
                >
                  <div className="home-product-image">
                    {product.image ? (
                      <img
                        src={product.image}
                        alt={product.name}
                        loading="lazy"
                      />
                    ) : (
                      <div className="home-product-placeholder">
                        <Wheat size={50} />
                      </div>
                    )}

                    <span className="home-product-category">
                      {product.category}
                    </span>
                  </div>

                  <div className="home-product-details">
                    <h3>{product.name}</h3>

                    <p className="home-product-location">
                      <MapPin size={15} />
                      {product.location}
                    </p>

                    <div className="home-product-bottom">
                      <div>
                        <strong>
                          {Number(product.price).toLocaleString()} ETB
                        </strong>
                        <span>/ {product.unit}</span>
                      </div>

                      <span className="home-product-arrow">
                        <ArrowRight size={19} />
                      </span>
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          )}

        </div>
      </section>

      {/* HOW IT WORKS */}
      <section className="home-section home-process-section">
        <div className="home-container">

          <div className="home-centered-heading">
            <span className="home-section-label">
              SIMPLE PROCESS
            </span>

            <h2>{t("howItWorks")}</h2>
            <p>{t("howDescription")}</p>
          </div>

          <div className="home-steps-grid">
            {steps.map((step) => {
              const Icon = step.icon;

              return (
                <article className="home-step-card" key={step.number}>
                  <div className="home-step-top">
                    <div className="home-step-icon">
                      <Icon size={27} />
                    </div>

                    <span>{step.number}</span>
                  </div>

                  <h3>{step.title}</h3>
                  <p>{step.description}</p>
                </article>
              );
            })}
          </div>

        </div>
      </section>

      {/* BENEFITS */}
      <section className="home-section home-benefits-section">
        <div className="home-container">

          <div className="home-section-heading">
            <div>
              <span className="home-section-label">
                BUILT FOR AGRICULTURE
              </span>

              <h2>{t("whyAgriLink")}</h2>
              <p>{t("whyDescription")}</p>
            </div>
          </div>

          <div className="home-benefits-grid">
            {benefits.map((benefit) => {
              const Icon = benefit.icon;

              return (
                <article className="home-benefit-card" key={benefit.title}>
                  <div className="home-benefit-icon">
                    <Icon size={25} />
                  </div>

                  <div>
                    <h3>{benefit.title}</h3>
                    <p>{benefit.description}</p>
                  </div>
                </article>
              );
            })}
          </div>

        </div>
      </section>

      {/* CTA */}
      <section className="home-cta-section">
        <div className="home-container home-cta-content">
          <div className="home-cta-icon">
            <Sprout size={34} />
          </div>

          <span>GROW TOGETHER</span>

          <h2>{t("ctaTitle")}</h2>
          <p>{t("ctaDescription")}</p>

          <Link to="/register" className="home-btn home-btn-primary">
            {t("startToday")}
            <ArrowRight size={19} />
          </Link>
        </div>
      </section>

    </main>
  );
};

export default Home;
