import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import { Link, useNavigate } from "@tanstack/react-router";
import {
  BookOpen,
  Building2,
  CalendarDays,
  Compass,
  ExternalLink,
  FileText,
  FolderOpen,
  ImageIcon,
  IndianRupee,
  LayoutDashboard,
  LayoutList,
  Library,
  LogOut,
  Megaphone,
  Network,
  Newspaper,
  School,
  Settings,
  Share2,
  Shield,
  Star,
  Users,
  Users2,
} from "lucide-react";
import { ProtectedRoute } from "../../components/ProtectedRoute";
import {
  useAlbums,
  useEvents,
  useHomework,
  useNews,
  usePhotos,
  useStaff,
} from "../../hooks/useBackend";
import { useAuthStore } from "../../store/authStore";

const adminSections = [
  {
    label: "School Info",
    href: "/admin/school-info",
    icon: School,
    desc: "Update address, contact, about",
  },
  {
    label: "Principal's Message",
    href: "/admin/principal",
    icon: Shield,
    desc: "Edit principal's message & photo",
  },
  {
    label: "School Highlights",
    href: "/admin/highlights",
    icon: Star,
    desc: "Manage homepage highlight cards (founded, classes, etc.)",
  },
  {
    label: "News & Notices",
    href: "/admin/news",
    icon: Newspaper,
    desc: "Manage news, notices & circulars",
  },
  {
    label: "Events",
    href: "/admin/events",
    icon: CalendarDays,
    desc: "Upcoming & past events",
  },
  {
    label: "Gallery",
    href: "/admin/gallery",
    icon: ImageIcon,
    desc: "Albums & photos",
  },
  {
    label: "Homework",
    href: "/admin/homework",
    icon: BookOpen,
    desc: "Assignments by class (5–12)",
  },
  {
    label: "Staff Directory",
    href: "/admin/staff",
    icon: Users,
    desc: "Teachers & non-teaching staff",
  },
  {
    label: "CBSE Links",
    href: "/admin/cbse-links",
    icon: ExternalLink,
    desc: "Manage footer CBSE links",
  },
  {
    label: "Infrastructure & Safety",
    href: "/admin/infrastructure",
    icon: Building2,
    desc: "Labs, workshops, E-Magazine & safety docs",
  },
  {
    label: "Clubs",
    href: "/admin/clubs",
    icon: Star,
    desc: "Manage school clubs with photos",
  },
  {
    label: "NSS",
    href: "/admin/nss",
    icon: Users2,
    desc: "National Service Scheme info & photos",
  },
  {
    label: "Scouts & Guides",
    href: "/admin/guide",
    icon: Compass,
    desc: "Scouts & Guides info & photos",
  },
  {
    label: "Mandatory Public Disclosure",
    href: "/admin/mandatory-disclosure",
    icon: FileText,
    desc: "Upload & manage up to 15 PDF documents",
  },
  {
    label: "School as Cluster Head",
    href: "/admin/cluster-head",
    icon: Network,
    desc: "Cluster school list with principal & contact",
  },
  {
    label: "Class-wise Enrolment",
    href: "/admin/enrolment",
    icon: Users,
    desc: "Update boys, girls & total by class",
  },
  {
    label: "Fee Structure",
    href: "/admin/fee-structure",
    icon: IndianRupee,
    desc: "Set lumpsum fees for Classes 9–12 by category",
  },
  {
    label: "E-Library",
    href: "/admin/e-library",
    icon: Library,
    desc: "Manage digital library resources and links",
  },
  {
    label: "Quick Links Order",
    href: "/admin/quick-links",
    icon: LayoutList,
    desc: "Reorder and enable/disable quick link tabs",
  },
  {
    label: "Miscellaneous",
    href: "/admin/miscellaneous",
    icon: FolderOpen,
    desc: "Manage miscellaneous links and content",
  },
  {
    label: "Social Media Links",
    href: "/admin/social-media",
    icon: Share2,
    desc: "Update Instagram, YouTube, Facebook, X links",
  },
  {
    label: "Notice",
    href: "/admin/notice",
    icon: Megaphone,
    desc: "Manage the notice popup shown to site visitors",
  },
  {
    label: "Settings / Change Password",
    href: "/admin/settings",
    icon: Settings,
    desc: "Change admin username and password",
  },
];

function StatCard({
  label,
  value,
  loading,
  icon: Icon,
  href,
}: {
  label: string;
  value: number;
  loading: boolean;
  icon: React.ElementType;
  href: string;
}) {
  return (
    <Link
      to={href}
      className="bg-card border border-border rounded p-4 flex items-center gap-3 hover:border-accent/40 transition-smooth card-shadow group"
      data-ocid={`stat-${label.toLowerCase().replace(/\s+/g, "-")}`}
    >
      <div className="w-10 h-10 bg-primary/10 rounded flex items-center justify-center flex-shrink-0 group-hover:bg-accent/15 transition-colors">
        <Icon className="w-5 h-5 text-primary group-hover:text-accent transition-colors" />
      </div>
      <div>
        {loading ? (
          <Skeleton className="h-6 w-8 mb-1" />
        ) : (
          <p className="text-2xl font-display font-bold text-primary leading-none">
            {value}
          </p>
        )}
        <p className="text-xs text-muted-foreground mt-0.5">{label}</p>
      </div>
    </Link>
  );
}

export default function AdminDashboard() {
  const logout = useAuthStore((s) => s.logout);
  const navigate = useNavigate();

  const { data: news, isLoading: newsLoading } = useNews();
  const { data: events, isLoading: eventsLoading } = useEvents();
  const { data: albums, isLoading: albumsLoading } = useAlbums();
  const { data: photos, isLoading: photosLoading } = usePhotos();
  const { data: homework, isLoading: hwLoading } = useHomework();
  const { data: staff, isLoading: staffLoading } = useStaff();

  function handleLogout() {
    logout();
    navigate({ to: "/" });
  }

  const publishedNews = (news ?? []).filter((n) => n.isPublished).length;
  const upcomingEvents = (events ?? []).filter(
    (e) => e.status === "upcoming",
  ).length;

  return (
    <ProtectedRoute>
      <div className="min-h-screen bg-muted/30">
        {/* Admin header */}
        <header
          className="bg-primary text-primary-foreground border-b border-primary/80 shadow-subtle"
          data-ocid="admin-header"
        >
          <div className="container mx-auto px-4 py-3 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <Shield className="w-6 h-6 text-accent" />
              <div>
                <h1 className="font-display font-bold text-lg leading-none">
                  Admin Panel
                </h1>
                <p className="text-xs text-primary-foreground/70">
                  GMSSS Sector 27C, Chandigarh
                </p>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <Link
                to="/"
                className="text-xs text-primary-foreground/70 hover:text-accent transition-colors"
              >
                View Site
              </Link>
              <Button
                variant="outline"
                size="sm"
                onClick={handleLogout}
                className="text-xs border-primary-foreground/30 text-primary-foreground hover:bg-primary-foreground/10"
                data-ocid="admin-logout"
              >
                <LogOut className="w-3.5 h-3.5 mr-1.5" />
                Logout
              </Button>
            </div>
          </div>
        </header>

        <div className="container mx-auto px-4 py-8">
          <div className="flex items-center gap-2 mb-1">
            <LayoutDashboard className="w-5 h-5 text-accent" />
            <h2 className="font-display text-2xl font-bold text-primary">
              Admin Dashboard
            </h2>
          </div>
          <p className="text-muted-foreground text-sm mb-8">
            Welcome back. Manage all website content from here.
          </p>

          {/* Stats Row */}
          <div className="mb-8">
            <h3 className="font-semibold text-sm text-muted-foreground uppercase tracking-wider mb-3">
              Quick Stats
            </h3>
            <div
              className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3"
              data-ocid="admin-stats-grid"
            >
              <StatCard
                label="Published News"
                value={publishedNews}
                loading={newsLoading}
                icon={Newspaper}
                href="/admin/news"
              />
              <StatCard
                label="Upcoming Events"
                value={upcomingEvents}
                loading={eventsLoading}
                icon={CalendarDays}
                href="/admin/events"
              />
              <StatCard
                label="Albums"
                value={(albums ?? []).length}
                loading={albumsLoading}
                icon={ImageIcon}
                href="/admin/gallery"
              />
              <StatCard
                label="Gallery Photos"
                value={(photos ?? []).length}
                loading={photosLoading}
                icon={ImageIcon}
                href="/admin/gallery"
              />
              <StatCard
                label="Homework Items"
                value={(homework ?? []).length}
                loading={hwLoading}
                icon={BookOpen}
                href="/admin/homework"
              />
              <StatCard
                label="Staff Members"
                value={(staff ?? []).length}
                loading={staffLoading}
                icon={Users}
                href="/admin/staff"
              />
            </div>
          </div>

          {/* Section Cards */}
          <h3 className="font-semibold text-sm text-muted-foreground uppercase tracking-wider mb-3">
            Manage Content
          </h3>
          <div
            className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4"
            data-ocid="admin-sections-grid"
          >
            {adminSections.map(({ label, href, icon: Icon, desc }) => (
              <Link
                key={href}
                to={href}
                className="flex items-center gap-4 bg-card border border-border rounded p-5 card-shadow hover:border-accent/40 hover:shadow-card-lg transition-smooth group"
                data-ocid={`admin-section-${href.replace("/admin/", "")}`}
              >
                <div className="w-11 h-11 bg-primary/10 rounded flex items-center justify-center flex-shrink-0 group-hover:bg-accent/15 transition-colors">
                  <Icon className="w-5 h-5 text-primary group-hover:text-accent transition-colors" />
                </div>
                <div className="min-w-0">
                  <p className="font-semibold text-foreground text-sm">
                    {label}
                  </p>
                  <p className="text-xs text-muted-foreground mt-0.5 leading-tight">
                    {desc}
                  </p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </div>
    </ProtectedRoute>
  );
}
