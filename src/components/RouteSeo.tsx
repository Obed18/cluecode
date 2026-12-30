import { useEffect } from "react";
import { useLocation } from "react-router-dom";
import blogPosts from "../data/blogData";

const SITE_URL = "https://www.cluecode.org";
const SOCIAL_IMAGE = `${SITE_URL}/og-image.png`;
const LOGO_IMAGE = `${SITE_URL}/ClueCode-logo.png`;

const pageSeo: Record<string, { title: string; description: string }> = {
  "/": { title: "ClueCode | Innovation Through Code", description: "ClueCode builds software, AI, web, mobile, and digital solutions that help businesses and innovators grow across Africa." },
  "/about": { title: "About ClueCode | Technology and Innovation in Africa", description: "Learn how ClueCode uses technology, education, and innovation to empower businesses and the next generation of African tech leaders." },
  "/services": { title: "Technology Services | ClueCode", description: "Explore ClueCode software development, AI, digital transformation, IoT, consulting, and product development services." },
  "/portfolio": { title: "Portfolio | ClueCode", description: "Explore ClueCode websites, software systems, digital experiences, UI designs, and technology programs." },
  "/blog": { title: "Blog and Insights | ClueCode", description: "Read ClueCode insights on software development, AI, IoT, digital transformation, education, and technology in Africa." },
  "/contact": { title: "Contact ClueCode | Start a Conversation", description: "Contact ClueCode to discuss software, AI, digital solutions, partnerships, or technology projects." },
  "/partner": { title: "Partner with ClueCode", description: "Partner with ClueCode to build meaningful technology solutions, support digital education, and create impact across Africa." },
  "/get-quote": { title: "Get a Quote | ClueCode", description: "Request a quote for software development, websites, AI solutions, mobile apps, UI/UX, consulting, and digital transformation." },
  "/volunteer": { title: "Volunteer with ClueCode", description: "Join ClueCode's outreach team and help expand technology education and digital opportunities in communities across Africa." },
};

const setMeta = (key: string, attribute: "name" | "property", value: string) => {
  let element = document.head.querySelector<HTMLMetaElement>(`meta[${attribute}="${key}"]`);
  if (!element) {
    element = document.createElement("meta");
    element.setAttribute(attribute, key);
    document.head.appendChild(element);
  }
  element.setAttribute("content", value);
};

const setCanonical = (url: string) => {
  let canonical = document.head.querySelector<HTMLLinkElement>('link[rel="canonical"]');
  if (!canonical) {
    canonical = document.createElement("link");
    canonical.rel = "canonical";
    document.head.appendChild(canonical);
  }
  canonical.href = url;
};

const setStructuredData = (data: Record<string, unknown>) => {
  let script = document.head.querySelector<HTMLScriptElement>('script[data-seo="route-schema"]');
  if (!script) {
    script = document.createElement("script");
    script.type = "application/ld+json";
    script.dataset.seo = "route-schema";
    document.head.appendChild(script);
  }
  script.textContent = JSON.stringify(data);
};

const RouteSeo = () => {
  const { pathname } = useLocation();

  useEffect(() => {
    const blog = pathname.startsWith("/blog/")
      ? blogPosts.find((post) => `/blog/${post.id}` === pathname)
      : undefined;
    const seo = blog
      ? {
          title: `${blog.title} | ClueCode`,
          description: `${blog.title} — ClueCode insights on technology, innovation, and digital transformation.`,
        }
      : pageSeo[pathname] ?? pageSeo["/"];
    const canonicalUrl = `${SITE_URL}${pathname === "/" ? "/" : pathname}`;

    document.title = seo.title;
    setMeta("description", "name", seo.description);
    setMeta("author", "name", "ClueCode");
    setMeta("og:site_name", "property", "ClueCode");
    setMeta("og:title", "property", seo.title);
    setMeta("og:description", "property", seo.description);
    setMeta("og:url", "property", canonicalUrl);
    setMeta("og:type", "property", blog ? "article" : "website");
    setMeta("og:image", "property", SOCIAL_IMAGE);
    setMeta("og:image:alt", "property", "ClueCode — Innovation Through Code");
    setMeta("twitter:card", "name", "summary_large_image");
    setMeta("twitter:title", "name", seo.title);
    setMeta("twitter:description", "name", seo.description);
    setMeta("twitter:image", "name", SOCIAL_IMAGE);
    setMeta("twitter:image:alt", "name", "ClueCode — Innovation Through Code");
    setCanonical(canonicalUrl);

    setStructuredData(
      blog
        ? {
            "@context": "https://schema.org",
            "@type": "BlogPosting",
            headline: blog.title,
            description: seo.description,
            author: { "@type": "Organization", name: "ClueCode" },
            publisher: { "@type": "Organization", name: "ClueCode", url: SITE_URL },
            datePublished: blog.date,
            mainEntityOfPage: { "@type": "WebPage", "@id": canonicalUrl },
          }
        : {
            "@context": "https://schema.org",
            "@type": "Organization",
            name: "ClueCode",
            url: SITE_URL,
            logo: LOGO_IMAGE,
            description: seo.description,
            sameAs: [
              "https://www.facebook.com/cluecode",
              "https://www.linkedin.com/company/cluecode/",
              "https://www.instagram.com/cluecode_/",
              "https://www.youtube.com/@ClueCodeLTD",
              "https://x.com/cluecode_",
            ],
          }
    );
  }, [pathname]);

  return null;
};

export default RouteSeo;
