import type { Metadata, Viewport } from "next";
import { ClerkProvider } from "@clerk/nextjs";
import { Geist, Outfit } from "next/font/google";
import { cookies } from "next/headers";
import { THEME_COOKIE, parseThemePref, themeAttribute } from "@/lib/theme";
import "./globals.css";

// Self-hosted by next/font at build time — no runtime request to Google, so
// the CSP's `font-src 'self'` is unaffected.
const geist = Geist({ subsets: ["latin"], variable: "--font-geist", display: "swap" });
const outfit = Outfit({ subsets: ["latin"], variable: "--font-outfit", display: "swap" });

export const metadata: Metadata = {
  title: "Graceful",
  description: "Scheduling, setlist, and music coordination for worship teams.",
  applicationName: "Graceful",
  appleWebApp: { capable: true, title: "Graceful", statusBarStyle: "default" },
  icons: {
    icon: [{ url: "/icons/icon.svg", type: "image/svg+xml" }],
    // Explicit metadata.icons suppresses Next's automatic file-convention
    // merge of app/apple-icon.tsx, so it must be linked here manually.
    apple: [{ url: "/apple-icon", sizes: "180x180", type: "image/png" }],
  },
  // appleWebApp.capable only emits name="mobile-web-app-capable" in this
  // Next version; iOS Safari also needs the apple-prefixed tag.
  other: { "apple-mobile-web-app-capable": "yes" },
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#eef1f7" },
    { media: "(prefers-color-scheme: dark)", color: "#0b0f1c" },
  ],
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
};

// middleware.ts generates a fresh CSP nonce per request and signs Next's own
// inline bootstrap scripts with it — but Next only does that signing at
// render time. Static prerendering (the default whenever a route has
// nothing else forcing dynamic rendering) bakes HTML at build time with no
// nonce, so the browser's CSP blocks those scripts and the app never
// hydrates. Forcing dynamic rendering here, at the root, guarantees every
// route under this layout always renders per-request and gets a valid
// nonce; a child segment cannot opt back into static rendering once a
// parent forces dynamic.
export const dynamic = "force-dynamic";

// Clerk's sign-in / sign-up widgets in Chorus colours and type. Clerk derives
// its own shades from these, so they are concrete values, not CSS variables.
const clerkAppearance = {
  variables: {
    colorPrimary: "#3366ff",
    borderRadius: "14px",
    fontFamily: "var(--font-geist), -apple-system, BlinkMacSystemFont, sans-serif",
  },
};

export default async function RootLayout({ children }: { children: React.ReactNode }) {
  // The theme is applied on the server from a cookie, so the first paint is
  // already right (no flash, and no inline script needed under the CSP).
  const theme = themeAttribute(parseThemePref((await cookies()).get(THEME_COOKIE)?.value));

  return (
    <ClerkProvider appearance={clerkAppearance}>
      <html lang="en" data-theme={theme} className={`${geist.variable} ${outfit.variable}`}>
        <body>{children}</body>
      </html>
    </ClerkProvider>
  );
}
