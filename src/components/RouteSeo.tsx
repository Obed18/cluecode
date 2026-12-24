import { useEffect } from "react";
import { useLocation } from "react-router-dom";
import blogPosts from "../data/blogData";

const SITE_URL = "https://www.cluecode.org";

const pageSeo: Record<string, { title: string; description: string }> = {
  "/": {
    title: "ClueCode | Innovation Through Code",
    description:
      "ClueCode builds software, AI, web, mobile, and digital solutions that help businesses and innovators grow across Africa.",
  },
  "/about": {
    title: "About ClueCode | Technology and Innovation in Africa",
    description:
      "Learn how ClueCode uses technology, education, and innovation to empower businesses and the next generation of African tech leaders.",
  },
  "/services": {
    title: "Technology Services | ClueCode",
    description:
      "Explore ClueCode software development, AI, digital transformation, IoT, consulting, and product development services.",
  },
  "/portfolio": {
    title: "Portfolio | ClueCode",
    description:
      "Explore ClueCode websites, software systems, digital experiences, UI designs, and technology programs.",
  },
  "/blog": {
    title: "Blog and Insights | ClueCode",
    description:
      "Read ClueCode insights on software development, AI, IoT, digital transformation, education, and technology in Africa.",
  },
  "/contact": {
    title: "Contact ClueCode | Start a Conversation",
    description:
      "Contact ClueCode to discuss software, AI, digital solutions, partnerships, or technology projects.",
  },
  "/partner": {
    title: "Partner with ClueCode",
    description:
      "Partner with ClueCode to build meaningful technology solutions, support digital education, and create impact across Africa.",
  },
  "/get-quote": {
    title: "Get a Quote | ClueCode",
    description:
      "Request a quote for software development, websites, AI solutions, mobile apps, UI/UX, consulting, and digital transformation.",
  },
  "/volunteer": {
    title: "Volunteer with ClueCode",
    description:
      "Join ClueCode's outreach team and help expand technology education and digital opportunities in communities across Africa.",
  },
};

const setMeta = (selector: string, attribute: string, value: string) => {
  const element = document.head.querySelector<HTMLMetaElement>(selector);
  if (element) element.setAttribute(attribute, value);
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
    setMeta('meta[name="description"]', "content", seo.description);
    setMeta('meta[property="og:title"]', "content", seo.title);
    setMeta('meta[property="og:description"]', "content", seo.description);
    setMeta('meta[property="og:url"]', "content", canonicalUrl);
    setMeta('meta[name="twitter:title"]', "content", seo.title);
    setMeta('meta[name="twitter:description"]', "content", seo.description);

    const canonical = document.head.querySelector<HTMLLinkElement>('link[rel="canonical"]');
    if (canonical) canonical.href = canonicalUrl;
  }, [pathname]);

  return null;
};

export default RouteSeo;
