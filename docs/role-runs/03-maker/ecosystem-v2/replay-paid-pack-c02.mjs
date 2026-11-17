import assert from 'node:assert/strict'

export async function replayPaidPackHandoff({ c, page, shot, info, width }) {
  const { maker, oldSoul, newSoul } = info
  const part = 'part-2'
  const definition = async id => (await c.db()).souls.find(row => row.id === id)
  const targets = () => c.field('Compatible Soul').locator('option').evaluateAll(nodes =>
    nodes.map(node => node.value).filter(Boolean))
  const requestState = async () => {
    const { balances, requests, entitlements, souls } = await c.db()
    return { balances, requests, entitlements, passes:souls.map(({ id, packPasses }) => [id,packPasses]) }
  }
  const route = () => new URL(page.url()).hash
  const offer = (pack, soul) => '/so/pack/' + pack + (soul ? '/' + soul : '')
  const v1Source = '/ac/player/' + maker + '/v1'
  await c.role('OC Owner')
  await c.go(v1Source)
  await c.click('Export & Complete')
  await c.click('Start another OC')
  await c.click('Identity')
  await c.fill('OC Name','Archive Scout V1 second')
  await c.click('Export & Complete')
  await c.click('Player Complete')
  const secondV1 = (await c.settle('Player Complete',2)).results.soulId
  assert.equal((await definition(secondV1)).makerVersion,1)

  const releases = []
  for (const [version, soul, wrongSoul] of [[1,oldSoul,newSoul],[2,newSoul,oldSoul]]) {
    await c.role('Maker Creator')
    await c.go('/ac/packs/' + maker + '/v' + version)
    await c.fill('Pack name','Archive Signal Add-on')
    await page.locator('[data-action="select-part"][data-part-id="' + part + '"]').click()
    await c.fill('Style label','Signal flare')
    await c.file('Upload Pack PNG','dist/assets/wardrobe-demo/signal-amber.png')
    await c.see('Signal flare')
    await c.click('Review Pack publication')
    await c.click('Publish Pack')
    const published = await c.settle('Publish Expansion Pack',2)
    const pack = published.results.packId
    assert.equal(published.payload.makerId,maker)
    assert.equal(published.payload.version,version)
    assert.deepEqual([...new Set(published.payload.styles.map(row=>row.slot))],[part])
    await c.click('Open buyer page')
    assert.equal(route(),'#'+offer(pack))
    await c.role('Market Buyer')
    await c.go(offer(pack,soul))
    await c.see(/This wallet has no compatible Soul/)
    const blockedWallet = await requestState()
    assert.equal(await c.button('Review Pack purchase').count(),0)
    await page.reload()
    assert.equal(await c.button('Review Pack purchase').count(),0)
    assert.deepEqual(await requestState(),blockedWallet)
    if (version === 1) await shot('paid-wrong-wallet')

    await c.role('OC Owner')
    await c.go('/ac/player/' + maker + '/v' + version + '/' + pack)
    await c.see(/Complete your OC to receive a Soul/)
    assert.equal(await c.button('Signal flare').count(),0)
    await c.click('Export & Complete')
    await c.title('Final OC preview')
    assert.equal(await page.getByText('Pack completion fees',{exact:true}).count(),0)
    await c.click('Continue editing')
    if (version === 1) await shot('paid-player-preview')
    await c.click('View compatible Souls')
    assert.equal(route(),'#'+offer(pack))
    assert.equal(await c.field('Compatible Soul').inputValue(),'')
    await c.go(offer(pack,wrongSoul))
    const unselected = await requestState()
    const eligible = await targets()
    assert.deepEqual(new Set(eligible),new Set(version===1 ? [oldSoul,secondV1] : [newSoul]))
    assert.equal(await c.field('Compatible Soul').inputValue(),'')
    assert.equal(await c.button('Review Pack purchase').count(),0)
    assert.deepEqual(await requestState(),unselected)
    if (version === 1) await shot('paid-wrong-release')

    await c.go(offer(pack,soul))
    assert.equal(await c.field('Compatible Soul').inputValue(),soul)
    await c.click('Review Pack purchase')
    await c.see('Target Soul')
    if (version === 1) await shot('paid-target-review')
    const purchase = await c.settle('Purchase Pack for Soul')
    assert.equal(purchase.payload.soulId,soul)
    assert.equal(purchase.payload.makerVersion,version)
    assert.equal(purchase.results.soulId,soul)
    const pass = (await definition(soul)).packPasses[pack]
    assert.deepEqual([pass.id,pass.soulId,pass.makerId,pass.makerVersion,pass.paid],
      [purchase.results.passId,soul,maker,version,4])
    assert.equal((await definition(wrongSoul)).packPasses?.[pack],undefined)
    assert.equal((await definition(secondV1)).packPasses?.[pack],undefined)
    assert.equal((await c.db()).entitlements['player/'+pack],undefined)
    assert.equal((await c.db()).balances.player,unselected.balances.player-4)
    await c.click('Open Soul Wardrobe')
    assert.equal(route(),'#/so/wardrobe/'+soul+'/'+pack)
    assert.equal((await definition(soul)).attachedPacks.includes(pack),false)
    if (version === 1) {
      await c.go(offer(pack,secondV1))
      assert.equal(await c.field('Compatible Soul').inputValue(),secondV1)
      await c.button('Review Pack purchase').waitFor()
      assert.equal(await c.button('Open Soul Wardrobe').count(),0)
      await shot('paid-other-v1-soul')
      await c.go(offer(pack,soul))
      await c.button('Open Soul Wardrobe').waitFor()
      assert.equal(await c.button('Review Pack purchase').count(),0)
      await c.click('Open Soul Wardrobe')
    }
    await c.click('Attach Pack definition')
    const attach = await c.settle('Attach Pack definition')
    await page.getByRole('link',{name:'Return to original page',exact:true}).first().click()
    const slotName = version === 1 ? 'Signal · 2 slot' : 'Signal slot'
    const slotId = version === 1 ? part+'@2' : part
    await c.click(slotName)
    await c.click('Signal flare')
    await c.click('Review & apply look')
    await c.click('Review equipment request')
    const packApply = await c.settle('Apply equipment')
    await page.getByRole('link',{name:'Return to original page',exact:true}).first().click()
    await page.reload()
    await c.click(slotName)
    await c.see('Current · Signal flare')
    const row = await definition(soul)
    assert.equal(row.makerVersion,version)
    assert(row.equipment[slotId].startsWith(pack+'/'))
    assert.deepEqual(row.attachedPacks,[pack])
    await shot('v'+version+'-paid-reload',page.getByText('Current · Signal flare',{exact:true}))
    const record = {
      id:maker, version, player:'#/ac/player/'+maker+'/v'+version, part, slotId,
      soul, wrongSoul, pack, packPublish:published.id, buyerPage:'#'+offer(pack),
      eligible, quotedAmount:pass.paid, pass:pass.id, purchase:purchase.id,
      attach:attach.id, packApply:packApply.id, packStyle:row.equipment[slotId],
    }
    releases.push(record)

    if (width === 1440) {
      await c.role('Market Buyer')
      await c.go('/ac/items/'+maker+'/v'+version)
      await c.pick('Target wardrobe Part',part)
      await c.fill('New Product style label','Signal badge')
      await c.file('Upload Component PNG','dist/assets/wardrobe-demo/signal-teal.png')
      await c.see('Signal badge')
      await c.fill('Product name','Archive Signal Badge')
      await c.click('Review Item Product')
      await c.click('Prepare storage and publication')
      const product = await c.settle('Publish Item Product',2)
      assert.equal(product.payload.makerVersion,version)
      assert.equal(product.payload.slot,part)
      await c.click('Open Item Product')
      await c.pick('Recipient demo wallet','player')
      await c.click('Review issuance')
      await c.click('Continue to wallet review')
      const issued = await c.settle('Issue owned Item')
      const item = (await c.db()).items.find(i=>i.id===issued.results.assetId)
      assert.deepEqual([item.owner,item.makerId,item.makerVersion,item.slot],['player',maker,version,part])
      Object.assign(record,{ product:product.results.productId, productPublish:product.id, item:item.id, issue:issued.id })
    }
  }

  if (width === 1440) {
    const itemRow = id => page.locator('.equipment-wallet-item').filter({hasText:id})
    await c.role('OC Owner')
    for (const [current, wrong] of [[releases[0],releases[1]],[releases[1],releases[0]]]) {
      const slotName = current.version === 1 ? 'Signal · 2 slot' : 'Signal slot'
      await c.go('/so/wardrobe/'+current.soul)
      await c.click(slotName)
      const wrongOption = itemRow(wrong.item)
      await wrongOption.getByText('Different Maker or release',{exact:true}).waitFor()
      assert(await wrongOption.getByRole('button',{name:'Select Style'}).isDisabled())
      await shot('v'+current.version+'-wrong-item',wrongOption)
      await itemRow(current.item).getByRole('button',{name:'Select Style'}).click()
      await c.click('Equip component')
      await page.reload()
      await c.click(slotName)
      const row = await definition(current.soul)
      assert.equal(row.equippedItems[current.slotId],current.item)
      assert.equal(row.packPasses[current.pack].id,current.pass)
      current.appliedItem = row.equippedItems[current.slotId]
      current.revision = row.revision
      await shot('v'+current.version+'-item-reload',itemRow(current.item))
    }
  }
  return { secondV1, releases }
}
