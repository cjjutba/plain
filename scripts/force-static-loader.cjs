/*
 * A static export wants `dynamic = "force-static"` on the pictures of shared
 * links, robots.txt and the sitemap. The normal build does not allow that line
 * next to cacheComponents, so the static build adds it here.
 */
module.exports = (source) => `${source}\nexport const dynamic = "force-static";\n`;
