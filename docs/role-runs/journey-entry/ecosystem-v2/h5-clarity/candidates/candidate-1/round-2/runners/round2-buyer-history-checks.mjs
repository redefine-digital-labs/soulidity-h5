import assert from 'node:assert/strict'

const mode = process.env.BUYER_CLARITY_MODE
const capture = async (page, out, name) => {
  await page.evaluate(async () => {
    await document.fonts.ready
    await Promise.all([...document.images].map(image => image.decode().catch(() => {})))
  })
  for (const canvas of await page.locator('canvas').all()) {
    await canvas.waitFor({state:'visible'})
    await page.waitForFunction(canvas => canvas.width > 300,await canvas.elementHandle())
  }
  assert.equal(await page.getByText('One of the local layers could not be loaded.',{exact:true}).count(),0)
  await page.screenshot({ path:out + '/' + name + '.jpg',quality:88,fullPage:true })
}


async function imageHashes(page) {
  await page.waitForFunction(() => !document.querySelector('.sale-summary .blank-art'))
  return page.locator('.sale-summary img').evaluateAll(images => Promise.all(images.map(async image => {
    await image.decode()
    const canvas = document.createElement('canvas')
    canvas.width = image.naturalWidth
    canvas.height = image.naturalHeight
    canvas.getContext('2d').drawImage(image,0,0)
    return canvas.toDataURL()
  })))
}

export async function buyerReview(c, out, sellerRequest) {
  if (!mode) return
  const viewport = c.page.viewportSize()
  const modal = c.page.getByRole('dialog',{name:'Review purchase'})
  for (const width of [1440,390,320]) {
    await c.page.setViewportSize({width,height:width === 1440 ? 1000 : 844})
    await c.layout()
    if (mode === 'after') {
      await modal.getByRole('heading',{name:'TINY Starfarer',exact:true}).waitFor()
      assert.equal(await modal.locator('.sale-total strong').innerText(),'14.00 demo USDC')
      assert.equal(await modal.getByText('SOUL-DEMO-TINY',{exact:true}).isVisible(),false)
      assert.equal(await modal.getByRole('img',{name:'TINY Starfarer',exact:true}).count(),1,'character preview')
      await modal.getByRole('heading',{name:'Currently worn'}).waitFor()
      await modal.getByRole('heading',{name:'Stored in the wardrobe'}).waitFor()
      await modal.getByRole('heading',{name:'Stays with the seller'}).waitFor()
      const selector = '.sale-inventory-section'
      assert.equal(await modal.getByRole('heading',{name:'Stored in the wardrobe'}).locator('..').locator('li').count(),1)
      assert.equal(await modal.getByRole('heading',{name:'Stays with the seller'}).locator('..').locator('li').count(),1)
    }
    await modal.evaluate(dialog => { dialog.scrollTop = 0 })
    await capture(c.page,out,'buyer-review-' + mode + '-' + width)
    await c.button('Prepare purchase request').scrollIntoViewIfNeeded()
    const box = await c.button('Prepare purchase request').boundingBox()
    assert(box.x >= 0 && box.x + box.width <= width + 1)
    await c.page.screenshot({path:out + '/buyer-action-' + mode + '-' + width + '.jpg',quality:88})
  }
  await c.page.setViewportSize(viewport)
  if (mode === 'after') {
    await modal.getByText('Object details',{exact:true}).click()
    for (const id of sellerRequest.payload.wardrobeDelivery.items.map(item => item.id)) await modal.getByText(new RegExp(id)).first().waitFor()
    await capture(c.page,out,'buyer-object-details')
    await modal.getByText('Object details',{exact:true}).click()
  }
}

export async function buyerReceipt(c, out, sale, listing) {
  if (mode !== 'after') return null
  assert.deepEqual(sale.results.wardrobeDelivery,listing.payload.wardrobeDelivery)
  assert.deepEqual(sale.results.assetSnapshot,listing.payload.assetSnapshot)
  await c.page.getByRole('heading',{name:'What you received'}).waitFor()
  assert.equal(await c.page.locator('.sale-total strong').innerText(),'14.00 demo USDC')
  assert.equal(await c.page.getByText('SOUL-DEMO-TINY',{exact:true}).first().isVisible(),false)
  const presentation = structuredClone(sale.results.assetSnapshot)
  const contents = await c.page.locator('.sale-summary').innerText()
  const canvas = c.page.locator('.sale-hero canvas')
  await c.page.waitForFunction(canvas => canvas.width > 300,await canvas.elementHandle())
  const appearance = await canvas.evaluate(canvas => canvas.toDataURL())
  const covers = await imageHashes(c.page)
  await capture(c.page,out,'buyer-receipt')
  await c.click('Manage Soul')
  await c.page.getByTestId('detail-soul').getByText(sale.results.assetId,{exact:true}).waitFor()
  return { presentation,contents,covers,appearance }
}

export async function historicalReceipt(c, out, sale, expected) {
  if (mode !== 'after') return
  const originalURL = c.page.url()
  const soul = (await c.db()).souls.find(soul => soul.id === sale.results.assetId)
  assert.notEqual(soul.equipment.gear,'PACK-ARCHIVE')
  await c.go('/request/' + sale.id)
  await c.page.reload()
  await c.title('Buy Soul · Success')
  assert.equal(await c.page.locator('.sale-summary').innerText(),expected.contents)
  const canvas = c.page.locator('.sale-hero canvas')
  await c.page.waitForFunction(canvas => canvas.width > 300,await canvas.elementHandle())
  assert.equal(await canvas.evaluate(canvas => canvas.toDataURL()),expected.appearance)
  assert.deepEqual(await imageHashes(c.page),expected.covers)
  assert.deepEqual((await c.db()).requests.find(request => request.id === sale.id).results.assetSnapshot,expected.presentation)
  await capture(c.page,out,'historical-receipt-after-wardrobe-change')
  const { createHash } = await import('node:crypto')
  const { writeFile } = await import('node:fs/promises')
  const checksum = value => createHash('sha256').update(value).digest('hex')
  const actualAppearance = await canvas.evaluate(canvas => canvas.toDataURL())
  const actualCovers = await imageHashes(c.page)
  await writeFile(out + '/history-equality.json', JSON.stringify({
    sale: sale.id, soul: sale.results.assetId,
    before: { textSha256: checksum(expected.contents), appearanceSha256: checksum(expected.appearance),
      coverSha256: expected.covers.map(checksum), snapshotSha256: checksum(JSON.stringify(expected.presentation)) },
    after: { textSha256: checksum(await c.page.locator('.sale-summary').innerText()), appearanceSha256: checksum(actualAppearance),
      coverSha256: actualCovers.map(checksum),
      snapshotSha256: checksum(JSON.stringify((await c.db()).requests.find(request => request.id === sale.id).results.assetSnapshot)) },
  }, null, 2) + '\n')
  await c.page.getByText('Review phases and receipts',{exact:true}).click()
  await c.page.getByText(sale.receipts[0].ref,{exact:true}).waitFor()
  await capture(c.page,out,'historical-transaction-details')
  await c.go(new URL(originalURL).hash.slice(1))
}
