import type { ReactNode } from "react";
import { NoticePopup } from "../pages/NoticePopup";
import { Footer } from "./Footer";
import { Header } from "./Header";

interface LayoutProps {
  children: ReactNode;
  /** When true, footer is omitted (e.g. admin panel has its own chrome) */
  noFooter?: boolean;
  /** When true, header is omitted */
  noHeader?: boolean;
}

export function Layout({ children, noFooter, noHeader }: LayoutProps) {
  return (
    <div className="min-h-screen flex flex-col bg-background">
      {!noHeader && <Header />}
      <main className="flex-1 bg-background">{children}</main>
      {!noFooter && <Footer />}
      <NoticePopup />
    </div>
  );
}
