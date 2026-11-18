(async function () {
  const { chromium } = require(process.env.SLOT_PLAYWRIGHT || "playwright");
  const assert = require("node:assert/strict"),
    path = require("node:path"),
    { pathToFileURL } = require("node:url");
  const dir = __dirname,
    url = pathToFileURL(path.join(dir, "index.html")).href;
  const browser = await chromium.launch({
    executablePath: process.env.SLOT_CHROME,
    headless: true,
  });
  const records = [];
  try {
    for (const [round, width] of [
      [1, 1440],
      [2, 390],
    ]) {
      const ctx = await browser.newContext({
        viewport: { width, height: 930 },
      });
      const p = await ctx.newPage();
      p.setDefaultTimeout(3800);
      const errors = [];
      p.on("pageerror", (e) => errors.push(String(e)));
      const act = async (a, id) => {
        const loc = p.locator(
          `[data-do="${a}"]${id ? `[data-id="${id}"]` : ""}`,
        );
        try {
          await loc.first().click();
        } catch (e) {
          console.log(
            "FAIL",
            a,
            id,
            p.url(),
            (await p.locator("#screen").innerText()).slice(0, 1000),
            errors,
          );
          throw e;
        }
      };
      const choose = async (k, v) =>
        p.locator(`[data-set="${k}"]`).selectOption(v);
      const visit = async (k) => {
        await p.evaluate((k) => (location.hash = k), k);
        await p.waitForFunction((k) => location.hash === "#" + k, k);
        await p.waitForTimeout(75);
      };
      const wallet = async (w) => {
        await p.locator("#wallet").selectOption(w);
      };
      const data = async () =>
        p.evaluate(() =>
          JSON.parse(localStorage.getItem("soulidity-slot-workshop-2")),
        );
      const shot = async (name) => {
        await p
          .locator(".stage img")
          .evaluateAll((imgs) => Promise.all(imgs.map((i) => i.decode())));
        assert.ok(
          await p.evaluate(
            () => document.documentElement.scrollWidth <= innerWidth,
          ),
        );
        await p.screenshot({
          path: path.join(dir, "screens", name + ".png"),
          fullPage: true,
        });
      };
      const ok = () => act("accept");
      const owner = "OC Owner",
        artist = "Item Artist",
        buyer = "Market Buyer";
      await p.goto(url);
      await shot(round === 1 ? "slot-spec-desktop" : "slot-spec-mobile");
      await act("view", "单层");
      assert.equal(await p.locator(".stage img").count(), 1);
      await act("view", "合成");
      await visit("upload");
      await choose("ocMode", round === 1 ? "flat" : "layers");
      await act("ocSample");
      if (round === 2) await shot("upload-layers-mobile");
      await act("createOC");
      let d = await data();
      const oc = d.souls.at(-1).id;
      assert.equal(d.souls.at(-1).enabled, false);
      await act("enable");
      await act("cancel");
      assert.equal((await data()).souls.at(-1).enabled, false);
      await act("enable");
      await ok();
      d = await data();
      const privateSpec = d.souls.at(-1).slots[0];
      assert.equal(d.specs.find((x) => x.id === privateSpec).pub, false);
      await wallet(artist);
      await visit("slots");
      assert.equal(
        await p.locator(`option[value="${privateSpec}"]`).count(),
        0,
      );
      await wallet(owner);
      await visit("souls");
      await act("manage", oc);
      await act("share", privateSpec);
      if (round === 1) await p.locator("#share-preview").check();
      await ok();
      assert.equal((await data()).makers.length, 1);
      await visit("souls");
      await act("manage", oc);
      await act("addSlot");
      await choose("adopt", "public");
      await act("enable");
      await ok();
      assert.equal((await data()).souls.at(-1).slots.length, 2);
      await act("publishMaker");
      await ok();
      const newMaker = (await data()).makers.at(-1).id;
      await act("mint", newMaker);
      await ok();
      assert.equal((await data()).souls.at(-1).source, newMaker);
      await wallet(artist);
      await visit("slots?spec=" + encodeURIComponent(privateSpec));
      await act("design", privateSpec);
      await p
        .locator('[data-file="art"]')
        .setInputFiles({
          name: "broken.png",
          mimeType: "image/png",
          buffer: Buffer.from("broken"),
        });
      await p
        .waitForFunction(
          () => document.querySelector("#screen > .note")?.textContent,
          null,
          { timeout: 5000 },
        )
        .catch(async (e) => {
          console.log(
            await p.evaluate(() => ({
              notice,
              uploadSerial,
              route: route(),
              body: root.innerText.slice(0, 300),
            })),
          );
          throw e;
        });
      assert.equal(await p.locator('[data-do="publish"]').isDisabled(), true);
      await p
        .locator('[data-file="art"]')
        .setInputFiles(
          path.resolve(
            dir,
            "../../../dist/assets/wardrobe-demo/signal-amber.png",
          ),
        );
      await p.waitForFunction(
        () => document.querySelector('[data-do="publish"]')?.disabled === false,
      );
      await p.locator('[data-text="productName"]').fill("Amber Signal");
      if (round === 2) await shot("author-preview-mobile");
      await act("publish");
      await ok();
      d = await data();
      const prod = d.products.at(-1).id;
      if (round === 2) await shot("author-mobile");
      await choose("recipient", owner);
      await act("issue", prod);
      await ok();
      const direct = (await data()).items.at(-1).id;
      assert.equal((await data()).items.at(-1).owner, owner);
      await choose("recipient", artist);
      await act("issue", prod);
      await ok();
      const listed = (await data()).items.at(-1).id;
      await act("list", listed);
      await ok();
      await wallet(owner);
      await visit("market");
      await act("filter", "market");
      await choose("marketItem", listed);
      await choose("previewSoul", oc);
      await act("buy", listed);
      await ok();
      assert.equal((await data()).items.at(-1).owner, owner);
      await act("tryFromMarket", oc);
      await act("equip", listed);
      await ok();
      d = await data();
      assert.equal(d.souls.find((s) => s.id === oc).wear[privateSpec], listed);
      if (round === 1) await shot("buyer-equipped-desktop");
      await act("remove", privateSpec);
      assert.equal((await data()).items.at(-1).location, oc);
      await act("return", listed);
      assert.equal((await data()).items.at(-1).location, "");
      await visit("maker");
      await choose("maker", "MAKER-TINY/V1");
      await act("newRelease");
      await ok();
      await act("mint", "MAKER-TINY/V2");
      await ok();
      const v2 = (await data()).souls.at(-1).id;
      await visit("pack");
      await choose("packSoul", v2);
      assert.equal(await p.locator('[data-do="buyPack"]').isDisabled(), true);
      await choose("packSoul", "SOUL-TINY");
      await act("buyPack");
      await ok();
      await act("wearPack");
      await visit("pack");
      await choose("pack", "PACK-SIGNAL");
      if (round === 1) await shot("pack-extension-desktop");
      await act("buyPack");
      await ok();
      await act("wearPack");
      await visit("market");
      await act("filter", "market");
      await choose("marketItem", "ITEM-SCOPE");
      await act("buy", "ITEM-SCOPE");
      await ok();
      await choose("previewSoul", "SOUL-TINY");
      await act("tryFromMarket", "SOUL-TINY");
      await act("equip", "ITEM-SCOPE");
      await ok();
      await visit("souls");
      await act("sellSoul", "SOUL-TINY");
      await ok();
      await wallet(buyer);
      await act("buySoul", "SOUL-TINY");
      await ok();
      d = await data();
      let s = d.souls.find((x) => x.id === "SOUL-TINY");
      assert.equal(s.owner, buyer);
      assert.equal(s.passes.length, 2);
      assert.equal(s.wear["MAKER-TINY/V1/gear"], "ITEM-SCOPE");
      assert.equal(d.items.find((i) => i.id === direct).owner, owner);
      assert.equal(d.items.find((i) => i.id === "ITEM-SCOPE").owner, buyer);
      await p.reload();
      await visit("souls");
      await act("manage", "SOUL-TINY");
      if (round === 2) await shot("resale-mobile");
      await wallet(owner);
      await visit("souls");
      await act("sellSoul", "SOUL-ARCHIVE");
      await ok();
      await wallet(buyer);
      await act("buySoul", "SOUL-ARCHIVE");
      await ok();
      await act("remove", "MAKER-TINY/V1/gear");
      await act("cancel");
      assert.equal(
        (await data()).souls.find((s) => s.id === "SOUL-ARCHIVE").wear[
          "MAKER-TINY/V1/gear"
        ],
        "ITEM-LEGACY",
      );
      await act("remove", "MAKER-TINY/V1/gear");
      await ok();
      assert.equal(
        await p
          .locator('[data-do="equip"][data-id="ITEM-LEGACY"]')
          .isDisabled(),
        true,
      );
      await act("return", "ITEM-LEGACY");
      await visit("market");
      await act("filter", "mine");
      await choose("marketItem", "ITEM-LEGACY");
      await act("list", "ITEM-LEGACY");
      await ok();
      await wallet(artist);
      await visit("studio");
      await act("openProduct", "PRODUCT-LEGACY");
      assert.equal(await p.locator('[data-do="issue"]').isDisabled(), true);
      await visit("upload");
      await choose("ocMode", "flat");
      const png = await p.evaluate(() => {
        const c = document.createElement("canvas");
        c.width = 300;
        c.height = 240;
        return c.toDataURL().split(",")[1];
      });
      const sample = {
        name: "oc.png",
        mimeType: "image/png",
        buffer: Buffer.from(png, "base64"),
      };
      await p.locator('[data-file="base"]').setInputFiles(sample);
      await act("createOC");
      await choose("adopt", "public");
      assert.equal(await p.locator('[data-do="enable"]').isDisabled(), true);
      await choose("adopt", "own");
      await p.locator('[data-file="reference"]').setInputFiles(sample);
      await act("enable");
      await ok();
      const custom = (await data()).specs.at(-1);
      assert.equal(custom.width, 300);
      assert.equal(custom.height, 240);
      assert.deepEqual(errors, []);
      records.push({
        width,
        round,
        privateSpec,
        listed,
        direct,
        v2,
        received: s.id,
        passed: true,
      });
      await ctx.close();
    }
  } finally {
    await browser.close();
  }
  console.log(JSON.stringify(records));
})().catch((e) => {
  console.error(e);
  process.exitCode = 1;
});
