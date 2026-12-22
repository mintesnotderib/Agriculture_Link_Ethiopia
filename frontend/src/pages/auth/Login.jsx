
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import {
  Sprout,
  Mail,
  Lock,
  Eye,
  EyeOff,
  LoaderCircle,
  AlertCircle,
  ArrowRight,
  ShieldCheck,
} from "lucide-react";

import { useAuth } from "../../context/AuthContext";
import { useLanguage } from "../../context/LanguageContext";

const Login = () => {
  const navigate = useNavigate();
  const { login } = useAuth();
  const { t } = useLanguage();

  const [formData, setFormData] = useState({
    email: "",
    password: "",
  });

  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleChange = (e) => {
    setFormData((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      setLoading(true);
      setError("");

      const loggedInUser = await login(formData);

      const dashboards = {
        farmer: "/farmer/dashboard",
        buyer: "/buyer/dashboard",
        admin: "/admin/dashboard",
      };

      navigate(dashboards[loggedInUser.role] || "/", {
        replace: true,
      });
    } catch (err) {
      setError(
        err.response?.data?.message || t("loginErrorFallback")
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-[85vh] bg-[#f6f8f4] px-4 py-10 sm:px-6 lg:py-16">
      <div className="mx-auto grid max-w-5xl overflow-hidden rounded-3xl border border-gray-200 bg-white shadow-xl shadow-green-950/5 lg:grid-cols-2">

        {/* Left information panel */}
        <div className="relative hidden flex-col justify-between overflow-hidden bg-[#153c2b] p-10 text-white lg:flex xl:p-14">
          <div className="absolute -right-24 -top-24 h-80 w-80 rounded-full border-[45px] border-white/5" />
          <div className="absolute -bottom-32 -left-20 h-96 w-96 rounded-full border-[55px] border-white/5" />

          <Link to="/" className="relative z-10 flex items-center gap-3">
            <div className="rounded-xl bg-white/10 p-2.5">
              <Sprout size={30} />
            </div>
            <span className="text-xl font-bold tracking-tight">
              AgriLink Ethiopia
            </span>
          </Link>

          <div className="relative z-10 max-w-md">
            <span className="mb-5 inline-flex rounded-full border border-white/20 bg-white/10 px-4 py-2 text-xs font-semibold tracking-widest text-green-100">
              ETHIOPIAN AGRICULTURAL MARKETPLACE
            </span>

            <h2 className="text-4xl font-bold leading-tight xl:text-5xl">
              Connecting farmers.
              <span className="mt-2 block text-green-300">
                Growing opportunities.
              </span>
            </h2>

            <p className="mt-6 max-w-sm text-base leading-8 text-green-100/75">
              Discover agricultural products, connect directly with
              farmers, and build stronger opportunities across Ethiopia.
            </p>

            <div className="mt-10 flex items-center gap-3 text-sm text-green-100/80">
              <ShieldCheck size={20} />
              A marketplace built for Ethiopian agriculture
            </div>
          </div>

          <p className="relative z-10 text-xs text-green-100/50">
            © {new Date().getFullYear()} AgriLink Ethiopia
          </p>
        </div>

        {/* Login form */}
        <div className="flex items-center justify-center px-6 py-12 sm:px-10 lg:px-12 xl:px-16">
          <div className="w-full max-w-md">

            <Link
              to="/"
              className="mb-10 inline-flex items-center gap-2 text-sm font-semibold text-green-700 hover:text-green-900 lg:hidden"
            >
              <Sprout size={22} />
              AgriLink Ethiopia
            </Link>

            <div className="mb-9">
              <p className="mb-3 text-sm font-bold uppercase tracking-widest text-green-700">
                {t("loginButton")}
              </p>

              <h1 className="text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl">
                {t("loginHeading")}
              </h1>

              <p className="mt-3 text-sm leading-7 text-gray-500">
                {t("loginDescription")}
              </p>
            </div>

            {error && (
              <div className="mb-6 flex items-start gap-3 rounded-xl border border-red-100 bg-red-50 p-4 text-sm text-red-700">
                <AlertCircle size={19} className="mt-0.5 shrink-0" />
                <span>{error}</span>
              </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-6">

              {/* Email */}
              <div>
                <label
                  htmlFor="email"
                  className="mb-2 block text-sm font-semibold text-gray-700"
                >
                  {t("authEmail")}
                </label>

                <div className="group flex items-center rounded-xl border border-gray-200 bg-gray-50 transition focus-within:border-green-600 focus-within:bg-white focus-within:ring-4 focus-within:ring-green-600/10">
                  <Mail
                    size={19}
                    className="ml-4 shrink-0 text-gray-400 transition group-focus-within:text-green-700"
                  />

                  <input
                    id="email"
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    placeholder={t("emailPlaceholder")}
                    autoComplete="email"
                    required
                    className="w-full bg-transparent px-3 py-4 text-sm text-gray-900 outline-none placeholder:text-gray-400"
                  />
                </div>
              </div>

              {/* Password */}
              <div>
                <div className="mb-2 flex items-center justify-between">
                  <label
                    htmlFor="password"
                    className="block text-sm font-semibold text-gray-700"
                  >
                    {t("authPassword")}
                  </label>
                </div>

                <div className="group flex items-center rounded-xl border border-gray-200 bg-gray-50 transition focus-within:border-green-600 focus-within:bg-white focus-within:ring-4 focus-within:ring-green-600/10">
                  <Lock
                    size={19}
                    className="ml-4 shrink-0 text-gray-400 transition group-focus-within:text-green-700"
                  />

                  <input
                    id="password"
                    type={showPassword ? "text" : "password"}
                    name="password"
                    value={formData.password}
                    onChange={handleChange}
                    placeholder={t("passwordPlaceholder")}
                    autoComplete="current-password"
                    required
                    className="w-full min-w-0 bg-transparent px-3 py-4 text-sm text-gray-900 outline-none placeholder:text-gray-400"
                  />

                  <button
                    type="button"
                    onClick={() => setShowPassword((prev) => !prev)}
                    aria-label={
                      showPassword ? "Hide password" : "Show password"
                    }
                    className="mr-3 rounded-lg p-2 text-gray-400 transition hover:bg-green-50 hover:text-green-700"
                  >
                    {showPassword ? (
                      <EyeOff size={19} />
                    ) : (
                      <Eye size={19} />
                    )}
                  </button>
                </div>
              </div>

              {/* Submit */}
              <button
                type="submit"
                disabled={loading}
                className="flex w-full items-center justify-center gap-3 rounded-xl bg-[#1c5038] px-5 py-4 text-sm font-bold text-white shadow-lg shadow-green-900/15 transition hover:-translate-y-0.5 hover:bg-[#153c2b] hover:shadow-xl disabled:cursor-not-allowed disabled:opacity-60"
              >
                {loading ? (
                  <>
                    <LoaderCircle size={19} className="animate-spin" />
                    {t("loginLoading")}
                  </>
                ) : (
                  <>
                    {t("loginButton")}
                    <ArrowRight size={19} />
                  </>
                )}
              </button>
            </form>

            <div className="my-8 border-t border-gray-100" />

            <p className="text-center text-sm text-gray-500">
              {t("noAccountYet")}{" "}
              <Link
  to="/register"
  className="font-bold text-green-700 hover:!text-green-900 transition-colors duration-200 cursor-pointer"
>
  {t("registerHere")}
</Link>
            </p>

            <p className="mt-8 text-center text-xs text-gray-400">
              AgriLink Ethiopia · Agriculture for a stronger future
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Login;
