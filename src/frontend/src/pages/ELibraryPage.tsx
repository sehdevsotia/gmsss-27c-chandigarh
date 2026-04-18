import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import { Link } from "@tanstack/react-router";
import { BookOpen, Clock, ExternalLink, Home, Library } from "lucide-react";
import { Layout } from "../components/Layout";
import { useELibraryPortal } from "../hooks/useBackend";
import { useTranslation } from "../i18n/index";

const PUBLIC_LIBRARIES = [
  {
    name: "NCERT ePathshala",
    url: "https://epathshala.nic.in/process.php?id=students&type=eTextbooks&ln=en",
    desc: "Free NCERT textbooks for Classes 1–12, flipbooks, audio-visual resources in multiple languages",
  },
  {
    name: "NCERT Official eBooks",
    url: "https://ncert.nic.in/ebooks.php?ln=",
    desc: "Official NCERT PDF and ePub books for all classes and subjects, free to download",
  },
  {
    name: "National Digital Library of India (NDLI)",
    url: "https://www.ndl.gov.in/",
    desc: "Over 2 crore educational resources — books, videos, audiobooks, question papers across all subjects and languages",
  },
  {
    name: "DIKSHA — Digital Infrastructure for Knowledge Sharing",
    url: "https://diksha.gov.in/exploreasstudent",
    desc: "National platform for school education — textbooks, videos, courses and interactive content for all boards",
  },
  {
    name: "CBSE Academic",
    url: "https://cbseacademic.nic.in/",
    desc: "CBSE curriculum resources, sample papers, study material and academic documents for students",
  },
  {
    name: "e-PG Pathshala",
    url: "https://epgp.inflibnet.ac.in/",
    desc: "Post-Graduate level e-content, modules and study material across disciplines — free access",
  },
  {
    name: "SWAYAM — Free Online Courses",
    url: "https://swayam.gov.in/",
    desc: "Free online courses by top Indian teachers — school to university level, multiple subjects available",
  },
  {
    name: "PM eVIDYA",
    url: "https://www.pmvidya.gov.in/",
    desc: "Government of India initiative for free digital education through TV, radio and online channels",
  },
  {
    name: "Open Library (Internet Archive)",
    url: "https://openlibrary.org/",
    desc: "Millions of free books available to read online or borrow — classic and modern literature for all ages",
  },
  {
    name: "Project Gutenberg",
    url: "https://www.gutenberg.org/",
    desc: "Over 75,000 free eBooks — classic literature, fiction, history and science, no registration needed",
  },
  {
    name: "Rashtriya e-Pustakalaya (NCERT)",
    url: "https://ncert.nic.in/",
    desc: "Free digital library by NCERT — textbooks, supplementary materials and resources for teachers and students",
  },
  {
    name: "KVS e-Granthalaya",
    url: "https://eg4.nic.in/kvs/OPAC/",
    desc: "Kendriya Vidyalaya library network — NCERT books, free internet resources and study material",
  },
];

export default function ELibraryPage() {
  const { data: portal, isLoading } = useELibraryPortal();
  const { t } = useTranslation();

  const portalUrl = portal?.url?.trim() ?? "";
  const portalName = portal?.name?.trim() || "School E-Library";

  return (
    <Layout>
      {/* ── Page Header ── */}
      <div
        className="py-10 md:py-14"
        style={{
          background: "linear-gradient(135deg, #1a3a6b 60%, #1e4a8a 100%)",
        }}
      >
        <div className="container mx-auto px-4">
          <nav className="flex items-center gap-2 text-white/60 text-sm mb-4">
            <Link
              to="/"
              className="hover:text-white transition-colors flex items-center gap-1"
            >
              <Home className="w-3 h-3" /> {t("common.home")}
            </Link>
            <span>/</span>
            <span className="text-white">Gyan</span>
          </nav>

          <div className="flex items-center gap-4 mb-3">
            <div
              className="flex-shrink-0 w-14 h-14 rounded-full flex items-center justify-center"
              style={{ background: "rgba(201,168,76,0.2)" }}
            >
              <BookOpen className="w-7 h-7" style={{ color: "#c9a84c" }} />
            </div>
            <div>
              <h1 className="text-3xl md:text-4xl font-display font-bold text-white leading-tight">
                Gyan
              </h1>
              <p
                className="text-sm md:text-base font-semibold"
                style={{ color: "#c9a84c" }}
              >
                Gyan the Knowledge
              </p>
            </div>
          </div>

          <div
            className="w-16 h-1 rounded mb-4"
            style={{ background: "#c9a84c" }}
          />
          <p className="text-white/80 text-base md:text-lg max-w-2xl">
            Free Educational Resources for Students — curated digital libraries,
            government eBooks and open-access knowledge platforms
          </p>
        </div>
      </div>

      {/* ── Content ── */}
      <section className="bg-background py-12 md:py-16">
        <div className="container mx-auto px-4 max-w-5xl space-y-14">
          {/* ── SECTION 1: School E-Library ── */}
          <div>
            <div className="flex items-center gap-2 mb-6">
              <Library
                className="w-6 h-6 flex-shrink-0"
                style={{ color: "#1a3a6b" }}
              />
              <h2
                className="font-display font-bold text-xl"
                style={{ color: "#1a3a6b" }}
              >
                School E-Library
              </h2>
              <div
                className="flex-1 h-0.5 ml-3 rounded"
                style={{ background: "#c9a84c" }}
              />
            </div>

            {isLoading ? (
              <Skeleton className="h-28 w-full rounded-xl" />
            ) : portalUrl ? (
              <div
                className="rounded-xl p-7 border-2 flex flex-col sm:flex-row items-center gap-6"
                style={{
                  background:
                    "linear-gradient(135deg, rgba(26,58,107,0.07), rgba(201,168,76,0.06))",
                  borderColor: "rgba(201,168,76,0.5)",
                }}
                data-ocid="elibrary-portal"
              >
                <div
                  className="flex-shrink-0 w-16 h-16 rounded-full flex items-center justify-center"
                  style={{ background: "rgba(26,58,107,0.1)" }}
                >
                  <Library className="w-8 h-8" style={{ color: "#1a3a6b" }} />
                </div>
                <div className="flex-1 text-center sm:text-left">
                  <h3
                    className="text-lg font-display font-bold mb-1"
                    style={{ color: "#1a3a6b" }}
                  >
                    {portalName}
                  </h3>
                  <p className="text-sm text-muted-foreground mb-4">
                    Access the school's digital library — textbooks, resources
                    and study material selected by GMSSS Sector 27C.
                  </p>
                  <a
                    href={portalUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    data-ocid="elibrary-portal-btn"
                  >
                    <Button
                      className="font-semibold text-sm"
                      style={{ background: "#c9a84c", color: "#1a3a6b" }}
                    >
                      <ExternalLink className="w-4 h-4 mr-2" />
                      Open School E-Library
                    </Button>
                  </a>
                </div>
              </div>
            ) : (
              <div
                className="rounded-xl p-7 border-2 flex flex-col sm:flex-row items-center gap-6"
                style={{
                  background:
                    "linear-gradient(135deg, rgba(26,58,107,0.05), rgba(201,168,76,0.04))",
                  borderColor: "rgba(201,168,76,0.35)",
                }}
                data-ocid="elibrary-portal-pending"
              >
                <div
                  className="flex-shrink-0 w-16 h-16 rounded-full flex items-center justify-center"
                  style={{ background: "rgba(201,168,76,0.12)" }}
                >
                  <Clock className="w-8 h-8" style={{ color: "#c9a84c" }} />
                </div>
                <div className="flex-1 text-center sm:text-left">
                  <h3
                    className="text-lg font-display font-bold mb-2"
                    style={{ color: "#1a3a6b" }}
                  >
                    School E-Library — Coming Soon
                  </h3>
                  <p className="text-sm mb-1" style={{ color: "#7a6020" }}>
                    The school e-library link will appear here when published by
                    the admin.
                  </p>
                  <p className="text-sm" style={{ color: "#7a6020" }}>
                    You can use the public libraries below for reading.
                  </p>
                </div>
              </div>
            )}
          </div>

          {/* ── SECTION 2: Public Libraries (always visible) ── */}
          <div id="public-libraries" data-ocid="elibrary-public-links">
            <div className="flex items-center gap-2 mb-6">
              <BookOpen
                className="w-6 h-6 flex-shrink-0"
                style={{ color: "#1a3a6b" }}
              />
              <h2
                className="font-display font-bold text-xl"
                style={{ color: "#1a3a6b" }}
              >
                Public Libraries &amp; Free Resources
              </h2>
              <div
                className="flex-1 h-0.5 ml-3 rounded"
                style={{ background: "#c9a84c" }}
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-5">
              {PUBLIC_LIBRARIES.map((lib, idx) => (
                <div
                  key={lib.url}
                  className="flex flex-col rounded-xl border-2 overflow-hidden transition-shadow duration-200 hover:shadow-lg"
                  style={{
                    borderColor: "#1a3a6b",
                    borderTopWidth: "4px",
                  }}
                  data-ocid={`public-lib-${idx + 1}`}
                >
                  <div className="flex-1 px-4 pt-4 pb-3">
                    <p
                      className="font-bold text-sm leading-snug mb-2"
                      style={{ color: "#1a3a6b" }}
                    >
                      {lib.name}
                    </p>
                    <p className="text-xs text-muted-foreground leading-relaxed">
                      {lib.desc}
                    </p>
                  </div>
                  <div className="px-4 pb-4 pt-1">
                    <a
                      href={lib.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="block w-full"
                    >
                      <button
                        type="button"
                        className="w-full flex items-center justify-center gap-2 py-2 px-3 rounded-lg text-xs font-semibold transition-all hover:opacity-90 active:scale-95"
                        style={{
                          background: "#c9a84c",
                          color: "#1a3a6b",
                        }}
                      >
                        <ExternalLink className="w-3.5 h-3.5" />
                        Visit Library
                      </button>
                    </a>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Note */}
          <div
            className="rounded-lg p-4 text-sm border"
            style={{
              background: "rgba(201,168,76,0.08)",
              borderColor: "rgba(201,168,76,0.3)",
              color: "#5a4010",
            }}
          >
            <strong>Note:</strong> All public library links above are external
            government and open-access platforms. For any library-related
            queries, please contact the school office at{" "}
            <Link
              to="/contact"
              style={{ color: "#1a3a6b" }}
              className="underline font-medium"
            >
              our Contact page
            </Link>
            .
          </div>
        </div>
      </section>
    </Layout>
  );
}
