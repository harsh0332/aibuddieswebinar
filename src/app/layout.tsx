import type { Metadata } from "next";
import { Inter, Space_Grotesk, Noto_Sans_Devanagari } from "next/font/google";
import Script from "next/script";
import { WORKSHOP_CONFIG } from "@/config/workshop";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  variable: "--font-space-grotesk",
  display: "swap",
});

const notoDevanagari = Noto_Sans_Devanagari({
  subsets: ["devanagari", "latin"],
  variable: "--font-noto-devanagari",
  display: "swap",
  weight: ["400", "700"],
});

export const metadata: Metadata = {
  title: "Learn 6 Money-Making AI Skills LIVE — ₹9 Workshop | AI Buddies",
  description: "Join the 3-Hour LIVE Zoom workshop by AI Buddies. Master 6 high-income AI tools, automate content creation, and double your speed. Register now for just ₹9!",
  metadataBase: new URL("https://aibuddies.in"),
  alternates: {
    canonical: "/",
  },
  openGraph: {
    title: "Learn 6 Money-Making AI Skills LIVE — ₹9 Workshop | AI Buddies",
    description: "Join the 3-Hour LIVE Zoom workshop by AI Buddies. Master 6 high-income AI tools, automate content creation, and double your speed. Register now for just ₹9!",
    type: "website",
    locale: "en_IN",
    images: [
      {
        url: "/og-image.jpg",
        width: 1200,
        height: 630,
        alt: "AI Creator Stack Live Workshop — ₹9 Only",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Learn 6 Money-Making AI Skills LIVE — ₹9 Workshop | AI Buddies",
    description: "Learn 6 high-income AI tools LIVE in 3 hours for just ₹9.",
    images: ["/og-image.jpg"],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="scroll-smooth">
      <head>
        {/* Preconnect to Razorpay for faster redirection */}
        <link rel="preconnect" href="https://pages.razorpay.com" />
        
        {/* Eagerly preload above-the-fold Hero Lottie animations */}
        <link rel="preload" href="/animations/ai_assembly_line.json" as="fetch" crossOrigin="anonymous" />
        <link rel="preload" href="/animations/ai_assembly_line_mobile.json" as="fetch" crossOrigin="anonymous" />
        
        {/* Google Tag Manager */}
        <Script id="gtm" strategy="afterInteractive">
          {`(function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':
          new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],
          j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;j.src=
          'https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);
          })(window,document,'script','dataLayer','${WORKSHOP_CONFIG.gtmId}');`}
        </Script>

        {/* Meta Pixel Code */}
        <Script id="fb-pixel" strategy="afterInteractive">
          {`!function(f,b,e,v,n,t,s)
          {if(f.fbq)return;n=f.fbq=function(){n.callMethod?
          n.callMethod.apply(n,arguments):n.queue.push(arguments)};
          if(!f._fbq)f._fbq=n;n.push=n;n.loaded=!0;n.version='2.0';
          n.queue=[];t=b.createElement(e);t.async=!0;
          t.src=v;s=b.getElementsByTagName(e)[0];
          s.parentNode.insertBefore(t,s)}(window, document,'script',
          'https://connect.facebook.net/en_US/fbevents.js');
          fbq('init', '${WORKSHOP_CONFIG.metaPixelId}');
          fbq('track', 'PageView');`}
        </Script>
      </head>
      <body
        className={`${inter.variable} ${spaceGrotesk.variable} ${notoDevanagari.variable} antialiased font-sans bg-brand-bg text-brand-text-head`}
      >
        {/* Google Tag Manager (noscript fallback) */}
        <noscript>
          <iframe
            src={`https://www.googletagmanager.com/ns.html?id=${WORKSHOP_CONFIG.gtmId}`}
            height="0"
            width="0"
            style={{ display: "none", visibility: "hidden" }}
          />
        </noscript>
        {children}
      </body>
    </html>
  );
}
