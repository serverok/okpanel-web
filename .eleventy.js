const path = require("path");
const { execFileSync } = require("child_process");

const TAILWIND_IN = "src/tailwind.css";
const TAILWIND_OUT = "_site/tailwind.css";

module.exports = function (eleventyConfig) {
  eleventyConfig.addPassthroughCopy("src/style.css");
  eleventyConfig.addPassthroughCopy("src/images");
  eleventyConfig.addPassthroughCopy("src/robots.txt");
  eleventyConfig.addPassthroughCopy("src/sitemap.xml");
  eleventyConfig.addPassthroughCopy("src/favicon.ico");
  eleventyConfig.addPassthroughCopy("src/favicon_32x32.png");

  // src/tailwind.css is the Tailwind entry point, not a page to copy as-is.
  eleventyConfig.ignores.add(TAILWIND_IN);
  eleventyConfig.addWatchTarget("./tailwind.config.js");
  eleventyConfig.addWatchTarget(`./${TAILWIND_IN}`);

  // Build the site's Tailwind CSS before every build and every --serve rebuild,
  // so `npm run build` and `npx eleventy --serve` both produce /tailwind.css.
  eleventyConfig.on("eleventy.before", () => {
    execFileSync(
      path.join(__dirname, "node_modules", ".bin", "tailwindcss"),
      ["-i", TAILWIND_IN, "-o", TAILWIND_OUT, "--minify"],
      { cwd: __dirname, stdio: "inherit" }
    );
  });

  return {
    dir: {
      input: "src",
      output: "_site",
    },
  };
};
