import { Inter } from "next/font/google";
import "./globals.css";
import Script from "next/script";
import { getGlobalSetting } from "@/lib/api/api.service";
import Header from "@/components/common/Header";
import Footer from "@/components/common/Footer";
import TopLoadingBar from "@/components/common/TopLoadingBar";
import NewsletterForm from "@/components/common/NewsletterForm";
import PageLoader from "@/components/common/PageLoader";
import NetworkStatusHandler from "@/components/common/NetworkStatusHandler";
export const dynamic = "force-dynamic";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
});

export default async function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const { data } = await getGlobalSetting();
  const schema = {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: "Eveready Industries India Ltd.",
    alternateName: "Eveready India",
    url: "https://www.evereadyindia.com/",
    logo: "https://www.evereadyindia.com/wp-content/themes/eveready/images/logo.png",
    contactPoint: {
      "@type": "ContactPoint",
      telephone: "91-33-2486 4961",
      areaServed: "IN",
      availableLanguage: "en",
    },
    sameAs: [
      "https://www.facebook.com/EvereadyIndia",
      "https://x.com/evereadyindia",
      "https://www.instagram.com/eveready.india/",
      "https://www.youtube.com/channel/UCP8APxyTZEPxwY8OaqUyBRg",
    ],
  };
  return (
    <html lang="en" className={inter.variable}>
      <head>
        {/* Google Tag Manager */}
        <Script
          id="gtm-script"
          strategy="afterInteractive"
          dangerouslySetInnerHTML={{
            __html: `
      (function(w,d,s,l,i){
        w[l] = w[l] || [];
        w[l].push({'gtm.start': new Date().getTime(),event:'gtm.js'});
        var f=d.getElementsByTagName(s)[0],
        j=d.createElement(s),
        dl=l!='dataLayer'?'&l='+l:'';
        j.async=true;
        j.src='https://www.googletagmanager.com/gtm.js?id='+i+dl;
        f.parentNode.insertBefore(j,f);
      })(window,document,'script','dataLayer','GTM-KFVJLGR');
    `,
          }}
        />
        {/* End Google Tag Manager */}

        {/* JSON-LD must be a string; use dangerouslySetInnerHTML */}
        <Script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
        />
        {/* ChatBot Script */}
        <Script
          src="https://www.gstatic.com/dialogflow-console/fast/messenger/bootstrap.js?v=1"
          strategy="afterInteractive"
        />

      </head>
      <body className="flex flex-col w-full">


        {/* GTM noscript */}
        {/* Google Tag Manager (noscript)  */}
        <noscript>
          <iframe
            src="https://www.googletagmanager.com/ns.html?id=GTM-KFVJLGR"
            height="0"
            width="0"
            style={{ display: 'none', visibility: 'hidden' }}
          />
        </noscript>
        {/* End Google Tag Manager (noscript)  */}

        <NetworkStatusHandler>
          <Header
            logo={data?.logo}
            headerNavigationMenus={data?.headerNavigationMenus}
            join={data?.join}
            Search={data?.Search}
            cart={data?.cart}
          />
          <TopLoadingBar />
          <PageLoader />
          {children}

          <NewsletterForm newsletter={data.newsletter} />

          <Footer
            navmenus={data?.footerNavigationMenus}
            socialmedia={data?.socialMedia}
            quickactions={data?.QuickAction}
            copyright={data?.copyright}
            buylinks={data?.buylinks}
          />
        </NetworkStatusHandler>
      </body>
    </html>
  );
}
