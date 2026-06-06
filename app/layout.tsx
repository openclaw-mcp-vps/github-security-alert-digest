import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "GitHub Security Alert Digest",
  description: "Weekly security vulnerability digest for GitHub repos. Aggregates and prioritizes security alerts across all your repositories with risk scoring and remediation suggestions."
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <script defer src="https://umami.microtool.dev/script.js" data-website-id="ef3d1e2b-892c-49f5-a38b-9aabe9cc4dba"></script>
      </head>
      <body className="bg-[#0d1117] text-[#c9d1d9] min-h-screen">
        {children}
      </body>
    </html>
  );
}
