import { Link, useRouterState } from "@tanstack/react-router";
import { Menu, X } from "lucide-react";
import { useState } from "react";
import { useTranslation } from "../i18n/index";
import { NAV_LINKS } from "../types/school";
import { LanguageToggle } from "./LanguageToggle";

export function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const routerState = useRouterState();
  const currentPath = routerState.location.pathname;
  const { t } = useTranslation();

  return (
    <header
      className="bg-card border-b border-border shadow-subtle"
      data-ocid="main-header"
    >
      {/* Info bar: School Code | Hindi Toggle | School Affiliation */}
      <div className="bg-[#0f2040] text-xs py-1 px-4" data-ocid="info-bar">
        <div className="container mx-auto flex items-center justify-between gap-2">
          <span className="font-body">
            <span className="text-white/80">{t("header.schoolCode")} </span>
            <span className="text-[#c9a84c] font-semibold">24233</span>
          </span>

          {/* Hindi language toggle — centered between code and affiliation */}
          <LanguageToggle />

          <span className="font-body">
            <span className="text-white/80">
              {t("header.schoolAffiliation")}{" "}
            </span>
            <span className="text-[#c9a84c] font-semibold">2620019</span>
          </span>
        </div>
      </div>

      {/* Top bar: school logo left | school name center | edu dept logo right */}
      <div className="bg-primary text-primary-foreground">
        <div className="container mx-auto px-4 py-3 flex items-center gap-3 md:gap-4">
          {/* School logo — LEFT (primary identity) */}
          <div className="flex-shrink-0 w-12 h-12 md:w-16 md:h-16 rounded-full bg-accent/20 border-2 border-accent overflow-hidden flex items-center justify-center">
            <img
              src="/assets/images/school-logo.jpeg"
              alt="GMSSS 27C School Logo"
              className="w-full h-full object-contain no-save"
              onContextMenu={(e) => e.preventDefault()}
              onDragStart={(e) => e.preventDefault()}
            />
          </div>

          {/* School name — center */}
          <div className="min-w-0 flex-1 text-center">
            <h1
              className="font-display text-2xl md:text-3xl font-black leading-tight tracking-tight truncate text-center"
              style={{ color: "#ffffff", fontWeight: 900 }}
            >
              {t("header.schoolName")}
            </h1>
            <p className="text-primary-foreground/80 text-sm font-body tracking-wide text-center">
              {t("header.sector")}
            </p>
          </div>

          {/* Estd. badge — hidden on small screens */}
          <div className="hidden lg:flex flex-col items-end text-right text-xs text-primary-foreground/70">
            <span className="font-semibold text-accent text-sm">
              {t("header.cbseAffiliated")}
            </span>
            <span>{t("header.estd")}</span>
          </div>

          {/* Education Department logo — FAR RIGHT, linked */}
          <a
            href="https://www.schooleducation.chd.gov.in"
            target="_blank"
            rel="noopener noreferrer"
            className="flex-shrink-0 flex flex-col items-center gap-1 group"
            title={t("header.eduDeptTitle")}
            data-ocid="header-edu-dept-logo"
          >
            <div className="w-12 h-12 md:w-16 md:h-16 rounded-full bg-white/90 border-2 border-white/80 overflow-hidden flex items-center justify-center shadow-sm group-hover:border-accent transition-colors duration-200">
              <img
                src="/assets/images/education-dept-logo.jpg"
                alt="Education Department Chandigarh Logo"
                className="w-full h-full object-contain no-save"
                onContextMenu={(e) => e.preventDefault()}
                onDragStart={(e) => e.preventDefault()}
              />
            </div>
          </a>
        </div>
      </div>

      {/* Navigation bar */}
      <nav
        className="bg-card border-b border-border"
        aria-label="Main navigation"
      >
        <div className="container mx-auto px-4">
          <div className="flex items-center justify-between h-11">
            {/* Desktop links */}
            <div className="hidden md:flex items-center gap-0.5">
              {NAV_LINKS.map(({ label, href }) => {
                const navKey = `nav.${label.toLowerCase()}` as const;
                const translatedLabel = t(navKey);
                return (
                  <Link
                    key={href}
                    to={href}
                    className={`nav-link px-3 py-2 text-foreground hover:text-primary ${
                      currentPath === href ? "text-primary active" : ""
                    }`}
                    data-ocid={`nav-${label.toLowerCase().replace(/\s+/g, "-")}`}
                  >
                    {translatedLabel !== navKey ? translatedLabel : label}
                  </Link>
                );
              })}
            </div>

            {/* Mobile hamburger */}
            <button
              type="button"
              className="md:hidden p-2 rounded text-foreground hover:text-primary transition-colors"
              onClick={() => setMenuOpen(!menuOpen)}
              aria-label={menuOpen ? t("nav.closeMenu") : t("nav.openMenu")}
              aria-expanded={menuOpen}
              data-ocid="mobile-menu-toggle"
            >
              {menuOpen ? (
                <X className="w-5 h-5" />
              ) : (
                <Menu className="w-5 h-5" />
              )}
            </button>

            {/* Mobile school name shorthand */}
            <span className="md:hidden font-display text-sm font-semibold text-primary">
              {t("header.shortName")}
            </span>
          </div>
        </div>

        {/* Mobile dropdown */}
        {menuOpen && (
          <div
            className="md:hidden border-t border-border bg-card animate-fade-in"
            data-ocid="mobile-nav"
          >
            <div className="container mx-auto px-4 py-2 flex flex-col gap-0.5">
              {NAV_LINKS.map(({ label, href }) => {
                const navKey = `nav.${label.toLowerCase()}` as const;
                const translatedLabel = t(navKey);
                return (
                  <Link
                    key={href}
                    to={href}
                    className={`block px-3 py-2.5 text-sm font-medium rounded transition-colors duration-200 ${
                      currentPath === href
                        ? "bg-primary/10 text-primary"
                        : "text-foreground hover:bg-muted hover:text-primary"
                    }`}
                    onClick={() => setMenuOpen(false)}
                    data-ocid={`mobile-nav-${label.toLowerCase().replace(/\s+/g, "-")}`}
                  >
                    {translatedLabel !== navKey ? translatedLabel : label}
                  </Link>
                );
              })}
            </div>
          </div>
        )}
      </nav>
    </header>
  );
}
