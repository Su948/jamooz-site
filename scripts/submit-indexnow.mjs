import { mkdir, readFile, open, unlink, appendFile } from "node:fs/promises";

const SITE_URL = "https://www.jmz.global";
const INDEXNOW_ENDPOINT = "https://api.indexnow.org/indexnow";
const INDEXNOW_KEY = "bbb7d38bc0a02f17d1b7cc8240607414";
const KEY_LOCATION = `${SITE_URL}/${INDEXNOW_KEY}.txt`;

import { join } from "node:path";
import { homedir } from "node:os";

// Only list production URLs already checked against the shared inspection
// ledger. A dry run never contacts IndexNow. No implicit whole-site mode.
const args = process.argv.slice(2);
const send = args[0] === "--send";
if (send) args.shift();
const urlList = [...new Set(args)];
if (!urlList.length) throw new Error("Supply verified, changed canonical URLs only. Default: dry run.");
const release = process.env.INDEXNOW_CHANGE_ID || "";
if (send && !/^[a-f0-9]{40}$/.test(release)) {
  throw new Error("Set INDEXNOW_CHANGE_ID to the full deployed commit after checking the shared URL ledger.");
}
for (const page of urlList) {
  const url = new URL(page);
  if (url.origin !== SITE_URL || url.search || url.hash || url.username || url.password ||
      /^\/(?:preview|api|analytics-test)(?:\/|$)/.test(url.pathname)) {
    throw new Error("Only clean public JAMOOZ URLs are allowed.");
  }
}
const keyFile = new URL(`../public/${INDEXNOW_KEY}.txt`, import.meta.url);
const hostedKey = (await readFile(keyFile, "utf8")).trim();

if (hostedKey !== INDEXNOW_KEY) {
  throw new Error("The IndexNow key file does not match the configured key.");
}

const sitemapResponse = await fetch(`${SITE_URL}/sitemap.xml`, {
  headers: { "user-agent": "JAMOOZ-IndexNow/1.0" },
});

if (!sitemapResponse.ok) {
  throw new Error(
    `Unable to fetch the production sitemap (${sitemapResponse.status}).`,
  );
}

const sitemapXml = await sitemapResponse.text();
const listed = [...sitemapXml.matchAll(/<loc>([^<]+)<\/loc>/g)].map(
  ([, location]) => location.trim(),
);

for (const page of urlList) {
  if (!listed.includes(page)) throw new Error("Not in current sitemap: " + page);
  const check = await fetch(page, { redirect: "manual" });
  const html = await check.text();
  const canon = html.match(/<link\b[^>]*rel="canonical"[^>]*href="([^"]+)"/i)?.[1];
  if (check.status !== 200 || canon?.replace(/\/$/, "") !== page.replace(/\/$/, "") ||
      /noindex/i.test(check.headers.get("x-robots-tag") || "") ||
      /<meta\b[^>]*name="(?:robots|bingbot)"[^>]*content="[^"]*noindex/i.test(html)) {
    throw new Error("Verify the live canonical and indexing directives: " + page);
  }
}
if (!send) {
  console.log(JSON.stringify({status:"dry-run", urls:urlList}));
  process.exit(0);
}
// Reserve each URL before network I/O. An unknown outcome must not be retried.
const dir = join(homedir(), ".jamooz-indexnow", release);
await mkdir(dir, { recursive:true });
const receipts = urlList.map(page => join(dir, encodeURIComponent(page) + ".jsonl"));
const reserved = [];
try {
  for (const [i, file] of receipts.entries()) {
    const handle = await open(file, "wx");
    reserved.push(file);
    try {
      await handle.writeFile(JSON.stringify({
        utc: new Date().toISOString(), page: urlList[i], release, status: "reserved",
      }) + "\n");
    } finally {
      await handle.close();
    }
  }
} catch (error) {
  // Only undo files created by this process before any POST was attempted.
  await Promise.all(reserved.map(file => unlink(file)));
  throw error;
}
const response = await fetch(INDEXNOW_ENDPOINT, {
  method: "POST",
  headers: { "content-type": "application/json; charset=utf-8" },
  body: JSON.stringify({
    host: new URL(SITE_URL).hostname,
    key: INDEXNOW_KEY,
    keyLocation: KEY_LOCATION,
    urlList,
  }),
});

for (const file of receipts) {
  await appendFile(file, JSON.stringify({utc:new Date().toISOString(), responseCode:response.status})+"\n");
}
if (![200, 202].includes(response.status)) {
  const responseBody = await response.text();
  throw new Error(
    `IndexNow rejected the submission (${response.status}): ${responseBody}`,
  );
}

console.log(
  JSON.stringify(
    {
      status: response.status === 200 ? "submitted" : "accepted-pending-key-check",
      responseCode: response.status,
      keyLocation: KEY_LOCATION,
      submittedUrls: urlList,
    },
    null,
    2,
  ),
);
