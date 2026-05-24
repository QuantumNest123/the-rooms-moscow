import type { Metadata } from "next";
import { Cormorant_Garamond, Onest, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import { SmoothScrollProvider } from "@/components/SmoothScrollProvider";
import { Navigation } from "@/components/Navigation";
import { LoadingScreen } from "@/components/LoadingScreen";

const display = Cormorant_Garamond({
  variable: "--font-display",
  subsets: ["latin", "cyrillic"],
  weight: ["300", "400", "500", "600", "700"],
  style: ["normal", "italic"],
  display: "swap",
});

const body = Onest({
  variable: "--font-body",
  subsets: ["latin", "cyrillic"],
  weight: ["300", "400", "500", "600", "700"],
  display: "swap",
});

const mono = JetBrains_Mono({
  variable: "--font-mono",
  subsets: ["latin", "cyrillic"],
  weight: ["300", "400", "500"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "THE ROOMS — Пространство для эмоций · Москва",
  description:
    "11 уникальных тематических комнат для кино, игр, вечеринок, свиданий и встреч с друзьями. Премиальное пространство развлечений на проспекте Вернадского.",
  openGraph: {
    title: "THE ROOMS — Пространство для эмоций",
    description:
      "11 тематических комнат. Кино, игры, ужины, праздники. Москва, проспект Вернадского, 29.",
    type: "website",
    locale: "ru_RU",
  },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html
      lang="ru"
      className={`${display.variable} ${body.variable} ${mono.variable} h-full antialiased`}
    >
      <head>
        {/* Touch-device probe — runs sync before paint, sets data-touch="true" on <html>.
            Used by CSS to force the Rooms carousel on iPads regardless of viewport width. */}
        <script
          dangerouslySetInnerHTML={{
            __html: `(function(){try{var t='ontouchstart'in window||navigator.maxTouchPoints>0||navigator.msMaxTouchPoints>0;if(t)document.documentElement.dataset.touch='true';}catch(e){}})();`,
          }}
        />
      </head>
      <body className="bg-ink text-champagne font-body selection:bg-ember-500/40 selection:text-champagne">
        <LoadingScreen />
        <SmoothScrollProvider>
          <Navigation />
          {children}
        </SmoothScrollProvider>
      </body>
    </html>
  );
}
