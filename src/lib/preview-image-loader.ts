"use client";

import { basePath } from "./base-path";

/** GitHub Pages cannot resize images, so every size uses the original file. */
export default function previewImageLoader({
  src,
  width,
}: {
  src: string;
  width: number;
}) {
  return `${basePath}${src}?w=${width}`;
}
