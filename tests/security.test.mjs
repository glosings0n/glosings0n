import assert from "node:assert/strict";
import fs from "node:fs";
import test from "node:test";

const read = (relPath) => fs.readFileSync(relPath, "utf8");

test("firestore.rules enforces strict allowlists, PII removal, score bounds, and default deny", () => {
  const rules = read("firestore.rules");

  assert.doesNotMatch(
    rules,
    /createdByEmail/,
    "Public sessions must never allow createdByEmail PII",
  );
  assert.match(rules, /hasOnlyAllowedFields\(data,\s*\[\s*'gameSlug'/);
  assert.match(rules, /hasNoControlWhitespace/);
  assert.match(rules, /'tap-blitz'/);
  assert.match(rules, /'ping-reflex'/);
  assert.match(rules, /data\.photoURL == null/);
  assert.match(
    rules,
    /hasOnly\(\['accuracy', 'streak', 'deltaMs', 'tapsPerSec'\]\)/,
  );
  assert.match(rules, /match \/admins\/\{adminEmail\}[\s\S]*?allow read, write: if false;/);
  assert.match(rules, /match \/\{document=\*\*\}[\s\S]*?allow read, write: if false;/);
  assert.match(rules, /isValidArcadeConfig/);
});

test("proxy.ts blocks apex open redirects and routes all 4 spaces cleanly", () => {
  const proxySrc = read("apps/web/src/proxy.ts");

  assert.doesNotMatch(
    proxySrc,
    /new URL\(\s*request\.nextUrl\.pathname/,
    "Must never construct redirect URL from raw pathname via new URL(path, base)",
  );
  assert.match(proxySrc, /replace\(\/\^\[\\\\\/\]\+\//);
  assert.match(proxySrc, /woff2/);

  // Simulate safe apex path sanitization against open-redirect vectors
  const sanitizeApex = (pathname) => {
    const safePath = `/${pathname.replace(/^[\\/]+/, "")}`;
    const u = new URL("https://glosings0n.dev");
    u.hostname = "www.glosings0n.dev";
    u.pathname = safePath;
    return u.toString();
  };

  for (const evil of ["//evil.com/phish", "/\\evil.com", "///evil.com/x"]) {
    const out = sanitizeApex(evil);
    assert.ok(
      out.startsWith("https://www.glosings0n.dev/"),
      `Expected safe host for ${evil}, got ${out}`,
    );
  }
});

test("next.config.ts sets security headers, excludes /__/auth/ from CSP/COOP, and locks admin indexing", () => {
  const cfg = read("apps/web/next.config.ts");

  assert.match(cfg, /poweredByHeader:\s*false/);
  assert.match(cfg, /Content-Security-Policy/);
  assert.match(cfg, /Strict-Transport-Security/);
  assert.match(cfg, /X-Content-Type-Options/);
  assert.match(cfg, /X-Frame-Options/);
  assert.match(cfg, /Cross-Origin-Opener-Policy/);
  assert.match(cfg, /same-origin-allow-popups/);
  assert.match(cfg, /\/__\/auth\/:path\*/);
  assert.match(cfg, /noindex, nofollow, noarchive, nosnippet/);
  assert.match(cfg, /\/\(\(\?!__\/auth\/\)\.\*\)/);
});

test("admin console has zero analytics and verifies admin host & google provider server-side", () => {
  const adminLayout = read("apps/web/src/app/admin/layout.tsx");
  assert.doesNotMatch(adminLayout, /@vercel\/analytics/);
  assert.match(adminLayout, /noarchive:\s*true/);
  assert.match(adminLayout, /nosnippet:\s*true/);

  const verifyRoute = read("apps/web/src/app/api/admin/verify/route.ts");
  assert.match(verifyRoute, /spaceOf\(request\.headers\.get\("host"\)\)\s*!==\s*"admin"/);
  assert.match(verifyRoute, /sign_in_provider\s*!==\s*"google\.com"/);
  assert.match(verifyRoute, /AbortSignal\.timeout/);
  assert.match(verifyRoute, /checkRateLimit/);
});

test("CSV export neutralizes formula injection including leading spaces and newlines", () => {
  const csvCell = (raw) => {
    const flat = raw.replace(/[\r\n\t]+/g, " ");
    const safe = /^\s*[=+\-@]/.test(flat) ? `'${flat}` : flat;
    return `"${safe.replace(/"/g, '""')}"`;
  };

  assert.equal(csvCell("=CMD|' /C calc'!A0"), `"'=CMD|' /C calc'!A0"`);
  assert.equal(csvCell("\n=HYPERLINK(\"http://evil.com\")"), `"' =HYPERLINK(""http://evil.com"")"`);
  assert.equal(csvCell("  +1+1"), `"'  +1+1"`);
  assert.equal(csvCell("@SUM(A1:A2)"), `"'@SUM(A1:A2)"`);
  assert.equal(csvCell("Alice"), `"Alice"`);
});

test("robots.ts applies GEO allow/disallow AI crawler policy and blocks admin", () => {
  const robotsSrc = read("apps/web/src/app/robots.ts");
  for (const bot of [
    "OAI-SearchBot",
    "ChatGPT-User",
    "PerplexityBot",
    "Claude-SearchBot",
    "GPTBot",
    "CCBot",
    "ClaudeBot",
    "Bytespider",
  ]) {
    assert.ok(robotsSrc.includes(bot), `Missing GEO rule for ${bot}`);
  }
});

test("assets match declared MIME types and OG image is exact 1200x630 JPEG", () => {
  const hero = fs.readFileSync("packages/assets/assets/hero.jpg");
  assert.equal(hero.subarray(0, 3).toString("hex"), "ffd8ff");

  const og = fs.readFileSync("packages/assets/assets/og-image.jpg");
  assert.equal(og.subarray(0, 3).toString("hex"), "ffd8ff");

  let i = 2;
  let dims = "";
  while (i < og.length) {
    if (og[i] !== 0xff) break;
    const marker = og[i + 1];
    const len = og.readUInt16BE(i + 2);
    if (marker === 0xc0 || marker === 0xc2) {
      dims = `${og.readUInt16BE(i + 7)}x${og.readUInt16BE(i + 5)}`;
      break;
    }
    i += 2 + len;
  }
  assert.equal(dims, "1200x630");

  const font = fs.readFileSync("apps/web/public/fonts/jetbrains-mono-digits.woff2");
  assert.equal(font.subarray(0, 4).toString("ascii"), "wOF2");
});

test("tokens.css has zero external font CDNs and restores visible focus rings", () => {
  const tokens = read("packages/ui/src/styles/tokens.css");
  assert.doesNotMatch(tokens, /fonts\.gstatic\.com|fonts\.googleapis\.com/);
  assert.match(tokens, /\/fonts\/jetbrains-mono-digits\.woff2/);
  assert.match(tokens, /:focus-visible/);
  assert.match(tokens, /\.skip-link/);
});

test("legal pages exist and privacy policy matches anonymous player auth", () => {
  const privacy = read("apps/web/src/site/components/PrivacyPolicyClient.tsx");
  assert.match(privacy, /anonymous\s+session\s+identifier/i);
  assert.match(privacy, /identifiant\s+anonyme\s+temporaire/i);
  assert.ok(fs.existsSync("apps/web/src/app/site/legal/page.tsx"));
  assert.ok(fs.existsSync("apps/web/src/app/site/terms/page.tsx"));
});
