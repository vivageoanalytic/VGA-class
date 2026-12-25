import { writeFile } from "node:fs/promises";
import { securityHeaders } from "../api/securityHeaders.ts";
import { legacyAssetPaths } from "../api/assetPaths.ts";

await writeFile(
  "dist/_headers",
  "/*\n" +
    Object.entries(securityHeaders)
      .map(([name, value]) => `  ${name}: ${value}`)
      .join("\n") +
    "\n",
);

await writeFile(
  "dist/_redirects",
  [...legacyAssetPaths].map(([from, to]) => `${from} ${to} 301`).join("\n") +
    "\n",
);
