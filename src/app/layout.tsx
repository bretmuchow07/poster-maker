import type { Metadata, Viewport } from "next";
import { DM_Sans, Fraunces, Space_Grotesk, JetBrains_Mono, Caveat } from "next/font/google";
import "./globals.css";
import { GlobalLoading } from "@/components/GlobalLoading";
import { ThemeProvider } from "@/components/ThemeProvider";

const dmSans = DM_Sans({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-dm-sans",
});

const fraunces = Fraunces({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-fraunces",
});

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-space-grotesk",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-jetbrains-mono",
});

const caveat = Caveat({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-caveat",
});

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  viewportFit: 'cover',
};

export const metadata: Metadata = {
  title: "Pressroom — Music Print Studio",
  description: "Make Music Visible. An independent music print studio—turn the albums you love into prints worth keeping, with 300 DPI export and zero tracking.",
  icons: {
    icon: '/icon.svg',
  },
  openGraph: {
    title: "Pressroom — Music Print Studio",
    description: "Make Music Visible. An independent music print studio.",
    images: ['/brand/pressroom-lockup-horizontal.jpg'],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${dmSans.variable} ${fraunces.variable} ${spaceGrotesk.variable} ${jetbrainsMono.variable} ${caveat.variable}`}
      suppressHydrationWarning
    >
      <head>
        <script
          dangerouslySetInnerHTML={{
            __html: `
              try {
                const stored = localStorage.getItem('poster-storage');
                if (stored) {
                  const parsed = JSON.parse(stored);
                  const t = parsed?.state?.theme;
                  if (t === 'light' || t === 'dark') {
                    document.documentElement.setAttribute('data-theme', t);
                  }
                }
              } catch (e) {}
            `,
          }}
        />
      </head>
      <body className="antialiased">
        <ThemeProvider>
          <GlobalLoading />
          {children}
        </ThemeProvider>
      </body>
    </html>
  );
}
