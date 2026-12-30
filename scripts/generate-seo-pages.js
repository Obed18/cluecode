const fs = require("fs");
const path = require("path");

const siteUrl = "https://www.cluecode.org";
const socialImage = `${siteUrl}/og-image.png`;
const buildDirectory = path.join(__dirname, "..", "build");

const routes = [
  {
    path: "/",
    title: "ClueCode | Innovation Through Code",
    description:
      "ClueCode builds software, AI, web, mobile, and digital solutions that help businesses and innovators grow across Africa.",
    heading: "Discover the Clue. Innovation Through Code.",
  },
  {
    path: "/about",
    title: "About ClueCode | Technology and Innovation in Africa",
    description:
      "Learn how ClueCode uses technology, education, and innovation to empower businesses and the next generation of African tech leaders.",
    heading: "About ClueCode. Our Mission and Vision.",
  },
  {
    path: "/services",
    title: "Technology Services | ClueCode",
    description:
      "Explore ClueCode software development, AI, digital transformation, IoT, consulting, and product development services.",
    heading: "Services. What We Offer.",
  },
  {
    path: "/portfolio",
    title: "Portfolio | ClueCode",
    description:
      "Explore ClueCode websites, software systems, digital experiences, UI designs, and technology programs.",
    heading: "ClueCode Portfolio. Showcasing Our Impact.",
  },
  {
    path: "/blog",
    title: "Blog and Insights | ClueCode",
    description:
      "Read ClueCode insights on software development, AI, IoT, digital transformation, education, and technology in Africa.",
    heading: "News and Insights. Stay Updated with ClueCode.",
  },
  {
    path: "/contact",
    title: "Contact ClueCode | Start a Conversation",
    description:
      "Contact ClueCode to discuss software, AI, digital solutions, partnerships, or technology projects.",
    heading: "Contact ClueCode. Get in Touch with Our Team.",
  },
  {
    path: "/partner",
    title: "Partner with ClueCode",
    description:
      "Partner with ClueCode to build meaningful technology solutions, support digital education, and create impact across Africa.",
    heading: "Partner with ClueCode. Join Us in Shaping Africa's Tech Future.",
  },
  {
    path: "/get-quote",
    title: "Get a Quote | ClueCode",
    description:
      "Request a quote for software development, websites, AI solutions, mobile apps, UI/UX, consulting, and digital transformation.",
    heading: "Contact ClueCode. Get in Touch with Our Team.",
  },
  {
    path: "/volunteer",
    title: "Volunteer with ClueCode",
    description:
      "Join ClueCode's outreach team and help expand technology education and digital opportunities in communities across Africa.",
    heading: "Join the ClueCode Outreach Team",
  },
];

const articles = [
  ["iot-room-temperature-web-server", "IoT Room Temperature Web Server Developed by ClueCode"],
  ["ai-is-transforming-agriculture-in-africa", "How AI Is Transforming Agriculture in Africa"],
  ["web-development-webinar-2026", "Web Development Webinar 2026: Empowering 500 Ghanaian Students"],
  ["smart-farming-drones", "Smart Farming Drones: Our Journey in Innovation"],
  ["building-next-generation-african-tech-leaders", "Building the Next Generation of African Tech Leaders"],
  ["hydroponics-revolution", "Hydroponics Revolution: Growing More with Less"],
  ["ai-for-business", "AI for Business: Automation Success Stories"],
  ["youth-robotics-competition", "Youth Robotics Competition Highlights"],
  ["soil-monitoring-tech", "Soil Monitoring Tech: Data-Driven Farming"],
  ["smart-technology-africa-digital-transformation", "Building the Future: How Smart Technology is Transforming Africa's Digital Landscape"],
].map(([id, title]) => ({
  path: `/blog/${id}`,
  title: `${title} | ClueCode`,
  description: `${title} — ClueCode insights on technology, innovation, and digital transformation.`,
  heading: title,
}));

routes.push(...articles);

const escapeHtml = (value) =>
  value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#039;");

const replaceMeta = (html, attribute, key, content) =>
  html.replace(
    new RegExp(`<meta\\s+${attribute}="${key}"[^>]*>`, "i"),
    `<meta ${attribute}="${key}" content="${escapeHtml(content)}" />`
  );

const replaceLink = (html, rel, href) =>
  html.replace(
    new RegExp(`<link\\s+rel="${rel}"[^>]*>`, "i"),
    `<link rel="${rel}" href="${href}" />`
  );

if (!fs.existsSync(buildDirectory)) {
  throw new Error("The build directory does not exist. Run react-scripts build first.");
}

const template = fs.readFileSync(path.join(buildDirectory, "index.html"), "utf8");

routes.forEach((route) => {
  const canonical = `${siteUrl}${route.path === "/" ? "/" : route.path}`;
  let html = template;
  html = html.replace(/<title>.*?<\/title>/i, `<title>${escapeHtml(route.title)}</title>`);
  html = replaceMeta(html, "name", "description", route.description);
  html = replaceLink(html, "canonical", canonical);
  html = replaceMeta(html, "property", "og:url", canonical);
  html = replaceMeta(html, "property", "og:title", route.title);
  html = replaceMeta(html, "property", "og:description", route.description);
  html = replaceMeta(html, "property", "og:image", socialImage);
  html = replaceMeta(html, "name", "twitter:title", route.title);
  html = replaceMeta(html, "name", "twitter:description", route.description);
  html = replaceMeta(html, "name", "twitter:image", socialImage);
  html = html.replace(
    /<div id="root">[\s\S]*?<\/div>/i,
    `<div id="root"><main><h1>${escapeHtml(route.heading)}</h1></main></div>`
  );

  const outputDirectory = path.join(buildDirectory, route.path.slice(1));
  fs.mkdirSync(outputDirectory, { recursive: true });
  fs.writeFileSync(path.join(outputDirectory, "index.html"), html);
});

console.log(`Generated SEO shells for ${routes.length} routes.`);
