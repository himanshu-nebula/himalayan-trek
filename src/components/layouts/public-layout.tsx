"use client";

import { ReactNode } from "react";
import { usePathname } from "next/navigation";
import { Navbar } from "@/components/navigation/navbar";
import { Footer } from "@/components/navigation/footer";

export function PublicLayout({ children }: { children: ReactNode }) {
  const pathname = usePathname();
  
  // Don't show navbar/footer on dashboard pages (/app/*) or auth pages
  const isAppRoute = pathname?.startsWith("/app");
  const isAuthRoute = pathname?.startsWith("/auth");
  const showPublicLayout = !isAppRoute && !isAuthRoute;

  if (showPublicLayout) {
    return (
      <div className="flex min-h-screen flex-col">
        <Navbar />
        <main className="flex-1 pt-16">{children}</main>
        <Footer />
      </div>
    );
  }

  // For app and auth routes, just render children without navbar/footer
  return <>{children}</>;
}