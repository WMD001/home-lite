export function parseSiteUrl(url) {
  if (!url) return ["", ""];
  return url.replace(/^https?:\/\//, "").split(".");
}

export function getFullSiteUrl(url) {
  if (!url) return "/";
  return url.startsWith("http") ? url : `https://${url}`;
}
