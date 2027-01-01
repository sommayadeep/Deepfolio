import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";

test("index.html contains valid Person, ProfilePage, and WebSite JSON-LD", () => {
  const html = fs.readFileSync("index.html", "utf8");
  const match = html.match(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/);
  assert.ok(match, "Expected JSON-LD script in index.html");
  const data = JSON.parse(match[1]);
  const types = data["@graph"].map((item) => item["@type"]);
  assert.deepEqual(types, ["Person", "ProfilePage", "WebSite"]);
  assert.equal(data["@graph"][0].name, "Sommayadeep Saha");
});

test("SEO and AI discovery files exist and reference canonical URL", () => {
  for (const file of ["public/sitemap.xml", "public/robots.txt", "public/llms.txt"]) {
    assert.ok(fs.existsSync(file), `Missing ${file}`);
    const content = fs.readFileSync(file, "utf8");
    assert.ok(content.includes("https://sommayadeep.vercel.app/"), `${file} missing canonical URL`);
  }
});

test("projectImageMap.ts does not contain outdated deepsfolio URL", () => {
  const content = fs.readFileSync("src/data/projectImageMap.ts", "utf8");
  assert.equal(content.includes("deepsfolio.vercel.app"), false);
});

test("vercel.json is valid JSON with headers", () => {
  const config = JSON.parse(fs.readFileSync("vercel.json", "utf8"));
  assert.ok(Array.isArray(config.headers), "Expected headers array in vercel.json");
});

test("public/sitemap.xml contains lastmod and canonical loc", () => {
  const xml = fs.readFileSync("public/sitemap.xml", "utf8");
  assert.ok(xml.includes("<loc>https://sommayadeep.vercel.app/</loc>"));
  assert.ok(xml.includes("<lastmod>"));
});

test("public/llms.txt contains official identity and GitHub URL", () => {
  const llms = fs.readFileSync("public/llms.txt", "utf8");
  assert.ok(llms.includes("Sommayadeep Saha"));
  assert.ok(llms.includes("https://github.com/sommayadeep"));
});
