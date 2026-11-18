// @vitest-environment jsdom
import React, { act } from 'react'
import { createRoot, type Root } from 'react-dom/client'
import { afterEach, beforeEach, expect, it, vi } from 'vitest'
import { SoulPackTargetSelector, type SoulPackTargetOption } from '../../web/components/souls/soul-pack-target-selector'

vi.mock('next/link', () => ({ default: ({ children, href, ...props }: any) => <a href={href} {...props}>{children}</a> }))
const id = (n: number) => '0x' + n.toString(16).padStart(64, '0')
let root: Root, host: HTMLDivElement
const onSelect = vi.fn(), onRefresh = vi.fn()
const option = (n: number, fields: Partial<SoulPackTargetOption> = {}): SoulPackTargetOption => ({
  soulId: id(n), name: 'Soul ' + n, owner: id(1), ownershipEpoch: '3', compatible: true,
  compatibilityReason: null, passId: null, ...fields,
})
const render = async (options: SoulPackTargetOption[], overrides: Record<string, unknown> = {}) => {
  await act(async () => root.render(<SoulPackTargetSelector wallet={id(1)} options={options}
    selectedSoulId={null} loading={false} complete={true} error={null} busy={false}
    onSelect={onSelect} onRefresh={onRefresh} {...overrides} />))
}
beforeEach(() => {
  vi.stubGlobal('IS_REACT_ACT_ENVIRONMENT', true)
  vi.clearAllMocks()
  host = document.createElement('div'); document.body.append(host); root = createRoot(host)
})
afterEach(async () => { await act(async () => root.unmount()); host.remove(); vi.unstubAllGlobals() })

it('selects an exact compatible owned Soul and keeps another Soul’s Pass separate', async () => {
  const rows = [option(11, { passId: id(50) }), option(12)]
  await render(rows, { selectedSoulId: id(11) })
  expect(host.textContent).toContain('Available for this Soul')
  expect(host.querySelector('a')?.getAttribute('href')).toBe(`/souls/${id(11)}?tab=wardrobe`)
  await render(rows, { selectedSoulId: id(12) })
  expect(host.textContent).not.toContain('Available for this Soul')
  expect(host.textContent).toContain('Another Soul requires its own Pass')
  await act(async () => {
    const select = host.querySelector('select')!
    select.value = id(11); select.dispatchEvent(new Event('change', { bubbles: true }))
  })
  expect(onSelect).toHaveBeenCalledExactlyOnceWith(id(11))
})
it('masks the previous owner’s selection and Pass immediately after a wallet change', async () => {
  await render([option(11, { passId: id(50) })], { selectedSoulId: id(11), wallet: id(2) })
  expect(host.querySelector('select')?.disabled).toBe(true)
  expect(host.textContent).not.toContain('Available for this Soul')
  expect(host.textContent).not.toContain(id(50))
  expect(host.textContent).toContain('Create or obtain a compatible Soul')
})
it('keeps incompatible releases out of choices and distinguishes partial discovery', async () => {
  await render([option(11, { compatible: false, compatibilityReason: 'Different Maker version' })], { complete: false })
  expect(host.querySelector('option[value="' + id(11) + '"]')).toBeNull()
  expect(host.textContent).toContain('Different Maker version')
  expect(host.textContent).toContain('Soul discovery is incomplete')
  expect(host.textContent).not.toContain('Create or obtain a compatible Soul')
})
it('keeps anonymous browsing and pending operations from selecting a purchase target', async () => {
  await render([option(11)], { wallet: null })
  expect(host.querySelector('select')).toBeNull()
  await render([option(11)], { busy: true })
  expect(host.querySelector('select')?.disabled).toBe(true)
  expect(host.querySelector('button')?.disabled).toBe(true)
  expect(onSelect).not.toHaveBeenCalled()
})
