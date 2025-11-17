import { useState } from "react";
import { Menu, X } from "lucide-react";
import { useTranslation } from "react-i18next";
import logo2 from "../../assets/images/logo2.png";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const { t, i18n } = useTranslation();

  const currentLang = i18n.language;

  const sections = [
    { id: "services", label: t("services"), href: "/" },
    { id: "aboutUs", label: t("aboutUs"), href: "/aboutUs" },
    { id: "contactUs", label: t("contactUs"), href: "/contactUs" }
  ];

  const switchLocale = (lang) => {
    i18n.changeLanguage(lang);
    localStorage.setItem('i18nextLng', lang);
  };

  return (
    <header className="fixed top-0 left-0 w-full bg-myPrimary z-50 shadow-md">
      <div className="max-w-7xl mx-auto px-6 lg:px-8 py-3 flex items-center justify-between">

        {/* Logo */}
        <div className="flex-shrink-0 flex items-center gap-3">
          <img src={logo2} alt="Logo" className="w-9" />
          <p className="text-white text-sm">{t("logo-text")}</p>
        </div>

        {/* Desktop Menu */}
        <nav className="hidden md:flex flex-1 justify-center gap-6 text-sm lg:text-base text-white">
          {sections.map((section) => (
            <a key={section.id} href={section.href} className="hover:text-myHover px-3">
              {section.label}
            </a>
          ))}
        </nav>

        {/* Language + Join Us */}
        <div className="hidden md:flex items-center gap-4 text-white">
          <div className="flex items-center gap-2 text-sm">
            <button
              onClick={() => switchLocale("ar")}
              className={`${currentLang === "ar" ? "text-myHover font-bold" : "hover:text-myHover"}`}
            >
              AR
            </button>

            <span>|</span>

            <button
              onClick={() => switchLocale("en")}
              className={`${currentLang === "en" ? "text-myHover font-bold" : "hover:text-myHover"}`}
            >
              EN
            </button>
          </div>

          <a
            href="/joinUs"
            className="bg-mySecondary text-white px-4 py-2 rounded-full text-sm font-semibold hover:bg-myHover transition"
          >
            {t("joinUs")}
          </a>
        </div>

        {/* Mobile Menu Button */}
        <div className="flex md:hidden">
          <button onClick={() => setIsOpen(!isOpen)}>
            {isOpen ? <X className="text-white" size={24} /> : <Menu className="text-white" size={24} />}
          </button>
        </div>
      </div>

      {/* Mobile Dropdown */}
      <div
        className={`absolute top-full left-0 w-full bg-white px-4 pb-4 shadow-md transition-all duration-300 overflow-hidden ${isOpen ? "opacity-100 translate-y-0 max-h-[500px]" : "opacity-0 -translate-y-4 max-h-0"
          }`}
      >
        <nav className="flex flex-col items-start gap-3 mt-3">
          {sections.map((section) => (
            <a
              key={section.id}
              href={section.href}
              onClick={() => setIsOpen(false)}
              className="px-3 text-md hover:text-myHover"
            >
              {section.label}
            </a>
          ))}

          {/* Mobile Languages */}
          <div className="flex items-center gap-2 text-gray-700 text-sm mt-2 px-3">
            <button
              onClick={() => { switchLocale("ar"); setIsOpen(false); }}
              className={`${currentLang === "ar" ? "text-myPrimary font-bold" : "hover:text-myPrimary"}`}
            >
              AR
            </button>

            <span>|</span>

            <button
              onClick={() => { switchLocale("en"); setIsOpen(false); }}
              className={`${currentLang === "en" ? "text-myPrimary font-bold" : "hover:text-myPrimary"}`}
            >
              EN
            </button>
          </div>

          <a
            href="/joinUs"
            onClick={() => setIsOpen(false)}
            className="mt-3 bg-myPrimary text-white px-4 py-2 rounded-lg text-sm font-semibold w-full text-center hover:bg-myHover transition"
          >
            {t("joinUs")}
          </a>
        </nav>
      </div>
    </header>
  );
}
