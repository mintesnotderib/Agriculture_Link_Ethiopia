import { useState } from "react";
import { Link, NavLink, useNavigate } from "react-router-dom";
import {
  Menu,
  X,
  Sprout,
  LayoutDashboard,
  LogOut,
  Languages
} from "lucide-react";
import { useAuth } from "../../context/AuthContext";
import { useLanguage } from "../../context/LanguageContext";

const Navbar = () => {
  const [menuOpen, setMenuOpen] = useState(false);
  const { user, logout } = useAuth();
  const { language, changeLanguage, t } = useLanguage();
  const navigate = useNavigate();

  const dashboardPaths = {
    farmer: "/farmer/dashboard",
    buyer: "/buyer/dashboard",
    admin: "/admin/dashboard"
  };

  const dashboardPath = user ? dashboardPaths[user.role] : "/";

  const handleLogout = () => {
    logout();
    setMenuOpen(false);
    navigate("/");
  };

  const toggleLanguage = () => {
    changeLanguage(language === "en" ? "am" : "en");
  };

  const linkClass = ({ isActive }) =>
    `text-sm font-medium transition-colors ${
      isActive
        ? "text-green-800"
        : "text-gray-600 hover:text-green-800"
    }`;

  return (
    <header className="sticky top-0 z-50 border-b border-green-900/10 bg-[#faf9f4]/95 backdrop-blur-md">
      <nav className="container-main flex h-20 items-center justify-between">
        <Link to="/" className="flex items-center gap-2">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-green-900 text-white">
            <Sprout size={24} />
          </div>
          <div>
            <span className="block text-xl font-bold tracking-tight text-green-950">
              AgriLink
            </span>
            <span className="block text-[10px] font-semibold uppercase tracking-[0.2em] text-green-700">
              Ethiopia
            </span>
          </div>
        </Link>

        <div className="hidden items-center gap-7 md:flex">
          <NavLink to="/" className={linkClass}>
            {t("home")}
          </NavLink>

          <NavLink to="/marketplace" className={linkClass}>
            {t("marketplace")}
          </NavLink>

          {user && (
            <NavLink to={dashboardPath} className={linkClass}>
              {t("dashboard")}
            </NavLink>
          )}

          <button
            onClick={toggleLanguage}
            className="flex items-center gap-2 rounded-lg border border-green-900/15 px-3 py-2 text-sm font-semibold text-green-900 transition hover:bg-green-100"
          >
            <Languages size={17} />
            {language === "en" ? "አማርኛ" : "English"}
          </button>

          {user ? (
            <button
              onClick={handleLogout}
              className="flex items-center gap-2 text-sm font-semibold text-gray-600 transition hover:text-red-600"
            >
              <LogOut size={17} />
              {t("logout")}
            </button>
          ) : (
            <div className="flex items-center gap-3">
              <Link
                to="/login"
                className="px-3 py-2 text-sm font-semibold text-green-900 transition hover:text-green-700"
              >
                {t("login")}
              </Link>

              <Link to="/register" className="btn-primary !px-5 !py-2.5">
                {t("getStarted")}
              </Link>
            </div>
          )}
        </div>

        <button
          onClick={() => setMenuOpen(!menuOpen)}
          className="rounded-lg p-2 text-green-950 hover:bg-green-100 md:hidden"
          aria-label="Toggle navigation"
        >
          {menuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </nav>

      {menuOpen && (
        <div className="border-t border-green-900/10 bg-[#faf9f4] px-5 py-5 md:hidden">
          <div className="container-main flex flex-col gap-4">
            <Link onClick={() => setMenuOpen(false)} to="/" className="text-sm font-medium">
              {t("home")}
            </Link>

            <Link onClick={() => setMenuOpen(false)} to="/marketplace" className="text-sm font-medium">
              {t("marketplace")}
            </Link>

            {user && (
              <Link onClick={() => setMenuOpen(false)} to={dashboardPath} className="flex items-center gap-2 text-sm font-medium">
                <LayoutDashboard size={17} />
                {t("dashboard")}
              </Link>
            )}

            <button
              onClick={toggleLanguage}
              className="flex items-center gap-2 text-left text-sm font-semibold text-green-900"
            >
              <Languages size={17} />
              {language === "en" ? "አማርኛ" : "English"}
            </button>

            {user ? (
              <button
                onClick={handleLogout}
                className="flex items-center gap-2 text-left text-sm font-semibold text-red-600"
              >
                <LogOut size={17} />
                {t("logout")}
              </button>
            ) : (
              <>
                <Link onClick={() => setMenuOpen(false)} to="/login" className="text-sm font-semibold text-green-900">
                  {t("login")}
                </Link>

                <Link onClick={() => setMenuOpen(false)} to="/register" className="btn-primary text-center">
                  {t("getStarted")}
                </Link>
              </>
            )}
          </div>
        </div>
      )}
    </header>
  );
};

export default Navbar;