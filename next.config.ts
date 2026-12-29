import type { NextConfig } from "next";
import { siteFacts } from "./src/content/site-facts";

const shared: NextConfig = {
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

const site: NextConfig = {
  ...shared,
  cacheComponents: true,
  partialPrefetching: true,
  redirects() {
    return [
      // The gallery is on Facebook. This keeps shared /gallery links working.
      { source: "/gallery", destination: siteFacts.galleryUrl, permanent: false },
      // The section was first called News.
      { source: "/news", destination: "/highlights", permanent: false },
    ];
  },
};

// The GitHub Pages preview is plain files with no server, so it cannot use
// redirects, resized images or Cache Components.
const preview: NextConfig = {
  ...shared,
  output: "export",
  trailingSlash: true,
  basePath: process.env.NEXT_PUBLIC_BASE_PATH,
  images: { loader: "custom", loaderFile: "./src/lib/preview-image-loader.ts" },
};

export default process.env.PREVIEW === "true" ? preview : site;
