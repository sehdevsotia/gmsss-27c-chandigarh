import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";
import { Link } from "@tanstack/react-router";
import {
  Award,
  BookMarked,
  BookOpen,
  Building2,
  Calendar,
  CalendarDays,
  ChevronRight,
  ClipboardList,
  FolderOpen,
  Globe,
  GraduationCap,
  Heart,
  Images,
  IndianRupee,
  Library,
  Lightbulb,
  type LucideIcon,
  Medal,
  Monitor,
  Network,
  Newspaper,
  Phone,
  Presentation,
  Shield,
  Star,
  Trophy,
  UserCircle2,
  UserSquare2,
  Users,
} from "lucide-react";
import { Layout } from "../components/Layout";
import {
  useEvents,
  useHighlights,
  useNews,
  usePrincipalMessage,
  useQuickLinkOrders,
  useSchoolInfo,
} from "../hooks/useBackend";
import { useI18n, useTranslation } from "../i18n/index";
import { pick } from "../utils/lang";

const HIGHLIGHT_ICON_MAP: Record<string, LucideIcon> = {
  Award,
  GraduationCap,
  Users,
  BookOpen,
  Star,
  Building2,
  Trophy,
  Heart,
  Globe,
  Lightbulb,
  Shield,
  Network,
  Library,
  Newspaper,
  Phone,
  IndianRupee,
  Images,
  CalendarDays,
  ClipboardList,
  // Default backend highlight icons
  Calendar,
  Monitor,
  Presentation,
  Medal,
};

function getHighlightIcon(name: string): LucideIcon {
  return HIGHLIGHT_ICON_MAP[name] ?? Award;
}

type QuickLinkId =
  | "news"
  | "events"
  | "gallery"
  | "homework"
  | "staff"
  | "infrastructure"
  | "clubs"
  | "nss"
  | "guide"
  | "disclosure"
  | "cluster"
  | "enrolment"
  | "fee"
  | "elibrary"
  | "emagazine"
  | "safety"
  | "miscellaneous"
  | "alumni"
  | "contact";

const ICON_MAP: Record<QuickLinkId, React.ElementType> = {
  news: Newspaper,
  events: CalendarDays,
  gallery: Images,
  homework: BookOpen,
  staff: Users,
  infrastructure: Building2,
  clubs: UserSquare2,
  nss: GraduationCap,
  guide: Shield,
  disclosure: ClipboardList,
  cluster: Network,
  enrolment: BookMarked,
  fee: IndianRupee,
  elibrary: Library,
  emagazine: BookMarked,
  safety: Shield,
  miscellaneous: FolderOpen,
  alumni: UserSquare2,
  contact: Phone,
};

const HREF_MAP: Record<QuickLinkId, string> = {
  news: "/news",
  events: "/events",
  gallery: "/gallery",
  homework: "/homework",
  staff: "/staff",
  infrastructure: "/infrastructure",
  clubs: "/clubs",
  nss: "/nss",
  guide: "/guide",
  disclosure: "/mandatory-disclosure",
  cluster: "/cluster-head",
  enrolment: "/enrolment",
  fee: "/fee-structure",
  elibrary: "/e-library",
  emagazine: "/e-magazine",
  safety: "/safety",
  miscellaneous: "/miscellaneous",
  alumni: "/alumni-register",
  contact: "/contact",
};

const BASE_IDS: QuickLinkId[] = [
  "news",
  "events",
  "gallery",
  "homework",
  "staff",
  "infrastructure",
  "clubs",
  "nss",
  "guide",
  "disclosure",
  "cluster",
  "enrolment",
  "fee",
  "elibrary",
  "emagazine",
  "safety",
  "miscellaneous",
  "alumni",
  "contact",
];

function formatDate(ts: string) {
  try {
    return new Date(ts).toLocaleDateString("en-IN", {
      day: "numeric",
      month: "short",
      year: "numeric",
    });
  } catch {
    return ts;
  }
}

export default function HomePage() {
  const { t } = useTranslation();
  const { lang } = useI18n();
  const { data: schoolInfo, isLoading: infoLoading } = useSchoolInfo();
  const { data: news, isLoading: newsLoading } = useNews();
  const { data: events, isLoading: eventsLoading } = useEvents();
  const { data: principal, isLoading: principalLoading } =
    usePrincipalMessage();
  const { data: quickLinkOrders } = useQuickLinkOrders();
  const { data: highlights, isLoading: highlightsLoading } = useHighlights();

  const BASE_QUICK_LINKS = BASE_IDS.map((id) => ({
    id,
    label: t(`home.quickLinkLabels.${id}`),
    href: HREF_MAP[id],
    icon: ICON_MAP[id],
    desc: t(`home.quickLinkLabels.${id}Desc`),
  }));

  // Build ordered/filtered quick links
  const QUICK_LINKS = (() => {
    if (!quickLinkOrders || quickLinkOrders.length === 0)
      return BASE_QUICK_LINKS;
    const orderMap = new Map(quickLinkOrders.map((o) => [o.id, o]));
    const filtered = BASE_QUICK_LINKS.filter((link) => {
      const order = orderMap.get(link.id);
      return !order || order.enabled;
    });
    filtered.sort((a, b) => {
      const oa = orderMap.get(a.id)?.order ?? BigInt(999);
      const ob = orderMap.get(b.id)?.order ?? BigInt(999);
      return oa < ob ? -1 : oa > ob ? 1 : 0;
    });
    return filtered;
  })();

  const latestNews = (news ?? [])
    .filter((n) => n.isPublished)
    .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime())
    .slice(0, 3);

  const now = new Date();
  const upcomingEvents = (events ?? [])
    .filter((e) => new Date(e.date) >= now)
    .sort((a, b) => new Date(a.date).getTime() - new Date(b.date).getTime())
    .slice(0, 2);

  const TICKER_NOTICES = [
    "Annual Sports Day on 15 April 2026 — All students must participate",
    "Registration open for new admissions 2026-27 — Apply now at school office",
    "Board Exam results declared — Heartiest congratulations to all students",
    "Parent-Teacher Meeting scheduled for 20 April 2026 — Attendance mandatory",
    "School holiday on 14 April 2026 (Dr. Ambedkar Jayanti)",
    "Summer vacation from 1 May to 30 June 2026",
    "Inter-school Science Exhibition on 25 April 2026",
  ];

  const tickerText = TICKER_NOTICES.join("   ✦   ");

  // Lang-aware school tagline
  const schoolTagline = schoolInfo
    ? pick(
        schoolInfo.taglineEn || "Excellence in Education Since 1952",
        schoolInfo.taglineHi || "",
        schoolInfo.taglinePa || "",
        lang,
      )
    : "Excellence in Education Since 1952";

  // Lang-aware principal fields
  const principalName = principal
    ? pick(principal.nameEn, principal.nameHi, principal.namePa, lang)
    : "Principal";
  const principalDesignation = principal
    ? pick(
        principal.designationEn,
        principal.designationHi,
        principal.designationPa,
        lang,
      )
    : "Principal";
  const principalMessage = principal
    ? pick(principal.messageEn, principal.messageHi, principal.messagePa, lang)
    : "";

  return (
    <Layout>
      {/* ── Hero ──────────────────────────────────────────────────────────── */}
      <section
        className="relative overflow-hidden"
        style={{
          backgroundImage:
            "linear-gradient(rgba(26,58,107,0.72), rgba(26,58,107,0.82)), url(/assets/images/school-building.jpg)",
          backgroundSize: "cover",
          backgroundPosition: "center",
          backgroundRepeat: "no-repeat",
        }}
      >
        <div className="absolute inset-0 opacity-10 pointer-events-none">
          <div className="absolute top-8 left-8 w-64 h-64 border-2 border-white rounded-full" />
          <div className="absolute top-16 left-16 w-48 h-48 border border-white rounded-full" />
          <div className="absolute bottom-8 right-8 w-80 h-80 border-2 border-white rounded-full" />
          <div className="absolute bottom-16 right-16 w-56 h-56 border border-white rounded-full" />
        </div>
        <div className="relative container mx-auto px-4 py-16 md:py-24 text-center">
          <div
            className="inline-flex items-center justify-center w-24 h-24 rounded-full border-4 mb-6 shadow-lg overflow-hidden"
            style={{
              borderColor: "#c9a84c",
              background: "rgba(201,168,76,0.15)",
            }}
          >
            <img
              src="/assets/images/school-logo.jpeg"
              alt="School Logo"
              className="w-full h-full object-contain no-save"
              onContextMenu={(e) => e.preventDefault()}
              onDragStart={(e) => e.preventDefault()}
            />
          </div>

          {infoLoading ? (
            <div className="space-y-3 max-w-xl mx-auto">
              <Skeleton className="h-10 w-3/4 mx-auto bg-white/20" />
              <Skeleton className="h-6 w-1/2 mx-auto bg-white/20" />
            </div>
          ) : (
            <>
              <h1 className="text-3xl md:text-5xl font-display font-bold text-white leading-tight mb-3">
                {schoolInfo?.name ?? "Govt. Model Sr. Sec. School"}
              </h1>
              <p
                className="text-base md:text-lg font-medium mb-2"
                style={{ color: "#c9a84c" }}
              >
                Sector 27C, Chandigarh
              </p>
              <p
                className="text-base md:text-xl max-w-2xl mx-auto font-semibold"
                style={{ color: "#c9a84c" }}
              >
                {schoolTagline}
              </p>
            </>
          )}

          <div className="flex flex-wrap gap-3 justify-center mt-8">
            <Button
              asChild
              size="lg"
              className="border-0 font-semibold shadow-md hero-gold-btn"
            >
              <Link to="/about">{t("home.learnMore")}</Link>
            </Button>
            <Button
              asChild
              size="lg"
              className="border-0 font-semibold shadow-md hero-gold-btn"
            >
              <Link to="/contact">
                <Phone className="w-4 h-4 mr-2" /> {t("home.contactUs")}
              </Link>
            </Button>
          </div>
        </div>
      </section>

      {/* ── News & Notices Ticker ──────────────────────────────────────────── */}
      <div
        className="overflow-hidden flex items-stretch"
        style={{ background: "#f5f0e0" }}
        data-ocid="news-ticker"
        aria-label="Latest news and notices ticker"
      >
        <div
          className="flex-shrink-0 flex items-center px-4 py-2.5 gap-2 z-10"
          style={{ background: "#c9a84c" }}
        >
          <span className="relative flex h-2.5 w-2.5">
            <span
              className="animate-ping absolute inline-flex h-full w-full rounded-full opacity-75"
              style={{ background: "#1a3a6b" }}
            />
            <span
              className="relative inline-flex rounded-full h-2.5 w-2.5"
              style={{ background: "#1a3a6b" }}
            />
          </span>
          <span
            className="text-xs font-bold uppercase tracking-widest whitespace-nowrap"
            style={{ color: "#1a3a6b" }}
          >
            {t("home.latestNotices")}
          </span>
        </div>

        <div className="flex-1 overflow-hidden relative">
          <div
            className="absolute left-0 top-0 bottom-0 w-6 z-10 pointer-events-none"
            style={{
              background: "linear-gradient(to right, #f5f0e0, transparent)",
            }}
          />
          <div
            className="absolute right-0 top-0 bottom-0 w-6 z-10 pointer-events-none"
            style={{
              background: "linear-gradient(to left, #f5f0e0, transparent)",
            }}
          />
          <div className="ticker-track py-2.5 px-4">
            <span
              className="text-sm font-medium whitespace-nowrap pr-16"
              style={{ color: "#1a3a6b" }}
            >
              {tickerText}
            </span>
            <span
              className="text-sm font-medium whitespace-nowrap pr-16"
              style={{ color: "#1a3a6b" }}
              aria-hidden="true"
            >
              {tickerText}
            </span>
          </div>
        </div>
      </div>

      {/* ── Principal's Message + Quick Links (side by side) ──────────────── */}
      <section className="bg-background py-12 md:py-16">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-14 items-start">
            {/* ── Left: Principal's Message ─────────────────────────────── */}
            <div>
              <h2
                className="text-2xl md:text-3xl font-display font-bold text-center mb-2"
                style={{ color: "#1a3a6b" }}
              >
                {t("home.principalMessage")}
              </h2>
              <div
                className="w-16 h-1 mx-auto mb-8 rounded"
                style={{ background: "#c9a84c" }}
              />

              {principalLoading ? (
                <div className="flex flex-col items-center gap-6">
                  <Skeleton className="w-36 h-36 rounded-full" />
                  <div className="w-full space-y-3">
                    <Skeleton className="h-5 w-40 mx-auto" />
                    <Skeleton className="h-4 w-28 mx-auto" />
                    <Skeleton className="h-4 w-full" />
                    <Skeleton className="h-4 w-full" />
                    <Skeleton className="h-4 w-3/4" />
                  </div>
                </div>
              ) : (
                <div className="flex flex-col items-center gap-5">
                  <div className="flex flex-col items-center text-center">
                    <div
                      className="w-36 h-36 rounded-full overflow-hidden border-4 shadow-md"
                      style={{ borderColor: "#c9a84c" }}
                    >
                      {principal?.photoUrl ? (
                        <img
                          src={principal.photoUrl}
                          alt={`Principal ${principalName}`}
                          className="w-full h-full object-cover no-save"
                          onContextMenu={(e) => e.preventDefault()}
                          onDragStart={(e) => e.preventDefault()}
                        />
                      ) : (
                        <div
                          className="w-full h-full flex items-center justify-center"
                          style={{ background: "rgba(26,58,107,0.08)" }}
                        >
                          <UserCircle2
                            className="w-16 h-16"
                            style={{ color: "#1a3a6b" }}
                          />
                        </div>
                      )}
                    </div>
                    <p
                      className="mt-3 font-display font-bold text-base"
                      style={{ color: "#1a3a6b" }}
                    >
                      {principalName}
                    </p>
                    <p className="text-sm text-muted-foreground">
                      {principalDesignation}
                    </p>
                    <p
                      className="text-sm font-semibold mt-1"
                      style={{ color: "#1a3a6b" }}
                    >
                      Govt. Model Sr. Sec. School
                    </p>
                    <p
                      className="text-xs font-medium mt-0.5"
                      style={{ color: "#c9a84c" }}
                    >
                      Sector-27C, Chandigarh
                    </p>
                  </div>

                  <div
                    className="w-full space-y-3 text-foreground leading-relaxed border-l-4 pl-4 text-sm"
                    style={{ borderColor: "#c9a84c" }}
                  >
                    {principalMessage
                      .split("\n\n")
                      .filter(Boolean)
                      .map((para, i) => (
                        // biome-ignore lint/suspicious/noArrayIndexKey: paragraph order is stable
                        <p key={i}>{para}</p>
                      ))}
                    {(!principalMessage || principalMessage.trim() === "") && (
                      <p className="text-muted-foreground italic">
                        {t("home.noMessage")}
                      </p>
                    )}
                  </div>

                  <Link
                    to="/principal"
                    className="inline-flex items-center gap-1 text-sm font-medium transition-smooth"
                    style={{ color: "#1a3a6b" }}
                    data-ocid="principal-read-more"
                  >
                    {t("home.readFullMessage")}{" "}
                    <ChevronRight className="w-4 h-4" />
                  </Link>
                </div>
              )}
            </div>

            {/* ── Right: Quick Links ────────────────────────────────────── */}
            <div>
              <h2
                className="text-2xl md:text-3xl font-display font-bold text-center mb-2"
                style={{ color: "#1a3a6b" }}
              >
                {t("home.quickLinks")}
              </h2>
              <div
                className="w-16 h-1 mx-auto mb-8 rounded"
                style={{ background: "#c9a84c" }}
              />
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                {QUICK_LINKS.map(({ id, label, href, icon: Icon, desc }) => {
                  const isExternal = href.startsWith("http");
                  const cls =
                    "quick-link-btn flex flex-col items-center p-3 rounded-lg text-center";
                  const ocid = `quick-link-${id}`;
                  const inner = (
                    <>
                      <div className="quick-link-icon-bg w-10 h-10 rounded-full flex items-center justify-center mb-2">
                        <Icon className="quick-link-icon w-5 h-5" />
                      </div>
                      <span className="font-semibold text-xs">{label}</span>
                      <span className="quick-link-desc text-xs mt-0.5 leading-tight line-clamp-1">
                        {desc}
                      </span>
                    </>
                  );
                  if (isExternal) {
                    return (
                      <a
                        key={id}
                        href={href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className={cls}
                        data-ocid={ocid}
                      >
                        {inner}
                      </a>
                    );
                  }
                  return (
                    <Link key={id} to={href} className={cls} data-ocid={ocid}>
                      {inner}
                    </Link>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── Highlights ────────────────────────────────────────────────────── */}
      <section className="py-12 md:py-16" style={{ background: "#f0f4f9" }}>
        <div className="container mx-auto px-4">
          <h2
            className="text-2xl md:text-3xl font-display font-bold text-center mb-2"
            style={{ color: "#1a3a6b" }}
          >
            {t("home.schoolHighlights")}
          </h2>
          <div
            className="w-16 h-1 mx-auto mb-8 rounded"
            style={{ background: "#c9a84c" }}
          />
          {highlightsLoading ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
              {[1, 2, 3, 4, 5, 6, 7, 8].map((k) => (
                <Skeleton key={k} className="h-40 w-full rounded-lg" />
              ))}
            </div>
          ) : !highlights || highlights.length === 0 ? null : (
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
              {[...highlights]
                .sort((a, b) =>
                  a.order < b.order ? -1 : a.order > b.order ? 1 : 0,
                )
                .map((h) => {
                  const Icon = getHighlightIcon(h.icon);
                  const hTitle = pick(h.titleEn, h.titleHi, h.titlePa, lang);
                  const hValue = pick(h.valueEn, h.valueHi, h.valuePa, lang);
                  const hDesc = pick(
                    h.descriptionEn,
                    h.descriptionHi,
                    h.descriptionPa,
                    lang,
                  );
                  return (
                    <Card
                      key={h.id}
                      className="text-center card-shadow"
                      style={{ borderColor: "rgba(26,58,107,0.18)" }}
                    >
                      <CardContent className="pt-8 pb-6">
                        <div
                          className="inline-flex items-center justify-center w-16 h-16 rounded-full mb-4"
                          style={{ background: "rgba(26,58,107,0.08)" }}
                        >
                          <Icon
                            className="w-8 h-8"
                            style={{ color: "#c9a84c" }}
                          />
                        </div>
                        <p className="text-sm uppercase tracking-widest font-medium text-muted-foreground mb-1">
                          {hTitle}
                        </p>
                        <p
                          className="text-2xl md:text-3xl font-display font-bold mb-1"
                          style={{ color: "#c9a84c" }}
                        >
                          {hValue}
                        </p>
                        <p className="text-sm text-muted-foreground">{hDesc}</p>
                      </CardContent>
                    </Card>
                  );
                })}
            </div>
          )}
        </div>
      </section>

      {/* ── Latest News & Upcoming Events ─────────────────────────────────── */}
      <section className="bg-background py-12 md:py-16">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
            {/* Latest News */}
            <div>
              <div className="flex items-center justify-between mb-6">
                <div>
                  <h2
                    className="text-xl md:text-2xl font-display font-bold"
                    style={{ color: "#1a3a6b" }}
                  >
                    {t("home.latestNews")}
                  </h2>
                  <div
                    className="w-12 h-0.5 mt-1 rounded"
                    style={{ background: "#c9a84c" }}
                  />
                </div>
                <Button
                  asChild
                  variant="ghost"
                  size="sm"
                  style={{ color: "#1a3a6b" }}
                >
                  <Link to="/news">
                    {t("home.viewAll")}{" "}
                    <ChevronRight className="w-4 h-4 ml-1" />
                  </Link>
                </Button>
              </div>
              {newsLoading ? (
                <div className="space-y-4">
                  {["n1", "n2", "n3"].map((k) => (
                    <Skeleton key={k} className="h-20 w-full" />
                  ))}
                </div>
              ) : latestNews.length === 0 ? (
                <p className="text-muted-foreground text-sm py-8 text-center">
                  {t("home.noNewsYet")}
                </p>
              ) : (
                <div className="space-y-4">
                  {latestNews.map((item) => (
                    <div
                      key={item.id.toString()}
                      className="flex gap-4 p-4 rounded-lg border bg-card transition-smooth hover:shadow-sm"
                      data-ocid="news-item-home"
                    >
                      <div
                        className="flex-shrink-0 text-center px-3 py-2 rounded"
                        style={{
                          background: "rgba(26,58,107,0.08)",
                          minWidth: 56,
                        }}
                      >
                        <p
                          className="text-lg font-bold leading-none"
                          style={{ color: "#1a3a6b" }}
                        >
                          {new Date(item.date).getDate()}
                        </p>
                        <p
                          className="text-xs uppercase tracking-wide"
                          style={{ color: "#c9a84c" }}
                        >
                          {new Date(item.date).toLocaleString("en-IN", {
                            month: "short",
                          })}
                        </p>
                      </div>
                      <div className="min-w-0">
                        <p
                          className="font-semibold text-sm leading-snug truncate"
                          style={{ color: "#1a3a6b" }}
                        >
                          {pick(item.titleEn, item.titleHi, item.titlePa, lang)}
                        </p>
                        <p className="text-xs text-muted-foreground mt-1 line-clamp-2">
                          {pick(
                            item.descriptionEn,
                            item.descriptionHi,
                            item.descriptionPa,
                            lang,
                          )}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>

            {/* Upcoming Events */}
            <div>
              <div className="flex items-center justify-between mb-6">
                <div>
                  <h2
                    className="text-xl md:text-2xl font-display font-bold"
                    style={{ color: "#1a3a6b" }}
                  >
                    {t("home.upcomingEvents")}
                  </h2>
                  <div
                    className="w-12 h-0.5 mt-1 rounded"
                    style={{ background: "#c9a84c" }}
                  />
                </div>
                <Button
                  asChild
                  variant="ghost"
                  size="sm"
                  style={{ color: "#1a3a6b" }}
                >
                  <Link to="/events">
                    {t("home.viewAll")}{" "}
                    <ChevronRight className="w-4 h-4 ml-1" />
                  </Link>
                </Button>
              </div>
              {eventsLoading ? (
                <div className="space-y-4">
                  {["e1", "e2"].map((k) => (
                    <Skeleton key={k} className="h-28 w-full" />
                  ))}
                </div>
              ) : upcomingEvents.length === 0 ? (
                <p className="text-muted-foreground text-sm py-8 text-center">
                  {t("home.noEventsYet")}
                </p>
              ) : (
                <div className="space-y-4">
                  {upcomingEvents.map((event) => (
                    <div
                      key={event.id.toString()}
                      className="p-4 rounded-lg border bg-card transition-smooth hover:shadow-sm"
                      data-ocid="event-item-home"
                    >
                      <div className="flex items-start gap-4">
                        <div
                          className="flex-shrink-0 text-center px-3 py-2 rounded"
                          style={{
                            background: "rgba(26,58,107,0.08)",
                            minWidth: 56,
                          }}
                        >
                          <p
                            className="text-lg font-bold leading-none"
                            style={{ color: "#1a3a6b" }}
                          >
                            {new Date(event.date).getDate()}
                          </p>
                          <p
                            className="text-xs uppercase tracking-wide"
                            style={{ color: "#c9a84c" }}
                          >
                            {new Date(event.date).toLocaleString("en-IN", {
                              month: "short",
                            })}
                          </p>
                        </div>
                        <div className="min-w-0 flex-1">
                          <div className="flex items-center gap-2 flex-wrap mb-1">
                            <p
                              className="font-semibold text-sm"
                              style={{ color: "#1a3a6b" }}
                            >
                              {pick(
                                event.titleEn,
                                event.titleHi,
                                event.titlePa,
                                lang,
                              )}
                            </p>
                            <Badge
                              variant="secondary"
                              className="text-xs capitalize"
                              style={
                                new Date(event.date) >= now
                                  ? {
                                      background: "rgba(26,58,107,0.1)",
                                      color: "#1a3a6b",
                                    }
                                  : {
                                      background: "rgba(201,168,76,0.15)",
                                      color: "#7a5f1a",
                                    }
                              }
                            >
                              {new Date(event.date) >= now
                                ? t("home.upcoming")
                                : t("home.past")}
                            </Badge>
                          </div>
                          <p className="text-xs text-muted-foreground line-clamp-2">
                            {pick(
                              event.descriptionEn,
                              event.descriptionHi,
                              event.descriptionPa,
                              lang,
                            )}
                          </p>
                          <p
                            className="text-xs mt-1 font-medium"
                            style={{ color: "#c9a84c" }}
                          >
                            {formatDate(event.date)}
                          </p>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>
      </section>
    </Layout>
  );
}
