import fs from "node:fs";
import path from "node:path";

// CONFIGURATION (GermanyStreamTV — https://iptvperfect.com)
const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL || "https://iptvperfect.com").replace(/\/$/, "");
const HOST = new URL(SITE_URL).hostname;
const INDEXNOW_KEY = process.env.INDEXNOW_KEY || "iptvperfect-indexnow-2026-key";
const KEY_LOCATION = `${SITE_URL}/${INDEXNOW_KEY}.txt`;

const args = process.argv.slice(2);
const isDryRun = args.includes("--dry-run");
const useLocalSitemap = args.includes("--local");
const SITEMAP_URL = useLocalSitemap
  ? "http://localhost:3028/sitemap.xml"
  : `${SITE_URL}/sitemap.xml`;

const ENGINES = [
  "https://api.indexnow.org/IndexNow",
  "https://www.bing.com/IndexNow",
  "https://yandex.com/indexnow",
];

function verifyLocalKeyFile() {
  const keyFilePath = path.join(process.cwd(), "public", `${INDEXNOW_KEY}.txt`);
  if (!fs.existsSync(keyFilePath)) {
    throw new Error(`Missing IndexNow key file: ${keyFilePath}`);
  }
  const content = fs.readFileSync(keyFilePath, "utf8").trim();
  if (content !== INDEXNOW_KEY) {
    throw new Error(`Key file content mismatch in ${keyFilePath}`);
  }
}

async function getSitemapUrls() {
  console.log(`Fetching sitemap from: ${SITEMAP_URL}`);
  const response = await fetch(SITEMAP_URL, {
    headers: {
      "User-Agent": "GermanyStreamTV-IndexNow/1.0",
      Accept: "application/xml, text/xml, */*",
    },
    signal: AbortSignal.timeout(10000),
  });

  if (!response.ok) {
    throw new Error(`HTTP error while fetching sitemap: ${response.status}`);
  }

  const xml = await response.text();
  const urls = [...xml.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1].trim());
  if (urls.length === 0) {
    throw new Error("No <loc> URLs found in sitemap.xml");
  }
  return urls;
}

async function submitToIndexNow(urls) {
  const batchSize = 1000;
  console.log(
    `\n${isDryRun ? "[DRY-RUN]" : "Starting"} IndexNow submission for ${urls.length} URL(s)...`
  );

  for (let i = 0; i < urls.length; i += batchSize) {
    const batch = urls.slice(i, i + batchSize);
    const payload = {
      host: HOST,
      key: INDEXNOW_KEY,
      keyLocation: KEY_LOCATION,
      urlList: batch,
    };

    if (isDryRun) {
      console.log("Dry-run payload preview:");
      console.log(JSON.stringify(payload, null, 2));
      console.log(`Target engines: ${ENGINES.join(", ")}`);
      return;
    }

    for (const engine of ENGINES) {
      try {
        const response = await fetch(engine, {
          method: "POST",
          headers: {
            "Content-Type": "application/json; charset=utf-8",
          },
          body: JSON.stringify(payload),
          signal: AbortSignal.timeout(10000),
        });

        if (response.ok) {
          console.log(`SUCCESS (${response.status}): Submitted batch to ${engine}`);
        } else {
          const text = await response.text().catch(() => "");
          console.log(`WARNING (${response.status}): ${engine} ${text.slice(0, 140)}`);
        }
      } catch (error) {
        console.error(`ERROR submitting to ${engine}:`, error instanceof Error ? error.message : error);
      }
    }
  }
}

(async () => {
  try {
    verifyLocalKeyFile();
    const specificUrls = args.filter((arg) => arg.startsWith("http://") || arg.startsWith("https://"));
    const urls = specificUrls.length > 0 ? specificUrls : await getSitemapUrls();

    console.log(`Found ${urls.length} URL(s) ready for IndexNow (host=${HOST}).`);
    await submitToIndexNow(urls);
    console.log("\nDone.");
  } catch (error) {
    console.error("Fatal Error:", error instanceof Error ? error.message : error);
    process.exit(1);
  }
})();
