// Re-export types from backend.d.ts for use throughout the frontend
export type {
  SchoolInfo,
  PrincipalMessage,
  NewsItem,
  Event,
  GalleryAlbum,
  GalleryPhoto,
  HomeworkItem,
  StaffMember,
  CbseLink,
  Id,
  Timestamp,
} from "../backend.d.ts";

export const CLASS_LEVELS = [
  "Class 5",
  "Class 6",
  "Class 7",
  "Class 8",
  "Class 9",
  "Class 10",
  "Class 11",
  "Class 12",
] as const;

export type ClassLevel = (typeof CLASS_LEVELS)[number];

export const NAV_LINKS = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about" },
  { label: "Principal", href: "/principal" },
  { label: "News", href: "/news" },
  { label: "Events", href: "/events" },
  { label: "Gallery", href: "/gallery" },
  { label: "Homework", href: "/homework" },
  { label: "Staff", href: "/staff" },
  { label: "Contact", href: "/contact" },
] as const;
