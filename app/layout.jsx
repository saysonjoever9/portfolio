import "@fontsource-variable/dm-sans";
import "@fontsource/ibm-plex-mono/latin-500.css";
import "./globals.css";
import schema from "./schema.json";
const base = "https://saysonjoever9.vercel.app/";
const title = "Freelance Software Developer, Philippines | Joever Sayson";
const description =
  "Independent software engineer in General Santos City, Philippines. Explore my web, mobile, AI and IoT projects, research and QA reviews.";
const image = {
  url: base + "assets/images/brand/share.png",
  width: 1200,
  height: 630,
  alt: "Joever Sayson, software engineer",
};
export const viewport = { themeColor: "#faf9f5", viewportFit: "cover" };
export const metadata = {
  metadataBase: new URL(base),
  title,
  description,
  authors: [{ name: "Joever L. Sayson" }],
  alternates: { canonical: base },
  icons: { icon: { url: "/assets/images/brand/js-tab.svg", type: "image/svg+xml", sizes: "any" } },
  manifest: "/assets/site.webmanifest",
  verification: { google: "Ytc2tnySgjAP17rRGHFTsi32sHTrhYGUIhl9nh9dzcc" },
  openGraph: {
    type: "website",
    title,
    description,
    url: base,
    siteName: "Joever Sayson",
    images: [image],
  },
  twitter: { card: "summary_large_image", title, description, images: [image] },
};
export default function Layout({ children }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <script
          dangerouslySetInnerHTML={{
            __html: `(function(){var value;try{value=localStorage.getItem("portfolio-theme")}catch{}document.documentElement.dataset.theme=value||(matchMedia("(prefers-color-scheme: dark)").matches?"dark":"light")})();`,
          }}
        />
      </head>
      <body>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
        />
        {children}
      </body>
    </html>
  );
}
