import type { Metadata } from "next";
import Script from "next/script";
import { PreferencesProvider } from "@/components/providers/preferences-provider";
import "./globals.css";

export const metadata: Metadata = { title: "مثمر | Mothmer", description: "Mothmer influencer advertising platform" };

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="ar" dir="rtl" suppressHydrationWarning><head><Script id="theme-init" strategy="beforeInteractive">{`(function(){try{var t=localStorage.getItem('mothmer-theme');var d=t?t==='dark':matchMedia('(prefers-color-scheme:dark)').matches;document.documentElement.classList.toggle('dark',d);document.documentElement.style.colorScheme=d?'dark':'light';var l=localStorage.getItem('mothmer-locale')||'ar';document.documentElement.lang=l;document.documentElement.dir=l==='ar'?'rtl':'ltr'}catch(e){}})()`}</Script></head><body className="font-sans antialiased"><PreferencesProvider>{children}</PreferencesProvider></body></html>;
}
