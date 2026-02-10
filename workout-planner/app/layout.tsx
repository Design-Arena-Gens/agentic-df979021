import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Workout Planner",
  description: "Plan your weekly workout routine",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="antialiased">
        {children}
      </body>
    </html>
  );
}
