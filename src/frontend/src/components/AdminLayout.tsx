import { Button } from "@/components/ui/button";
import { Link, useNavigate } from "@tanstack/react-router";
import {
  BookOpen,
  Building2,
  CalendarDays,
  Compass,
  ExternalLink,
  FileText,
  FolderOpen,
  GraduationCap,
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
  ShieldCheck,
  Star,
  Users,
  Users2,
} from "lucide-react";
import type { ReactNode } from "react";
import { Toaster } from "sonner";
import { useAuthStore } from "../store/authStore";

const adminNav = [
  { label: "Dashboard", href: "/admin", icon: LayoutDashboard },
  { label: "School Info", href: "/admin/school-info", icon: School },
  { label: "Principal", href: "/admin/principal", icon: Shield },
  { label: "News", href: "/admin/news", icon: Newspaper },
  { label: "Events", href: "/admin/events", icon: CalendarDays },
  { label: "Gallery", href: "/admin/gallery", icon: ImageIcon },
  { label: "Homework", href: "/admin/homework", icon: BookOpen },
  { label: "Staff", href: "/admin/staff", icon: Users },
  { label: "CBSE Links", href: "/admin/cbse-links", icon: ExternalLink },
  {
    label: "Infrastructure & Safety",
    href: "/admin/infrastructure",
    icon: Building2,
  },
  { label: "Clubs", href: "/admin/clubs", icon: Star },
  { label: "NSS", href: "/admin/nss", icon: Users2 },
  { label: "Scouts & Guides", href: "/admin/guide", icon: Compass },
  {
    label: "Public Disclosure",
    href: "/admin/mandatory-disclosure",
    icon: FileText,
  },
  { label: "Cluster Head", href: "/admin/cluster-head", icon: Network },
  { label: "Enrolment", href: "/admin/enrolment", icon: Users },
  { label: "Fee Structure", href: "/admin/fee-structure", icon: IndianRupee },
  { label: "E-Library", href: "/admin/e-library", icon: Library },
  { label: "E-Magazine", href: "/admin/e-magazine", icon: Newspaper },
  { label: "School Safety", href: "/admin/safety", icon: ShieldCheck },
  { label: "Notice", href: "/admin/notice", icon: Megaphone },
  { label: "Quick Links Order", href: "/admin/quick-links", icon: LayoutList },
  { label: "Miscellaneous", href: "/admin/miscellaneous", icon: FolderOpen },
  { label: "Alumni Register", href: "/admin/alumni", icon: GraduationCap },
  { label: "Social Media", href: "/admin/social-media", icon: Share2 },
  { label: "School Highlights", href: "/admin/highlights", icon: Star },
  { label: "Settings", href: "/admin/settings", icon: Settings },
];

interface AdminLayoutProps {
  title: string;
  children: ReactNode;
}

export function AdminLayout({ title, children }: AdminLayoutProps) {
  const logout = useAuthStore((s) => s.logout);
  const navigate = useNavigate();

  function handleLogout() {
    logout();
    navigate({ to: "/" });
  }

  return (
    <div className="min-h-screen flex flex-col bg-muted/30">
      <Toaster position="top-right" richColors />

      {/* Top header */}
      <header
        className="bg-primary text-primary-foreground border-b border-primary/80 shadow-subtle flex-shrink-0"
        data-ocid="admin-header"
      >
        <div className="px-4 py-3 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <Shield className="w-6 h-6 text-accent" />
            <div>
              <h1 className="font-display font-bold text-base leading-none">
                Admin Panel
              </h1>
              <p className="text-xs text-primary-foreground/70">
                GMSSS Sector 27C
              </p>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <Link
              to="/"
              className="text-xs text-primary-foreground/70 hover:text-accent transition-colors hidden sm:block"
            >
              ← View Site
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

      <div className="flex flex-1 overflow-hidden">
        {/* Sidebar */}
        <aside
          className="w-56 bg-card border-r border-border flex-shrink-0 hidden md:flex flex-col py-4 overflow-y-auto"
          data-ocid="admin-sidebar"
        >
          <nav className="px-2 space-y-0.5">
            {adminNav.map(({ label, href, icon: Icon }) => (
              <Link
                key={href}
                to={href}
                className="admin-sidebar-link text-foreground hover:bg-muted hover:text-primary [&.active]:bg-primary/10 [&.active]:text-primary [&.active]:font-semibold"
                data-ocid={`sidebar-${href.replace("/admin/", "").replace("/admin", "dashboard")}`}
              >
                <Icon className="w-4 h-4 flex-shrink-0" />
                {label}
              </Link>
            ))}
          </nav>
        </aside>

        {/* Main content */}
        <main className="flex-1 overflow-auto">
          <div className="p-6 max-w-5xl">
            <h2 className="font-display text-2xl font-bold text-primary mb-6 gold-underline inline-block">
              {title}
            </h2>
            <div className="mt-5">{children}</div>
          </div>
        </main>
      </div>
    </div>
  );
}
