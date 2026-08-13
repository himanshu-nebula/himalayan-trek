import { ReactNode } from "react";
import { AppProvider } from "@/app/provider";
import { PublicLayout } from "@/components/layouts/public-layout";
import "@/styles/globals.css";

export const metadata = {
  title: "Himalayan Treks India | Guided Himalayan Expeditions",
  description: "Discover India's most breathtaking Himalayan treks — from the Valley of Flowers to Roopkund. Guided expeditions for every level of adventurer.",
};

const RootLayout = async ({ children }: { children: ReactNode }) => {
  return (
    <html lang="en">
      <body>
        <AppProvider>
          <PublicLayout>{children}</PublicLayout>
        </AppProvider>
      </body>
    </html>
  );
};

export default RootLayout;

export const dynamic = 'force-dynamic';
