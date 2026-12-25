import type { IncomingMessage, ServerResponse } from "node:http";

export const legacyAssetPaths = new Map([
  ["/about", "/#about"],
  ["/about/", "/#about"],
  ["/about/index.html", "/#about"],
  ["/gallery", "/#gallery"],
  ["/gallery/", "/#gallery"],
  ["/gallery/index.html", "/#gallery"],
  ["/favicon.svg", "/icons/favicon.svg"],
  ["/favicon.ico", "/icons/favicon.ico"],
  ["/favicon-16x16.png", "/icons/favicon-16x16.png"],
  ["/favicon-32x32.png", "/icons/favicon-32x32.png"],
  ["/favicon-48x48.png", "/icons/favicon-48x48.png"],
  ["/apple-touch-icon.png", "/icons/apple-touch-icon.png"],
  ["/og.png", "/seo/og.png"],
]);

export function getRedirectDestination(url: URL) {
  const destination = legacyAssetPaths.get(url.pathname);
  if (!destination) return;
  const target = new URL(destination, url);
  return target.pathname + url.search + target.hash;
}

/** Preserve existing public URLs for moved pages and assets. */
export function redirectPublicAsset(
  req: IncomingMessage,
  res: ServerResponse,
  next: () => void,
) {
  const url = new URL(req.url ?? "/", "http://localhost");
  const destination = getRedirectDestination(url);
  if (destination && (req.method === "GET" || req.method === "HEAD")) {
    res.writeHead(301, { Location: destination });
    res.end();
  } else next();
}
