import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "PureNest Dairy — Fresh From Farm to Family",
  description:
    "PureNest Dairy delivers 100% organic, farm-fresh milk and dairy products straight to your doorstep every morning.",
  keywords: "organic milk, dairy, farm fresh, PureNest, ghee, paneer, butter",
  openGraph: {
    title: "PureNest Dairy",
    description: "Fresh From Farm to Family.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
