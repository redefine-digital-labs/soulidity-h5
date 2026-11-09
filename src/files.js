const DB = 'ac-so-local-files-v1'
function open() {
  return new Promise((resolve, reject) => {
    const req = indexedDB.open(DB, 1)
    req.onupgradeneeded = () => req.result.createObjectStore('files')
    req.onerror = () => reject(req.error)
    req.onsuccess = () => resolve(req.result)
  })
}
async function transact(mode, fn) {
  const db = await open()
  try {
    return await new Promise((resolve, reject) => {
      const t = db.transaction('files', mode)
      const request = fn(t.objectStore('files'))
      t.oncomplete = () => resolve(request.result)
      t.onabort = t.onerror = () => reject(t.error || request.error)
    })
  } finally { db.close() }
}
export async function storeFile(file) {
  if (!file || file.size > 12 * 1024 * 1024) throw new Error('Choose a file under 12 MB.')
  const id = crypto.randomUUID()
  await transact('readwrite', store => store.add(file, id))
  return 'local:' + id
}
export function getLocal(ref) {
  return transact('readonly', store => store.get(ref.slice(6)))
}
export function clearLocal() {
  return transact('readwrite', store => store.clear())
}
export async function getFile(ref) {
  if (ref?.startsWith('local:')) {
    const file = await getLocal(ref)
    if (!file) throw new Error('The local file is unavailable in this browser.')
    return file
  }
  const response = await fetch(ref)
  if (!response.ok) throw new Error('The sample file could not be read.')
  return response.blob()
}
export function download(name, data, mime = 'application/json') {
  const url = URL.createObjectURL(data instanceof Blob ? data : new Blob([typeof data === 'string' ? data : JSON.stringify(data, null, 2)], { type: mime }))
  const a = document.createElement('a')
  a.href = url
  a.download = name
  a.click()
  setTimeout(() => URL.revokeObjectURL(url), 1000)
}
const bytes = new TextEncoder()
function encode(data) {
  const bytes = new Uint8Array(data)
  const size = 24576
  let encoded = ''
  for (let offset = 0; offset < bytes.length; offset += size) encoded += btoa(String.fromCharCode(...bytes.subarray(offset,offset + size)))
  return encoded
}
const decode = s => Uint8Array.from(atob(s), c => c.charCodeAt(0))
async function backupKey(passphrase, salt, use) {
  const base = await crypto.subtle.importKey('raw', bytes.encode(passphrase), 'PBKDF2', false, ['deriveKey'])
  return crypto.subtle.deriveKey({ name: 'PBKDF2', hash: 'SHA-256', salt, iterations: 210000 }, base, { name: 'AES-GCM', length: 256 }, false, [use])
}
export async function encryptBackup(value, passphrase) {
  if (passphrase.length < 8) throw new Error('Use at least 8 characters for the backup passphrase.')
  const salt = crypto.getRandomValues(new Uint8Array(16))
  const iv = crypto.getRandomValues(new Uint8Array(12))
  const key = await backupKey(passphrase, salt, 'encrypt')
  const data = await crypto.subtle.encrypt({ name: 'AES-GCM', iv }, key, bytes.encode(JSON.stringify(value)))
  return { schema: 'ac-so.demo-recovery.v1', salt: encode(salt), iv: encode(iv), ciphertext: encode(data) }
}
export async function decryptBackup(raw, passphrase) {
  const data = JSON.parse(raw)
  if (data.schema !== 'ac-so.demo-recovery.v1') throw new Error('Select an encrypted backup from this prototype.')
  const key = await backupKey(passphrase, decode(data.salt), 'decrypt')
  try {
    return JSON.parse(new TextDecoder().decode(await crypto.subtle.decrypt({ name: 'AES-GCM', iv: decode(data.iv) }, key, decode(data.ciphertext))))
  } catch { throw new Error('Backup or passphrase is invalid.') }
}
export async function loadSample(member = 1) {
  const root = './assets/members/' + member
  const [persona, memory] = await Promise.all(['soul.md','memory.md'].map(async name => (await getFile(root + '/' + name)).text()))
  return { persona, memory, cover: root + '/image.png' }
}

const MAX_PORTABLE_BYTES = 16 * 1024 * 1024
export async function packDemoSession(state) {
  const source = JSON.stringify(state)
  const refs = new Set(source.match(/local:[0-9a-f-]{36}/g) || [])
  const files = []
  let size = source.length
  for (const ref of refs) {
    const file = await getFile(ref)
    size += file.size * 2
    if (size > MAX_PORTABLE_BYTES) throw new Error('This demo session exceeds the portable backup limit. Export the request on its own.')
    files.push({ ref, name:file.name || 'local-asset', type:file.type, data:encode(await file.arrayBuffer()) })
  }
  return { state, files }
}
export async function restoreDemoFiles(files) {
  if (!Array.isArray(files) || files.some(file => !/^local:[0-9a-f-]{36}$/.test(file.ref) || typeof file.data !== 'string')) throw new Error('The portable demo files are invalid.')
  return transact('readwrite', store => {
    for (const file of files) store.put(new File([decode(file.data)],file.name,{type:file.type}),file.ref.slice(6))
    return store.count()
  })
}

export async function readLayer(file, expected) {
  if (!file || file.type !== 'image/png') throw new Error('Choose a PNG source file.')
  if (file.size > 12 * 1024 * 1024) throw new Error('Choose a PNG under 12 MB.')
  let bitmap
  try { bitmap = await createImageBitmap(file) } catch { throw new Error('This PNG cannot be decoded.') }
  const { width, height } = bitmap
  bitmap.close()
  if (width > 2048 || height > 2048 || width < 16 || height < 16) throw new Error('Use a canvas between 16 and 2048 px on each edge.')
  if (expected && (expected.width !== width || expected.height !== height)) throw new Error('PNG must match the Maker canvas ' + expected.width + ' × ' + expected.height + ' px.')
  return { asset:await storeFile(file), width, height, name:file.name, size:file.size }
}
