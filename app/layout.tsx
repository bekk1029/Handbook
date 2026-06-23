import type { Metadata } from "next";
import "./globals.css";
import Sidebar from "./components/Sidebar";

export const metadata: Metadata = {
  title: "IT Support Handbook",
  description: "Runbook · Cases · Dashboard",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="mn">
      <body className="flex min-h-screen" style={{ background: "#EEF1FB" }}>
        <Sidebar />
        <main className="flex-1 overflow-auto">
          <div className="max-w-5xl mx-auto py-8 px-8">
            {children}
          </div>
        </main>
      </body>
    </html>
  );
}
