import assert from "node:assert/strict";
import { createHash } from "node:crypto";
import { readFileSync, readdirSync, writeFileSync } from "node:fs";
import { createRequire } from "node:module";
import { fileURLToPath } from "node:url";
import { runInNewContext } from "node:vm";

const require = createRequire(import.meta.url);
const { chromium } = require("playwright");
const url = name => new URL(name, import.meta.url);
const source = readFileSync(url("scenarios.js"), "utf8");
const groups = runInNewContext(source + "\nJSON.stringify(groups)");
const roles = JSON.parse(groups);
const cases = roles.flatMap(group => group.cases);
const caseById = new Map(cases.map(item => [item.id, item]));
const fixtureIds = value => value.match(/\b(?:REL-01|GATE-P1|SOUL-01|TX-01|OFFER-01|VAULT-01|BLOB-01|DOC-01|REG-01)\b/g) || [];
const sha = name => createHash("sha256").update(readFileSync(url(name))).digest("hex");

assert.equal(caseById.size, cases.length, "stable IDs must be unique");
for (const item of cases) {
  assert.match(item.id, /^G\d\d\.\d\d$/);
  assert.ok(Object.values(item).slice(0, -1).every(value => value.trim()), item.id);
  const destination = caseById.get(item.next);
  assert.ok(destination, item.id + " has a live handoff");
  assert.ok(fixtureIds(item.object).some(id => fixtureIds(destination.object).includes(id)),
    item.id + " → " + item.next + " must carry the same fixture ID");
}

const shots = new Map([
  ["G01.03", 3], ["G02.02", 2], ["G03.02", 3], ["G04.04", 2], ["G04.06", 3], ["G05.03", 3],
  ["G07.03", 3], ["G11.03", 3], ["G12.02", 3], ["G13.04", 3],
  ["G01.04", 3], ["G04.03", 3], ["G07.01", 3], ["G12.04", 3], ["G13.02", 4],
]);
const executablePath = process.env.CHROME_PATH ||
  "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome";
const browser = await chromium.launch({ executablePath, headless: true });
const observations = [];

try {
  for (const width of [1440, 390, 320]) {
    const page = await browser.newPage({ viewport: { width, height: 900 } });
    page.setDefaultTimeout(12000);
    const errors = [];
    const externalRequests = [];
    page.on("pageerror", error => errors.push(error.message));
    await page.route(/^https?:/, route => {
      externalRequests.push(route.request().url());
      return route.abort();
    });
    const checked = [];
    const matrix = width === 320 ? cases.filter(item => shots.has(item.id)) : cases;
    const assertScreen = async (id, stage) => {
      const screen = page.locator(`[data-case="${id}"][data-stage="${stage}"]`);
      await screen.waitFor();
      assert.equal(await screen.locator(":scope > dl > div").count(), 4, id);
      assert.equal(await page.locator('[aria-current="step"]').count(), 1);
      assert.ok(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth + 1), id + " layout");
      assert.ok(await page.getByText("按钮只切换原型画面。", { exact: false }).isVisible());
    };
    await page.goto(url("index.html").href);
    for (const item of matrix) {
      await page.evaluate(id => { location.hash = id + "/1"; }, item.id);
      for (let stage = 1; stage <= 4; stage++) {
        await assertScreen(item.id, stage);
        if (width !== 320 && shots.get(item.id) === stage) {
          await page.screenshot({ path: fileURLToPath(url(`screens/${item.id}-s${stage}-${width}.jpg`)),
            type: "jpeg", quality: 78, fullPage: true });
        }
        if (stage === 2 && shots.has(item.id)) {
          await page.getByRole("link", { name: "取消审查，返回原入口" }).click();
          await assertScreen(item.id, 1);
          await page.locator("[data-primary]").click();
          await assertScreen(item.id, 2);
        }
        if (stage === 3) {
          await page.reload();
          await assertScreen(item.id, stage);
        }
        await page.locator("[data-primary]").click();
      }
      await assertScreen(item.next, 1);
      checked.push(item.id);
    }
    await page.selectOption("#release-role", "G13");
    await assertScreen("G13.01", 1);
    if (width < 720) {
      await page.selectOption("#release-case", "G13.04");
    } else {
      await page.locator('#release-cases a[href="#G13.04/1"]').click();
    }
    await assertScreen("G13.04", 1);
    assert.deepEqual(errors, []);
    assert.deepEqual(externalRequests, []);
    observations.push({ width, cases: checked, screensPerCase: 4, refreshStage: 3,
      sameObjectHandoff: true, roleAndCaseSelection: true, cancellationCases: shots.size, externalRequests: 0, pageErrors: 0 });
    await page.close();
    console.log(`Verified ${checked.length} cases at ${width}px`);
  }
} finally {
  await browser.close();
}

const files = ["index.html", "prototype.js", "prototype.css", "scenarios.js", "../../../../dist/theme.css"];
const screenshots = readdirSync(url("screens/")).filter(name => name.endsWith(".jpg")).sort();
assert.equal(screenshots.length, shots.size * 2);
const checkedAt = new Date().toISOString();
writeFileSync(url("audit-round-1.json"), JSON.stringify({
  checkedAt, classification: "local-design-prototype", browser: "Google Chrome headless",
  scope: "Prototype navigation, scenario rendering, refresh, handoff and responsive layout only",
  cases: cases.length, observations, files: Object.fromEntries(files.map(file => [file, sha(file)])),
  screenshots: Object.fromEntries(screenshots.map(file => [file, sha("screens/" + file)])),
  productionBusinessAcceptance: "not-run", independentRound2: "pending-integrated-freeze",
}, null, 2) + "\n");
console.log(`Round 1 prototype: ${cases.length} cases × 4 screens at 1440/390, ${shots.size} at 320, ${screenshots.length} screenshots`);
