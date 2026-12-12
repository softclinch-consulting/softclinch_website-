import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  trailingSlash: true,
  images: {
    unoptimized: true,
  },
  async redirects() {
    return [
      {
        source: "/about-us",
        destination: "/about/",
        permanent: true,
      },
      {
        source: "/contact-us",
        destination: "/contact/",
        permanent: true,
      },
      {
        source: "/custom-software-development",
        destination: "/custom-application-development/",
        permanent: true,
      },
      {
        source: "/whatsapp-business-api",
        destination: "/inaiwazhi-whatsapp-automation/",
        permanent: true,
      },
      {
        source: "/whatsapp-automation",
        destination: "/inaiwazhi-whatsapp-automation/",
        permanent: true,
      },
      {
        source: "/website-development-chennai",
        destination: "/website-development/",
        permanent: true,
      },
      {
        source: "/business-communication",
        destination: "/inaiwazhi-whatsapp-automation/",
        permanent: true,
      },
      {
        source: "/privacy",
        destination: "/privacy-policy/",
        permanent: true,
      },
      {
        source: "/terms",
        destination: "/terms-of-use/",
        permanent: true,
      },
      {
        source: "/terms-and-conditions",
        destination: "/terms-of-use/",
        permanent: true,
      },
      // Old site URLs that Google still requests and that returned 404
      // (Search Console "Not found (404)" report, Dec 2026).
      {
        source: "/home",
        destination: "/",
        permanent: true,
      },
      {
        source: "/faqs",
        destination: "/",
        permanent: true,
      },
      {
        source: "/portfolio",
        destination: "/case-studies/",
        permanent: true,
      },
      {
        source: "/seo-services",
        destination: "/digital-marketing/",
        permanent: true,
      },
      {
        source: "/google-ads-management",
        destination: "/digital-marketing/",
        permanent: true,
      },
      {
        source: "/social-media-marketing",
        destination: "/digital-marketing/",
        permanent: true,
      },
      {
        source: "/digital-marketing-landing-page",
        destination: "/digital-marketing/",
        permanent: true,
      },
      {
        source: "/wordpress-development",
        destination: "/website-development/",
        permanent: true,
      },
      {
        source: "/ui-ux-design",
        destination: "/website-development/",
        permanent: true,
      },
      {
        source: "/ecommerce-development",
        destination: "/custom-commerce-development/",
        permanent: true,
      },
      {
        source: "/shopify-development",
        destination: "/custom-commerce-development/",
        permanent: true,
      },
    ];
  },
};

export default nextConfig;
