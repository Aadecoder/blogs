import { useEffect } from "react";
import { SITE } from "./site.js";

export function useSeo({ title, description = SITE.description, image, path = "", type = "website" }) {
  useEffect(() => {
    const fullTitle = title && title !== SITE.title ? `${title} | ${SITE.title}` : SITE.title;
    const url = absoluteUrl(path);
    const imageUrl = image ? absoluteUrl(image) : `${SITE.url}/images/terminal-grid.svg`;

    document.title = fullTitle;
    upsertMeta("name", "description", description);
    upsertMeta("property", "og:title", fullTitle);
    upsertMeta("property", "og:description", description);
    upsertMeta("property", "og:type", type);
    upsertMeta("property", "og:url", url);
    upsertMeta("property", "og:image", imageUrl);
    upsertMeta("name", "twitter:card", "summary_large_image");
    upsertMeta("name", "twitter:title", fullTitle);
    upsertMeta("name", "twitter:description", description);
    upsertMeta("name", "twitter:image", imageUrl);
    upsertCanonical(url);
  }, [title, description, image, path, type]);
}

function upsertMeta(attribute, key, content) {
  let element = document.head.querySelector(`meta[${attribute}="${key}"]`);

  if (!element) {
    element = document.createElement("meta");
    element.setAttribute(attribute, key);
    document.head.appendChild(element);
  }

  element.setAttribute("content", content);
}

function upsertCanonical(href) {
  let element = document.head.querySelector('link[rel="canonical"]');

  if (!element) {
    element = document.createElement("link");
    element.setAttribute("rel", "canonical");
    document.head.appendChild(element);
  }

  element.setAttribute("href", href);
}

function absoluteUrl(pathname) {
  if (/^https?:\/\//.test(pathname)) {
    return pathname;
  }

  if (pathname.startsWith(SITE.basePath)) {
    return `${SITE.origin}${pathname}`;
  }

  return `${SITE.url}${pathname.startsWith("/") ? pathname : `/${pathname}`}`;
}
