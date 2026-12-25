import type { IncomingMessage, ServerResponse } from "node:http";

export const legacyAssetPaths = new Map([
  ["/favicon.svg", "/icons/favicon.svg"],
  ["/favicon.ico", "/icons/favicon.ico"],
  ["/favicon-16x16.png", "/icons/favicon-16x16.png"],
  ["/favicon-32x32.png", "/icons/favicon-32x32.png"],
  ["/favicon-48x48.png", "/icons/favicon-48x48.png"],
  ["/apple-touch-icon.png", "/icons/apple-touch-icon.png"],
  ["/og.png", "/seo/og.png"],
]);

/** Preserve existing public URLs without leaving duplicate images at the static root. */
export function redirectPublicAsset(
  req: IncomingMessage,
  res: ServerResponse,
  next: () => void,
) {
  const url = new URL(req.url ?? "/", "http://localhost");
  const destination = legacyAssetPaths.get(url.pathname);
  if (destination && (req.method === "GET" || req.method === "HEAD")) {
    res.writeHead(301, { Location: destination + url.search });
    res.end();
  } else next();
}
