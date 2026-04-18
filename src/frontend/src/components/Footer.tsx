import { useActor } from "@caffeineai/core-infrastructure";
import { Link } from "@tanstack/react-router";
import {
  CreditCard,
  ExternalLink,
  Mail,
  MapPin,
  Phone,
  Users,
} from "lucide-react";
import { useEffect, useState } from "react";
import { SiFacebook, SiInstagram, SiX, SiYoutube } from "react-icons/si";
import { createActor } from "../backend";
import { useSocialMediaLinks } from "../hooks/useBackend";
import { useTranslation } from "../i18n/index";

const staticQuickLinks = [
  { labelKey: "footer.links.home", href: "/" },
  { labelKey: "footer.links.about", href: "/about" },
  { labelKey: "footer.links.principal", href: "/principal" },
  { labelKey: "footer.links.news", href: "/news" },
  { labelKey: "footer.links.events", href: "/events" },
  { labelKey: "footer.links.gallery", href: "/gallery" },
  { labelKey: "footer.links.homework", href: "/homework" },
  { labelKey: "footer.links.staff", href: "/staff" },
  { labelKey: "footer.links.infrastructure", href: "/infrastructure" },
  { labelKey: "footer.links.clubs", href: "/clubs" },
  { labelKey: "footer.links.nss", href: "/nss" },
  { labelKey: "footer.links.guide", href: "/guide" },
  { labelKey: "footer.links.disclosure", href: "/mandatory-disclosure" },
  { labelKey: "footer.links.clusterHead", href: "/cluster-head" },
  { labelKey: "footer.links.enrolment", href: "/enrolment" },
  { labelKey: "footer.links.feeStructure", href: "/fee-structure" },
  { labelKey: "footer.links.eLibrary", href: "/e-library" },
  { labelKey: "footer.links.eMagazine", href: "/e-magazine" },
  { labelKey: "footer.links.safety", href: "/safety" },
  { labelKey: "footer.links.cbse", href: "/cbse-links" },
  { labelKey: "footer.links.miscellaneous", href: "/miscellaneous" },
  { labelKey: "footer.links.alumni", href: "/alumni-register" },
  { labelKey: "footer.links.contact", href: "/contact" },
];

const cbseLinks = [
  { label: "CBSE Official", href: "https://cbse.gov.in" },
  { label: "CBSE Results", href: "https://cbseresults.nic.in" },
  { label: "CBSE Academic", href: "https://cbseacademic.nic.in" },
  { label: "DigiLocker", href: "https://digilocker.gov.in" },
];

const defaultSocialLinks = [
  {
    platform: "instagram",
    url: "https://www.instagram.com/gmsss27c_chandigarh",
    displayName: "Instagram",
  },
  {
    platform: "youtube",
    url: "https://youtube.com/@gmsss-27cchd85?si=l2TB8HSSokb02PlZ",
    displayName: "YouTube",
  },
  {
    platform: "facebook",
    url: "https://www.facebook.com/gmsss27cchandigarh",
    displayName: "Facebook",
  },
  {
    platform: "x",
    url: "https://x.com/gmsss27chd",
    displayName: "X (Twitter)",
  },
];

// Brand colors for each platform — keys must match backend lowercase platform names
const platformStyle: Record<
  string,
  { bg: string; icon: React.ElementType; label: string }
> = {
  instagram: {
    bg: "linear-gradient(45deg, #f09433, #e6683c, #dc2743, #cc2366, #bc1888)",
    icon: SiInstagram,
    label: "Instagram",
  },
  youtube: { bg: "#FF0000", icon: SiYoutube, label: "YouTube" },
  facebook: { bg: "#1877F2", icon: SiFacebook, label: "Facebook" },
  x: { bg: "#000000", icon: SiX, label: "X (Twitter)" },
};

const footerLogos = [
  {
    src: "/assets/images/education-dept-logo.jpg",
    alt: "Education Department Chandigarh",
    label: "Education Dept, Chandigarh",
    href: "https://www.schooleducation.chd.gov.in",
  },
  {
    src: "/assets/chandigarh-admin-logo.png",
    alt: "Chandigarh Administration",
    label: "Chandigarh Administration",
    href: "https://www.schooleducation.chd.gov.in",
  },
];

function formatCount(n: number): string {
  return n.toLocaleString("en-IN");
}

function VisitorCounter() {
  const { actor, isFetching } = useActor(createActor);
  const [count, setCount] = useState<number | null>(null);

  useEffect(() => {
    if (!actor || isFetching) return;

    const alreadyCounted = sessionStorage.getItem("gmsss-visited");

    async function fetchCount() {
      try {
        if (!alreadyCounted) {
          // First visit in this session — increment and show result
          const newCount = await (
            actor as typeof actor & {
              incrementAndGetVisitors(): Promise<bigint>;
            }
          ).incrementAndGetVisitors();
          setCount(Number(newCount));
          sessionStorage.setItem("gmsss-visited", "1");
        } else {
          // Already counted — just fetch current count
          const current = await (
            actor as typeof actor & { getVisitorCount(): Promise<bigint> }
          ).getVisitorCount();
          setCount(Number(current));
        }
      } catch {
        // silently ignore if backend method not available
      }
    }

    fetchCount();
  }, [actor, isFetching]);

  if (count === null) return null;

  return (
    <div
      className="flex items-center gap-2 px-4 py-2 rounded-lg text-xs"
      style={{
        background: "rgba(201,168,76,0.10)",
        border: "1px solid rgba(201,168,76,0.25)",
      }}
      data-ocid="visitor-counter"
    >
      <Users className="w-3.5 h-3.5 text-accent flex-shrink-0" />
      <span className="text-primary-foreground/70">Site Visitors:</span>
      <span className="font-bold text-accent tracking-wide">
        {formatCount(count)}
      </span>
    </div>
  );
}

export function Footer() {
  const year = new Date().getFullYear();
  const { data: socialLinksData } = useSocialMediaLinks();
  const { t } = useTranslation();

  const activeSocialLinks =
    socialLinksData && socialLinksData.length > 0
      ? socialLinksData
      : defaultSocialLinks;

  // Build quick links columns
  const mid = Math.ceil(staticQuickLinks.length / 2);
  const col1 = staticQuickLinks.slice(0, mid);
  const col2 = staticQuickLinks.slice(mid);

  return (
    <footer
      className="bg-primary text-primary-foreground"
      data-ocid="main-footer"
    >
      {/* Gold top border accent */}
      <div className="h-1 bg-accent" />

      <div className="container mx-auto px-4 py-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* School identity */}
          <div className="lg:col-span-1">
            <h2 className="font-display text-lg font-bold text-accent">
              {t("footer.schoolTitle")}
            </h2>
            <p className="text-sm text-accent/80 mb-4 leading-relaxed">
              {t("footer.schoolDesc")}
            </p>
            <div className="space-y-2 text-sm text-primary-foreground/80">
              <div className="flex items-start gap-2">
                <MapPin className="w-4 h-4 mt-0.5 text-accent flex-shrink-0" />
                <span>Sector 27 C, Chandigarh – 160019</span>
              </div>
              <div className="flex items-center gap-2">
                <Phone className="w-4 h-4 text-accent flex-shrink-0" />
                <span>0172-2679014</span>
              </div>
              <div className="flex items-center gap-2">
                <Mail className="w-4 h-4 text-accent flex-shrink-0" />
                <span>gmsss27c-chd@chd.gov.in</span>
              </div>
            </div>
          </div>

          {/* Quick links column 1 */}
          <div>
            <h3 className="font-semibold text-accent mb-4 text-sm uppercase tracking-wider">
              {t("footer.quickLinks")}
            </h3>
            <ul className="space-y-2">
              {col1.map((link) => (
                <li key={link.labelKey}>
                  {link.href.startsWith("http") ? (
                    <a
                      href={link.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-1 text-sm text-primary-foreground/75 hover:text-accent transition-colors duration-200"
                    >
                      <ExternalLink className="w-3 h-3 flex-shrink-0" />
                      {t(link.labelKey)}
                    </a>
                  ) : (
                    <Link
                      to={link.href}
                      className="text-sm text-primary-foreground/75 hover:text-accent transition-colors duration-200"
                    >
                      {t(link.labelKey)}
                    </Link>
                  )}
                </li>
              ))}
            </ul>
          </div>

          {/* Quick links column 2 */}
          <div>
            <h3 className="font-semibold text-accent mb-4 text-sm uppercase tracking-wider">
              &nbsp;
            </h3>
            <ul className="space-y-2 mt-0 md:mt-[1.625rem]">
              {col2.map((link) => (
                <li key={link.labelKey}>
                  {link.href.startsWith("http") ? (
                    <a
                      href={link.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-1 text-sm text-primary-foreground/75 hover:text-accent transition-colors duration-200"
                    >
                      <ExternalLink className="w-3 h-3 flex-shrink-0" />
                      {t(link.labelKey)}
                    </a>
                  ) : (
                    <Link
                      to={link.href}
                      className="text-sm text-primary-foreground/75 hover:text-accent transition-colors duration-200"
                    >
                      {t(link.labelKey)}
                    </Link>
                  )}
                </li>
              ))}
            </ul>
          </div>

          {/* CBSE Links */}
          <div>
            <h3 className="font-semibold text-accent mb-4 text-sm uppercase tracking-wider">
              {t("footer.cbsePortals")}
            </h3>
            <ul className="space-y-2">
              {cbseLinks.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-1.5 text-sm text-primary-foreground/75 hover:text-accent transition-colors duration-200"
                  >
                    <ExternalLink className="w-3 h-3 flex-shrink-0" />
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* ── Student & Parent Portals ─────────────────────────────────────── */}
        <div className="mt-8 pt-8 border-t border-primary-foreground/15">
          <h3 className="font-semibold text-accent mb-5 text-sm uppercase tracking-wider text-center">
            {t("footer.studentParentPortals")}
          </h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 max-w-2xl mx-auto">
            {/* SMIS Chandigarh Portal */}
            <a
              href="https://www.schooleducation.chd.gov.in"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-start gap-3 p-4 rounded-lg border border-primary-foreground/20 hover:border-accent/60 bg-primary-foreground/5 hover:bg-primary-foreground/10 transition-all duration-200 group"
              data-ocid="footer-smis-portal"
            >
              <div
                className="flex-shrink-0 w-9 h-9 rounded-full flex items-center justify-center mt-0.5"
                style={{ background: "rgba(201,168,76,0.18)" }}
              >
                <ExternalLink className="w-4 h-4 text-accent" />
              </div>
              <div className="min-w-0">
                <p className="font-semibold text-sm text-accent group-hover:underline leading-tight">
                  {t("footer.smisTitle")}
                </p>
                <p className="text-xs text-primary-foreground/65 mt-0.5 leading-snug">
                  {t("footer.smisDesc")}
                </p>
              </div>
            </a>

            {/* Fee Payment */}
            <a
              href="https://www.schooleducation.chd.gov.in"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-start gap-3 p-4 rounded-lg border-2 hover:opacity-90 transition-all duration-200 group"
              style={{
                borderColor: "#c9a84c",
                background: "rgba(201,168,76,0.12)",
              }}
              data-ocid="footer-fee-payment"
            >
              <div
                className="flex-shrink-0 w-9 h-9 rounded-full flex items-center justify-center mt-0.5"
                style={{ background: "rgba(201,168,76,0.28)" }}
              >
                <CreditCard className="w-4 h-4 text-accent" />
              </div>
              <div className="min-w-0">
                <p
                  className="font-bold text-sm group-hover:underline leading-tight"
                  style={{ color: "#c9a84c" }}
                >
                  {t("footer.feePayTitle")}
                </p>
                <p className="text-xs text-primary-foreground/65 mt-0.5 leading-snug">
                  {t("footer.feePayDesc")}
                </p>
              </div>
            </a>
          </div>
        </div>

        {/* ── Footer logos (Education Dept + Chandigarh Admin) ─────────────── */}
        <div className="mt-8 pt-8 border-t border-primary-foreground/15 flex flex-col sm:flex-row items-center justify-center gap-8">
          {footerLogos.map((logo) => (
            <a
              key={logo.label}
              href={logo.href}
              target="_blank"
              rel="noopener noreferrer"
              className="flex flex-col items-center gap-2 group"
              data-ocid={`footer-logo-${logo.label.toLowerCase().replace(/[\s,]+/g, "-")}`}
            >
              <div className="w-16 h-16 rounded-full bg-white/90 border-2 border-white/70 overflow-hidden flex items-center justify-center shadow-md group-hover:border-accent transition-colors duration-200">
                <img
                  src={logo.src}
                  alt={logo.alt}
                  className="w-full h-full object-contain"
                />
              </div>
              <span className="text-xs text-primary-foreground/65 text-center max-w-[100px] leading-snug group-hover:text-accent transition-colors duration-200">
                {logo.label}
              </span>
            </a>
          ))}
        </div>
      </div>

      {/* ── Social Media Links ───────────────────────────────────────────── */}
      <div className="border-t border-primary-foreground/15">
        <div className="container mx-auto px-4 py-5 flex flex-col items-center gap-3">
          <p className="text-xs text-primary-foreground/50 uppercase tracking-widest font-semibold">
            {t("footer.followUs")}
          </p>
          <div className="flex items-center gap-4" data-ocid="social-links">
            {activeSocialLinks.map((link) => {
              const style = platformStyle[link.platform];
              if (!style) return null;
              const Icon = style.icon;
              return (
                <a
                  key={link.platform}
                  href={link.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={link.displayName || style.label}
                  data-ocid={`social-${link.platform.toLowerCase().replace(/[^a-z0-9]/g, "-")}`}
                  className="w-9 h-9 rounded-full flex items-center justify-center text-white border border-white/20 hover:opacity-85 transition-all duration-200 shadow-sm"
                  style={{ background: style.bg }}
                >
                  <Icon className="w-4 h-4" />
                </a>
              );
            })}
          </div>
        </div>
      </div>

      {/* ── Visitor Counter ──────────────────────────────────────────────── */}
      <div className="border-t border-primary-foreground/15">
        <div className="container mx-auto px-4 py-4 flex justify-center">
          <VisitorCounter />
        </div>
      </div>

      {/* Copyright bar */}
      <div className="border-t border-primary-foreground/15">
        <div className="container mx-auto px-4 py-4 flex flex-col sm:flex-row items-center justify-between gap-2 text-xs text-primary-foreground/60">
          <span>
            © {year} {t("footer.copyright")}
          </span>
          <span className="text-center">
            {t("footer.designCredit")}{" "}
            <span className="text-primary-foreground/80 font-medium">
              {t("footer.designPerson")}
            </span>{" "}
            <span className="text-primary-foreground/50">
              {t("footer.designRole")}
            </span>
          </span>
        </div>
      </div>
    </footer>
  );
}
