from pathlib import Path
from hashlib import sha256
import json
import re

root = Path('../user-guide-confirmed-ui')
src = 'bilingual/release-steps'
read = lambda file: json.loads((root / file).read_text())
zh = read(src + '.zh-CN.json')
en = {row['code']: row for row in read(src + '.en.json')}
assert [r['code'] for r in zh] == list(en) and len(en) == 222

def route(code):
    group, n = code[0], int(re.match(r'[A-Z](\d+)',code)[1])
    if group == 'I':
        return ('/so/create/import','Creation / RequestPage','Source → Upload → Field Mapping → Preview & Confirm → two-phase request; original request recovery')
    if group == 'P':
        return ('/so/create/join','Creation / RequestPage','NFT Holder → original NFT → Living Content → separate storage and Soul issuance')
    if group == 'C':
        if 17 <= n <= 26:
            return ('/so/collection/:id','CollectionDetail / TradeActions / RequestPage','Listing, right-holder quote, delivery, pricing and original request recovery')
        if n in (13,14,15,16):
            return ('/so/collection/:id','CollectionDetail / Creation','Right holder, member details and creator-only add-member route')
        return ('/so/create/collection','Creation / RequestPage','Capacity, royalty, permanent right, CSV and member folders, partial issuance and recovery')
    if group == 'V':
        return ('/so/create/collection' if n == 2 else '/so/wardrobe/:id','Creation / WardrobeControls','Original art and assets; distinct original, try-on, current equipment and named references')
    if n <= 3:
        return ('/so/home','Home / Header / Demo wallet','Original brand entry, New menu and local role selection')
    if n <= 17:
        if code in ('J13C','J13H'):
            return ('/ac/maker/:maker/composable','CompositionPolicy / ItemStudio / ItemProduct','Fixed and Slot policy, default, Maker release target, storage, Product definition and separate Item issuance')
        if code == 'J13D': return ('/ac/packs/:maker','PackStudio','Pack eligibility, authoring, storage and publication')
        if n in (4,5,17): return ('/ac/studio','MakerLibrary','New maker, local draft library and recovery')
        return ('/ac/maker/:maker','MakerEditor / StudioShell / RequestPage','Original studio shell, tools, versions and simulated publication')
    if n <= 23:
        return ('/ac/player/:maker','Player / RequestPage','License, Parts, styles, OC identity, content and exports; Soul result')
    if n <= 27:
        return ('/so/create/create','Creation / RequestPage','Basic Info, cover crop, Living Content, fee approvals and same request')
    if n == 28:
        return ('/so/mine','MySouls','Role-specific holding, activity, and follow-through')
    if n == 31:
        return ('/so/soul/:soul/sprite','SoulDetail / Sprite','Validate the original Sprite files, append version, set or clear Active, reopen')
    if n <= 34:
        return ('/so/soul/:soul','SoulDetail / Access / Skills / Memory','Identity, provenance, content and permissions')
    if n == 36:
        return ('/so/wardrobe/:soul','WardrobeControls / PackOffer / RequestPage','Read eligible passes, preview exact Pack, attach definitions and choose a Style')
    if n <= 39:
        return ('/so/wardrobe/:soul','WardrobeControls / NativeLoadouts / RequestPage','Seven-layer preview, apply slots, Pack, named-reference library and recovery')
    if n <= 42:
        return ('/so/market','Market / FilterTabs','Search, filter and browse distinct marketplaces')
    if n <= 48:
        return ('/so/item/:id' if n >= 47 else '/so/soul/:soul','TradeActions / RequestPage','Price breakdown, sale scope, listing, change price, delist, buy and confirm')
    return ('/so/mine/bookmarks','MySouls / Recovery','Unlock wallet-private bookmarks and recover their request')

supplements = [
    'releases/v3/recovery-steps.zh-CN.json',
    'releases/v3/correction-steps.zh-CN.json',
    'releases/v3/loadout-state/steps.zh-CN.json',
    'releases/v3/oc-integration/steps.zh-CN.json',
]
by_supplement = {}
for source in supplements:
    for row in read(source):
        by_supplement.setdefault(row['code'],[]).append(source.replace('.zh-CN.json','.{zh-CN,en}.json'))

adapted = {
    'J03':'Role picker and all approvals are simulated locally.',
    'J13D':'Authored Pack studio extends the original entry.',
    'C33':'The demo fixture has two distinct OCs. A larger valid CSV batch uses the same recovery rule.',
    'C35':'Reads back the confirmed members of the current batch rather than relying on a twenty-member fixture.',
    'J39P':'Storage renewal is an approval and receipt simulation.',
}
index = []
for cn in zh:
    code = cn['code']
    other = en[code]
    path, component, state = route(code)
    source = { 'screen': cn.get('screen'), 'originalClassification': cn.get('origin'), 'supplements': by_supplement.get(code,[]) }
    screen = root / 'screens' / (str(cn.get('screen')) + '.png')
    if screen.exists(): source['comparisonImage'] = 'screens/' + screen.name
    boundary = adapted.get(code, 'v3 interaction design extension' if code.startswith('V') else 'Product layout/controls or reference evidence with isolated demo state')
    if 'retired' in str(cn.get('screen')):
        boundary = 'Confirmed failure can be reviewed again. The prototype has no real expiry clock.'
    if 'export' in str(cn.get('screen')) and any(code.startswith(p) for p in ('I','P','C','J39')):
        boundary = 'AES-GCM demo backup. Portable mode carries the demo ledger and local file references to a fresh browser.'
    index.append({ 'code': code, 'zh-CN': cn['title'], 'en': other['title'], 'route': '#' + path, 'component': component,
                   'state': state, 'scope':boundary, 'source':source })
Path('v3-index.json').write_text(json.dumps({'handbook':'Soulidity 用户旅程与实际界面操作手册 v3','stepSources':[src + '.zh-CN.json',src + '.en.json'],
    'stepCount':len(index),'records':index},ensure_ascii=False,indent=2) + '\n')
assets = {}
for file in sorted(Path('dist/assets').rglob('*')):
    if not file.is_file():
        continue
    rel = file.relative_to('dist/assets').as_posix()
    category, _, name = rel.partition('/')
    archive = 'releases/v3/Soulidity_OC_and_Wardrobe_Visuals_v3.zip'
    if category == 'oc':
        source = archive + '!assets-oc/' + name
    elif category == 'members':
        source = archive + '!assets-oc/collection-input/' + name
    elif category == 'layers':
        source = archive + '!wardrobe-reference/assets/' + name if name in ('body-c.png','gear-c.png') else 'releases/v3/oc-integration/site-v3-oc/assets/' + name
    elif category == 'sprite':
        source = 'releases/v3/oc-integration/sprite-upload/' + name
    elif category == 'wardrobe-demo':
        source = 'qa/wayfinder_overlays.py (demo overlay extension)'
    else:
        source = 'baseline/so-exact/web/app/icon.svg'
    assets[str(file)] = {'sha256':sha256(file.read_bytes()).hexdigest(),'bytes':file.stat().st_size,'source':source}
Path('assets.sha256.json').write_text(json.dumps(assets,ensure_ascii=False,indent=2) + '\n')
