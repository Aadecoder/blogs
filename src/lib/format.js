export function formatDate(date) {
  return new Intl.DateTimeFormat("en", {
    year: "numeric",
    month: "short",
    day: "numeric"
  }).format(new Date(`${date}T00:00:00`));
}

export function assetUrl(pathname) {
  if (!pathname) {
    return "";
  }

  if (/^https?:\/\//.test(pathname) || pathname.startsWith("data:")) {
    return pathname;
  }

  const base = import.meta.env.BASE_URL.replace(/\/$/, "");

  if (!base) {
    return pathname.startsWith("/") ? pathname : `/${pathname}`;
  }

  if (pathname.startsWith(`${base}/`)) {
    return pathname;
  }

  return pathname.startsWith("/") ? `${base}${pathname}` : `${base}/${pathname}`;
}

export function encodeTag(tag) {
  return encodeURIComponent(tag);
}
