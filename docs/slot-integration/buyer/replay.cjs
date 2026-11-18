(async () => {
  const assert = require("node:assert/strict");
  const fs = require("node:fs/promises"),
    path = require("node:path");
  const { createHash } = require("node:crypto");
  const { chromium } = require(process.env.SLOT_PLAYWRIGHT || "playwright");
  const [origin, out] = process.argv.slice(2);
  assert(origin && out, "Usage: node buyer.cjs <H5 origin> <evidence dir>");
  const browser = await chromium.launch({
    executablePath: process.env.SLOT_CHROME,
    headless: true,
  });
  const hash = (b) => createHash("sha256").update(b).digest("hex");
  const manifest = {};
  for (const name of ["index.html", "app.js", "theme.css"]) {
    const response = await fetch(new URL(name, origin));
    assert(response.ok);
    manifest[name] = hash(Buffer.from(await response.arrayBuffer()));
  }
  async function artworkDigest(page, label) {
    const canvas = page.getByRole("img", { name: label }).first();
    await canvas.waitFor();
    await page.waitForFunction((label) => {
      const c = [...document.querySelectorAll("canvas")].find(
        (c) => c.getAttribute("aria-label") === label,
      );
      return (
        c?.width === 800 &&
        c.height === 800 &&
        c.getContext("2d").getImageData(400, 400, 1, 1).data[3] > 0
      );
    }, label);
    return hash(await canvas.evaluate((c) => c.toDataURL()));
  }
  let previewDigest = "";
  async function BEFORE_PURCHASE(page, shot, db, prior, id) {
    await page
      .getByRole("button", { name: "Try on my Soul", exact: true })
      .click();
    const name = prior.items.find((i) => i.id === id).name;
    previewDigest = await artworkDigest(
      page,
      "Try-on preview of " + name + " on TINY Starfarer",
    );
    assert.deepEqual(await db(), prior);
    await shot(
      "01-before-buy-try-on",
      page.getByRole("img", {
        name: "Try-on preview of " + name + " on TINY Starfarer",
      }),
    );
  }
  async function PACK(page, navigate, click, shot, db) {
    await navigate("/so/market");
    await click("Packs");
    await page.locator('a[href="#/so/pack/PACK-ARCHIVE"]').first().click();
    const before = await db();
    await click("Equipment slots");
    await page.waitForURL(/#\/ac\/slots\/MAKER-TINY\/v1\/gear$/);
    await page.locator("main canvas").first().waitFor();
    await shot("04-pack-to-gear-spec", page.getByRole("heading").first());
    assert.deepEqual(await db(), before);
  }

  try {
    for (const [round, width, height] of [
      [1, 1440, 940],
      [2, 390, 844],
    ]) {
      const dir = path.join(out, "round-" + round);
      await fs.mkdir(dir, { recursive: true });
      const ctx = await browser.newContext({
        viewport: { width, height },
        isMobile: round === 2,
        hasTouch: round === 2,
      });
      const p = await ctx.newPage();
      p.setDefaultTimeout(6500);
      const errors = [];
      p.on("pageerror", (e) => errors.push(e.message));
      const db = () =>
        p.evaluate(() => JSON.parse(localStorage.getItem("ac-so-journey-v1")));
      const button = (name, scope = p) =>
        scope
          .getByRole("button", { name, exact: typeof name === "string" })
          .first();
      const click = (name, scope) => button(name, scope).click();
      async function navigate(route) {
        const link = p.locator('a[href="#' + route + '"]:visible');
        if (!(await link.count())) {
          const myPage = p.locator(".mypage-menu summary:visible");
          if (await myPage.count()) await myPage.click();
          else await click("Open menu");
        }
        await link.first().click();
      }
      const modal = (name) => p.getByRole("dialog", { name, exact: true });
      async function wallet(name) {
        await p.locator(".wallet-button").click();
        await click(new RegExp(name), modal("Demo wallet"));
        await p.waitForFunction(
          (name) =>
            document.querySelector(".wallet-button")?.textContent === name,
          name,
        );
      }
      const visit = async (route) => {
        await p.goto(new URL("#" + route, origin).href);
        await p.locator("main").first().waitFor();
      };
      const shot = async (name, focus) => {
        await p.locator(".toast").waitFor({state:"hidden"});
        if (focus) await focus.scrollIntoViewIfNeeded();
        await p.evaluate(async () => {
          await document.fonts.ready;
          await Promise.all(
            [...document.images]
              .filter((i) => i.complete && i.naturalWidth)
              .map((i) => i.decode().catch(() => {})),
          );
        });
        assert.ok(
          await p.evaluate(
            () => document.documentElement.scrollWidth <= innerWidth + 1,
          ),
          name,
        );
        await p.screenshot({
          path: path.join(dir, name + ".jpg"),
          quality: 88,
          type: "jpeg",
          animations: "disabled",
        });
      };
      const receipts = {};
      async function complete(name, phases = 1) {
        await p.waitForURL("**/#/request/**");
        const id = p.url().split("/").at(-1);
        for (let i = 0; i < phases; i++) await click("Approve and continue");
        await p
          .getByRole("heading", { name: name + " · Success", exact: true })
          .first()
          .waitFor();
        const req = (await db()).requests.find((r) => r.id === id);
        assert.equal(req.status, "complete");
        return id;
      }
      const soulId = "SOUL-DEMO-TINY";
      async function ownedWardrobe() {
        await navigate("/so/mine");
        const card = p.locator(".portfolio-row").filter({ hasText: soulId });
        await click("Manage", card);
        await click("Open Wardrobe");
        await click("Gear slot");
      }
      const select = (name) => p.getByLabel(name, { exact: true });
      let id = "ITEM-GEAR-C",
        seller = "creator",
        sourceProduct = "";
      await visit("/so/market");
      await wallet("Market Buyer");
      await click("Components");
      await click("Equipment slots");
      await p.waitForURL("**/#/ac/slots");
      await navigate("/so/market");
      await click("Components");
      await p.locator('a[href="#/so/item/ITEM-GEAR-C"]').first().click();
      await p.getByText(/This wallet has no unlisted Soul/).waitFor();
      assert.equal(await button("Try on my Soul").count(), 0);
      assert.equal(await button("Buy Component").isEnabled(), true);
      await click("View slot specification");
      await p.waitForURL(/#\/ac\/slots\/MAKER-TINY\/v1\/gear$/);
      if (round === 2) {
        await wallet("Market Buyer");
        await visit("/ac/items/MAKER-TINY/v1");
        await select("Product type").selectOption("External Item");
        await select("Target wardrobe Part").selectOption("gear");
        await select("New Product style label").fill("Buyer replay signal");
        const png = await fetch(
          new URL("assets/wardrobe-demo/signal-amber.png", origin),
        );
        assert(png.ok);
        await select("Upload Component PNG").setInputFiles({
          name: "signal-amber.png",
          mimeType: "image/png",
          buffer: Buffer.from(await png.arrayBuffer()),
        });
        await p
          .getByText("Buyer replay signal", { exact: true })
          .first()
          .waitFor();
        await select("Product name").fill("Amber Signal · Independent Item");
        await click("Review Item Product");
        await click("Prepare storage and publication");
        receipts.publication = await complete("Publish Item Product", 2);
        await click("Open Item Product");
        await select("Recipient demo wallet").selectOption("buyer");
        await click("Review issuance");
        await click("Continue to wallet review");
        receipts.issue = await complete("Issue owned Item");
        const req = (await db()).requests.find((r) => r.id === receipts.issue);
        id = req.results.assetId;
        sourceProduct = req.results.productId;
        seller = "buyer";
        await click("Open issued Item");
        await click("List Component");
        await select("Listing price (demo USDC)").fill("5.50");
        await click("Continue to wallet review");
        receipts.list = await complete("List Component");
      }
      await wallet("OC Owner");
      await navigate("/so/market");
      await click("Components");
      await p
        .locator('a[href="#/so/item/' + id + '"]')
        .first()
        .click();
      const getItem = async () => (await db()).items.find((i) => i.id === id),
        getSoul = async () => (await db()).souls.find((s) => s.id === soulId);
      const prior = await db(),
        price = (await getItem()).price;
      assert.equal((await getItem()).owner, seller);
      await BEFORE_PURCHASE(p, shot, db, prior, id);
      await click("Buy Component");
      await click("Prepare purchase request", modal("Review purchase"));
      receipts.purchase = await complete("Buy Component");
      const receipt = (await db()).requests.find(
        (r) => r.id === receipts.purchase,
      );
      assert.equal(receipt.results.assetId, id);
      assert.equal((await getItem()).owner, "player");
      assert.equal((await getItem()).wardrobeSoulId, undefined);
      assert.equal(prior.balances.player - (await db()).balances.player, price);
      await shot(
        "02-purchase-receipt",
        p.getByRole("heading", { name: "Buy Component · Success" }),
      );
      await ownedWardrobe();
      await click(/^Wallet items/);
      const inv = p.locator('[data-item-id="' + id + '"]');
      await click("Try on", inv);
      const beforeTrial = await db();
      await click("Try on", modal("Try on"));
      await p
        .getByText(/Not saved/)
        .first()
        .waitFor();
      assert.deepEqual(await db(), beforeTrial);
      await click("Wear and save");
      await modal("Wear and save")
        .getByText(/will move from your wallet/)
        .waitFor();
      await click("Cancel", modal("Wear and save"));
      assert.deepEqual(await db(), beforeTrial);
      await click("Wear and save");
      await click("Continue to wallet review", modal("Wear and save"));
      receipts.equip = await complete("Wear and save");
      await p
        .getByRole("link", { name: "Return to original page", exact: true })
        .click();
      await p.reload();
      await click("Gear slot");
      assert.equal((await getSoul()).equippedItems.gear, id);
      assert.equal((await getItem()).wardrobeSoulId, soulId);
      assert.equal((await getItem()).owner, "player");
      const wearing = p.getByRole("region", {
        name: "Wearing in selected slot",
      });
      await wearing.waitFor();
      const afterWearDigest = await artworkDigest(p, "Current outfit");
      assert.equal(
        afterWearDigest,
        previewDigest,
        "Pre-purchase composite and final saved wardrobe must match.",
      );
      await shot("03-equipped-after-refresh", wearing);
      await PACK(p, navigate, click, shot, db);
      const frozenApp = await fetch(new URL("app.js", origin));
      assert.equal(
        hash(Buffer.from(await frozenApp.arrayBuffer())),
        manifest["app.js"],
        "App changed during buyer verification.",
      );
      assert.deepEqual(errors, []);
      await fs.writeFile(
        path.join(dir, "readback.json"),
        JSON.stringify(
          {
            origin,
            round,
            width,
            height,
            entryRoutes: [
              "/so/market/components",
              "/so/item/" + id,
              "/so/mine",
              "/so/wardrobe/" + soulId,
              "/so/pack/PACK-ARCHIVE",
              "/ac/slots/MAKER-TINY/v1/gear",
            ],
            collectWithoutSoul: true,
            chrome: browser.version(),
            fingerprints: manifest,
            receipts,
            sourceProduct,
            compositionHash: previewDigest,
            item: id,
            soul: soulId,
            seller,
            price,
            holder: (await getItem()).owner,
            worn: (await getSoul()).equippedItems.gear,
            wardrobe: (await getItem()).wardrobeSoulId,
            errors,
          },
          null,
          2,
        ) + "\n",
      );
      await ctx.close();
      console.log("Passed buyer", round, width, id, soulId);
    }
  } finally {
    await browser.close();
  }
})().catch((e) => {
  console.error(e);
  process.exitCode = 1;
});
