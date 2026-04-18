import { Skeleton } from "@/components/ui/skeleton";
import {
  RouterProvider,
  createRootRoute,
  createRoute,
  createRouter,
} from "@tanstack/react-router";
import { type ComponentType, Suspense, lazy, useEffect } from "react";

// ── Lazy page imports ────────────────────────────────────────────────────────
const HomePage = lazy(() => import("./pages/HomePage"));
const AboutPage = lazy(() => import("./pages/AboutPage"));
const PrincipalPage = lazy(() => import("./pages/PrincipalPage"));
const NewsPage = lazy(() => import("./pages/NewsPage"));
const EventsPage = lazy(() => import("./pages/EventsPage"));
const GalleryPage = lazy(() => import("./pages/GalleryPage"));
const HomeworkPage = lazy(() => import("./pages/HomeworkPage"));
const StaffPage = lazy(() => import("./pages/StaffPage"));
const CbseLinksPage = lazy(() => import("./pages/CbseLinksPage"));
const ContactPage = lazy(() => import("./pages/ContactPage"));
const InfrastructurePage = lazy(() => import("./pages/InfrastructurePage"));
const ClubsPage = lazy(() => import("./pages/ClubsPage"));
const NssPage = lazy(() => import("./pages/NssPage"));
const GuidePage = lazy(() => import("./pages/GuidePage"));
const MandatoryDisclosurePage = lazy(
  () => import("./pages/MandatoryDisclosurePage"),
);
const ClusterHeadPage = lazy(() => import("./pages/ClusterHeadPage"));
const EnrolmentPage = lazy(() => import("./pages/EnrolmentPage"));
const FeeStructurePage = lazy(() => import("./pages/FeeStructurePage"));
const ELibraryPage = lazy(() => import("./pages/ELibraryPage"));
const EMagazinePage = lazy(() => import("./pages/EMagazinePage"));
const MiscellaneousPage = lazy(() => import("./pages/MiscellaneousPage"));

// Admin pages
const AdminLoginPage = lazy(() => import("./pages/admin/AdminLoginPage"));
const AdminDashboard = lazy(() => import("./pages/admin/AdminDashboard"));
const AdminNews = lazy(() => import("./pages/admin/AdminNews"));
const AdminEvents = lazy(() => import("./pages/admin/AdminEvents"));
const AdminGallery = lazy(() => import("./pages/admin/AdminGallery"));
const AdminHomework = lazy(() => import("./pages/admin/AdminHomework"));
const AdminStaff = lazy(() => import("./pages/admin/AdminStaff"));
const AdminPrincipal = lazy(() => import("./pages/admin/AdminPrincipal"));
const AdminCbseLinks = lazy(() => import("./pages/admin/AdminCbseLinks"));
const AdminSchoolInfo = lazy(() => import("./pages/admin/AdminSchoolInfo"));
const AdminInfrastructure = lazy(
  () => import("./pages/admin/AdminInfrastructure"),
);
const AdminClubs = lazy(() => import("./pages/admin/AdminClubs"));
const AdminNss = lazy(() => import("./pages/admin/AdminNss"));
const AdminGuide = lazy(() => import("./pages/admin/AdminGuide"));
const AdminMandatoryDisclosure = lazy(
  () => import("./pages/admin/AdminMandatoryDisclosure"),
);
const AdminClusterHead = lazy(() => import("./pages/admin/AdminClusterHead"));
const AdminEnrolment = lazy(() => import("./pages/admin/AdminEnrolment"));
const AdminFeeStructure = lazy(() => import("./pages/admin/AdminFeeStructure"));
const AdminSettings = lazy(() => import("./pages/admin/AdminSettings"));
const AdminQuickLinks = lazy(() => import("./pages/admin/AdminQuickLinks"));
const AdminMiscellaneous = lazy(
  () => import("./pages/admin/AdminMiscellaneous"),
);
const AdminELibrary = lazy(() => import("./pages/admin/AdminELibrary"));
const AdminSocialMedia = lazy(() => import("./pages/admin/AdminSocialMedia"));
const AdminHighlights = lazy(() => import("./pages/admin/AdminHighlights"));
const AdminAlumni = lazy(() => import("./pages/admin/AdminAlumni"));
const AdminEMagazine = lazy(() => import("./pages/admin/AdminEMagazine"));
const AdminSafety = lazy(() => import("./pages/admin/AdminSafety"));
const AdminNotice = lazy(() => import("./pages/admin/AdminNotice"));
const AlumniRegisterPage = lazy(() => import("./pages/AlumniRegisterPage"));
const SafetyPage = lazy(() => import("./pages/SafetyPage"));

function PageLoader() {
  return (
    <div className="container mx-auto px-4 py-12 space-y-4">
      <Skeleton className="h-8 w-64" />
      <Skeleton className="h-4 w-full" />
      <Skeleton className="h-4 w-3/4" />
      <Skeleton className="h-4 w-1/2" />
    </div>
  );
}

function wrap(Component: React.LazyExoticComponent<ComponentType>) {
  return () => (
    <Suspense fallback={<PageLoader />}>
      <Component />
    </Suspense>
  );
}

// ── Root route ───────────────────────────────────────────────────────────────
const rootRoute = createRootRoute();

// ── Public routes ─────────────────────────────────────────────────────────────
const homeRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/",
  component: wrap(HomePage),
});
const aboutRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/about",
  component: wrap(AboutPage),
});
const principalRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/principal",
  component: wrap(PrincipalPage),
});
const newsRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/news",
  component: wrap(NewsPage),
});
const eventsRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/events",
  component: wrap(EventsPage),
});
const galleryRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/gallery",
  component: wrap(GalleryPage),
});
const homeworkRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/homework",
  component: wrap(HomeworkPage),
});
const staffRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/staff",
  component: wrap(StaffPage),
});
const cbseLinksRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/cbse-links",
  component: wrap(CbseLinksPage),
});
const contactRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/contact",
  component: wrap(ContactPage),
});
const infrastructureRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/infrastructure",
  component: wrap(InfrastructurePage),
});
const clubsRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/clubs",
  component: wrap(ClubsPage),
});
const nssRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/nss",
  component: wrap(NssPage),
});
const guideRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/guide",
  component: wrap(GuidePage),
});
const mandatoryDisclosureRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/mandatory-disclosure",
  component: wrap(MandatoryDisclosurePage),
});
const clusterHeadRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/cluster-head",
  component: wrap(ClusterHeadPage),
});
const enrolmentRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/enrolment",
  component: wrap(EnrolmentPage),
});
const feeStructureRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/fee-structure",
  component: wrap(FeeStructurePage),
});
const eLibraryRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/e-library",
  component: wrap(ELibraryPage),
});
const eMagazineRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/e-magazine",
  component: wrap(EMagazinePage),
});
const miscellaneousRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/miscellaneous",
  component: wrap(MiscellaneousPage),
});

// ── Admin routes ──────────────────────────────────────────────────────────────
const adminLoginRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/admin/login",
  component: wrap(AdminLoginPage),
});
const adminRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/admin",
  component: wrap(AdminDashboard),
});
const adminNewsRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/admin/news",
  component: wrap(AdminNews),
});
const adminEventsRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/admin/events",
  component: wrap(AdminEvents),
});
const adminGalleryRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/admin/gallery",
  component: wrap(AdminGallery),
});
const adminHomeworkRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/admin/homework",
  component: wrap(AdminHomework),
});
const adminStaffRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/admin/staff",
  component: wrap(AdminStaff),
});
const adminPrincipalRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/admin/principal",
  component: wrap(AdminPrincipal),
});
const adminCbseLinksRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/admin/cbse-links",
  component: wrap(AdminCbseLinks),
});
const adminSchoolInfoRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/admin/school-info",
  component: wrap(AdminSchoolInfo),
});
const adminInfrastructureRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/admin/infrastructure",
  component: wrap(AdminInfrastructure),
});
const adminClubsRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/admin/clubs",
  component: wrap(AdminClubs),
});
const adminNssRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/admin/nss",
  component: wrap(AdminNss),
});
const adminGuideRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/admin/guide",
  component: wrap(AdminGuide),
});
const adminMandatoryDisclosureRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/admin/mandatory-disclosure",
  component: wrap(AdminMandatoryDisclosure),
});
const adminClusterHeadRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/admin/cluster-head",
  component: wrap(AdminClusterHead),
});
const adminEnrolmentRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/admin/enrolment",
  component: wrap(AdminEnrolment),
});
const adminFeeStructureRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/admin/fee-structure",
  component: wrap(AdminFeeStructure),
});
const adminSettingsRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/admin/settings",
  component: wrap(AdminSettings),
});
const adminQuickLinksRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/admin/quick-links",
  component: wrap(AdminQuickLinks),
});
const adminMiscellaneousRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/admin/miscellaneous",
  component: wrap(AdminMiscellaneous),
});
const adminELibraryRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/admin/e-library",
  component: wrap(AdminELibrary),
});
const adminSocialMediaRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/admin/social-media",
  component: wrap(AdminSocialMedia),
});
const adminHighlightsRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/admin/highlights",
  component: wrap(AdminHighlights),
});
const adminAlumniRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/admin/alumni",
  component: wrap(AdminAlumni),
});
const adminEMagazineRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/admin/e-magazine",
  component: wrap(AdminEMagazine),
});
const adminSafetyRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/admin/safety",
  component: wrap(AdminSafety),
});
const adminNoticeRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/admin/notice",
  component: wrap(AdminNotice),
});
const alumniRegisterRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/alumni-register",
  component: wrap(AlumniRegisterPage),
});
const safetyRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/safety",
  component: wrap(SafetyPage),
});

const routeTree = rootRoute.addChildren([
  homeRoute,
  aboutRoute,
  principalRoute,
  newsRoute,
  eventsRoute,
  galleryRoute,
  homeworkRoute,
  staffRoute,
  cbseLinksRoute,
  contactRoute,
  infrastructureRoute,
  clubsRoute,
  nssRoute,
  guideRoute,
  mandatoryDisclosureRoute,
  clusterHeadRoute,
  enrolmentRoute,
  feeStructureRoute,
  eLibraryRoute,
  eMagazineRoute,
  miscellaneousRoute,
  adminLoginRoute,
  adminRoute,
  adminNewsRoute,
  adminEventsRoute,
  adminGalleryRoute,
  adminHomeworkRoute,
  adminStaffRoute,
  adminPrincipalRoute,
  adminCbseLinksRoute,
  adminSchoolInfoRoute,
  adminInfrastructureRoute,
  adminClubsRoute,
  adminNssRoute,
  adminGuideRoute,
  adminMandatoryDisclosureRoute,
  adminClusterHeadRoute,
  adminEnrolmentRoute,
  adminFeeStructureRoute,
  adminSettingsRoute,
  adminQuickLinksRoute,
  adminMiscellaneousRoute,
  adminELibraryRoute,
  adminSocialMediaRoute,
  adminHighlightsRoute,
  adminAlumniRoute,
  adminEMagazineRoute,
  adminSafetyRoute,
  adminNoticeRoute,
  alumniRegisterRoute,
  safetyRoute,
]);

const router = createRouter({ routeTree });

declare module "@tanstack/react-router" {
  interface Register {
    router: typeof router;
  }
}

export default function App() {
  // Block common keyboard shortcuts used to save/inspect images
  useEffect(() => {
    function handleKeyDown(e: KeyboardEvent) {
      const ctrl = e.ctrlKey || e.metaKey;
      // Block Ctrl+S (save), Ctrl+U (view source), Ctrl+P (print)
      if (
        ctrl &&
        (e.key === "s" ||
          e.key === "S" ||
          e.key === "u" ||
          e.key === "U" ||
          e.key === "p" ||
          e.key === "P")
      ) {
        e.preventDefault();
        return false;
      }
      // Block Ctrl+Shift+I / Ctrl+Shift+J (DevTools) — deterrent only
      if (
        ctrl &&
        e.shiftKey &&
        (e.key === "i" || e.key === "I" || e.key === "j" || e.key === "J")
      ) {
        e.preventDefault();
        return false;
      }
      // Block F12 (DevTools) — deterrent only
      if (e.key === "F12") {
        e.preventDefault();
        return false;
      }
    }
    document.addEventListener("keydown", handleKeyDown);
    return () => document.removeEventListener("keydown", handleKeyDown);
  }, []);

  return <RouterProvider router={router} />;
}
