
import { Link } from "react-router-dom";
import { Sprout, MapPin, Mail, ArrowUpRight } from "lucide-react";
import { useLanguage } from "../../context/LanguageContext";

const Footer = () => {
  const { t } = useLanguage();

  const quickLinks = [
    { label: t("footerHome"), path: "/" },
    { label: t("footerMarketplace"), path: "/marketplace" },
    { label: t("footerLogin"), path: "/login" },
    { label: t("footerRegister"), path: "/register" },
  ];

  return (
    <footer className="bg-green-950 text-white">
      <div className="container-main grid gap-12 py-14 sm:grid-cols-2 lg:grid-cols-3 lg:gap-16">

        {/* Brand */}
        <div className="max-w-md">
          <Link
            to="/"
            className="mb-5 inline-flex items-center gap-3"
          >
            <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-green-800 text-green-100">
              <Sprout size={27} />
            </div>

            <span className="text-xl font-bold tracking-tight">
              AgriLink <span className="text-green-400">Ethiopia</span>
            </span>
          </Link>

          <p className="text-sm leading-7 text-green-100/70">
            {t("footerDescriptionText")}
          </p>
        </div>

        {/* Quick Links */}
        <div>
          <h3 className="mb-6 text-sm font-bold uppercase tracking-widest text-green-300">
            {t("footerQuickLinks")}
          </h3>

          <nav className="flex flex-col items-start gap-4">
            {quickLinks.map((link) => (
              <Link
                key={link.path}
                to={link.path}
                className="group flex items-center gap-2 text-sm text-green-100/70 transition hover:translate-x-1 hover:text-white"
              >
                {link.label}
                <ArrowUpRight
                  size={14}
                  className="opacity-0 transition group-hover:opacity-100"
                />
              </Link>
            ))}
          </nav>
        </div>

        {/* Our Focus */}
        <div>
          <h3 className="mb-6 text-sm font-bold uppercase tracking-widest text-green-300">
            {t("footerOurFocus")}
          </h3>

          <div className="flex flex-col gap-5">
            <div className="flex items-start gap-3">
              <div className="mt-0.5 rounded-lg bg-green-900 p-2 text-green-300">
                <MapPin size={18} />
              </div>

              <div>
                <p className="text-sm font-medium text-white">
                  {t("footerEthiopia")}
                </p>
                <p className="mt-1 text-xs text-green-100/50">
                  Connecting agricultural communities
                </p>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <div className="mt-0.5 rounded-lg bg-green-900 p-2 text-green-300">
                <Mail size={18} />
              </div>

              <div>
                <p className="text-sm font-medium text-white">
                  {t("footerAgriculturalMarketplace")}
                </p>
                <p className="mt-1 text-xs text-green-100/50">
                  A better way to connect farmers and buyers
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-white/10">
        <div className="container-main flex flex-col items-center justify-between gap-3 py-6 text-center sm:flex-row sm:text-left">
          <p className="text-xs text-green-100/50">
            © {new Date().getFullYear()} AgriLink Ethiopia.{" "}
            {t("footerCopyright")}
          </p>

          <p className="text-xs font-medium text-green-300/70">
            {t("footerTaglineText")}
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
