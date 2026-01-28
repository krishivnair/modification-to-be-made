// app/layout.tsx
import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { Toaster } from "react-hot-toast";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "SRMKZILLA Recruitment",
  description: "Join the best technical club.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark scroll-smooth">
      <body className={`${inter.className} bg-[#09090b] text-white antialiased selection:bg-[#26baff]/30 selection:text-[#26baff]`}>
        {/* Toast notifications will now work globally */}
        <Toaster 
          position="bottom-right"
          toastOptions={{
            style: {
              background: '#0a0a0a',
              color: '#fff',
              border: '1px solid #27272a',
              fontSize: '14px',
            },
          }}
        />
        <main>{children}</main>
      </body>
    </html>
  );
}