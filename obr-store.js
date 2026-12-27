import OBR, { buildLabel, buildEffect, buildShape } from 'https://cdn.jsdelivr.net/npm/@owlbear-rodeo/sdk@3.1.0/+esm';

export const NS = 'com.tacticalsuite.obr';
export const META_COMBAT = `${NS}/combat`;
export const META_WORLD  = `${NS}/world`;
export const META_SHEETS = `${NS}/sheets`;
export const META_UI     = `${NS}/ui`;
export const CH_ROLL     = `${NS}/roll`;
export const CH_CMD      = `${NS}/cmd`;

export const POPOVER_INIT   = `${NS}/hud-initiative`;
export const POPOVER_ACTION = `${NS}/hud-actionbar`;
export const POPOVER_CLOCK  = `${NS}/hud-clock`;
export const MODAL_SHEET    = `${NS}/modal-sheet`;

export const CONDITIONS = [
  { id: 'blinded',       th: 'ตาบอด',        en: 'Blinded',       icon: '👁️‍🗨️' },
  { id: 'charmed',       th: 'หลงใหล',       en: 'Charmed',       icon: '💘' },
  { id: 'deafened',      th: 'หูหนวก',       en: 'Deafened',      icon: '🔇' },
  { id: 'exhaustion',    th: 'อ่อนล้า',       en: 'Exhaustion',    icon: '🪫' },
  { id: 'frightened',    th: 'หวาดกลัว',     en: 'Frightened',    icon: '😱' },
  { id: 'grappled',      th: 'ถูกจับ',        en: 'Grappled',      icon: '✊' },
  { id: 'incapacitated', th: 'หมดสภาพ',     en: 'Incapacitated', icon: '💫' },
  { id: 'invisible',     th: 'ล่องหน',       en: 'Invisible',     icon: '👻' },
  { id: 'paralyzed',     th: 'อัมพาต',       en: 'Paralyzed',     icon: '⚡' },
  { id: 'petrified',     th: 'กลายเป็นหิน',  en: 'Petrified',     icon: '🪨' },
  { id: 'poisoned',      th: 'ติดพิษ',       en: 'Poisoned',      icon: '☠️' },
  { id: 'prone',         th: 'ล้มหมอบ',      en: 'Prone',         icon: '⬇️' },
  { id: 'restrained',    th: 'ถูกพันธนาการ', en: 'Restrained',    icon: '⛓️' },
  { id: 'stunned',       th: 'มึนงง',        en: 'Stunned',       icon: '🌀' },
  { id: 'unconscious',   th: 'หมดสติ',       en: 'Unconscious',   icon: '💤' }
];

export const WEATHERS = [
  { id: 'clear',      th: 'ฟ้าใส',       icon: '☀️', tempDelta: 4,  wind: 'S',  humidity: 40, tint: [0.0, 0.0, 0.0, 0.0] },
  { id: 'partly',     th: 'เมฆบาง',      icon: '⛅', tempDelta: 1,  wind: 'SE', humidity: 52, tint: [0.1, 0.14, 0.2, 0.06] },
  { id: 'cloudy',     th: 'เมฆมาก',      icon: '☁️', tempDelta: -2, wind: 'SW', humidity: 65, tint: [0.15, 0.18, 0.24, 0.15] },
  { id: 'fog',        th: 'หมอกหนา',     icon: '🌫️', tempDelta: -4, wind: 'E',  humidity: 88, tint: [0.62, 0.68, 0.75, 0.28] },
  { id: 'rain',       th: 'ฝนตก',        icon: '🌧️', tempDelta: -5, wind: 'W',  humidity: 85, tint: [0.12, 0.2, 0.35, 0.26] },
  { id: 'storm',      th: 'พายุฝน',      icon: '⛈️', tempDelta: -7, wind: 'NW', humidity: 94, tint: [0.06, 0.1, 0.22, 0.42] },
  { id: 'snow',       th: 'หิมะ',        icon: '❄️', tempDelta: -16, wind: 'N', humidity: 72, tint: [0.72, 0.84, 0.98, 0.24] },
  { id: 'blizzard',   th: 'พายุหิมะ',    icon: '🌨️', tempDelta: -22, wind: 'N', humidity: 90, tint: [0.65, 0.78, 0.96, 0.40] }
];

export const SEASONS = [
  { id: 'spring', th: 'ฤดูใบไม้ผลิ', baseTemp: 22 },
  { id: 'summer', th: 'ฤดูร้อน',     baseTemp: 31 },
  { id: 'autumn', th: 'ฤดูใบไม้ร่วง', baseTemp: 17 },
  { id: 'winter', th: 'ฤดูหนาว',     baseTemp: 4  }
];

export const DEFAULT_COMBAT = {
  round: 1,
  turnIndex: 0,
  showConditions: true,
  showTokenBadges: true,
  combatants: [
    {
      id: 'demo-1', tokenId: '', name: 'Kaelen', type: 'pc',
      initiative: 18, hp: 28, maxHp: 32, ac: 16,
      hidden: false, conditions: [], avatar: '', sheetId: 'sheet-demo-1'
    },
    {
      id: 'demo-2', tokenId: '', name: 'Lyra', type: 'pc',
      initiative: 14, hp: 19, maxHp: 24, ac: 14,
      hidden: false, conditions: ['poisoned'], avatar: '', sheetId: 'sheet-demo-2'
    },
    {
      id: 'demo-3', tokenId: '', name: 'Goblin Boss', type: 'monster',
      initiative: 12, hp: 21, maxHp: 21, ac: 15,
      hidden: false, conditions: [], avatar: '', sheetId: ''
    }
  ]
};

export const DEFAULT_WORLD = {
  day: 4,
  month: 'ก.ค.',
  year: 1492,
  season: 'summer',
  minutes: 770, // 12:50
  weather: 'clear',
  lightMode: 'auto', // auto | manual | dungeon
  lightEnabled: true,
  lightIntensity: 0.75,
  manualColor: '#1e3a8a',
  manualOpacity: 0.35,
  dungeonPreset: 'dim' // dim | dark | torch | moonlight
};

export const DEFAULT_UI = {
  showInitHud: false,
  showActionHud: false,
  showClockHud: false,
  activeSheetId: 'sheet-demo-1',
  theme: 'obsidian'
};

export function createDefaultSheet(id = `sheet-${Date.now()}`, name = 'Puff') {
  return {
    id,
    tokenId: '',
    name,
    race: 'Shifter',
    cls: 'Ranger 1',
    background: 'Farmer',
    avatar: '',
    level: 1,
    profBonus: 2,
    hp: 12,
    maxHp: 12,
    tempHp: 0,
    ac: 14,
    speed: 30,
    hitDice: '1d10',
    abilities: { STR: 14, DEX: 15, CON: 14, INT: 10, WIS: 14, CHA: 10 },
    saveProfs: ['STR', 'DEX'],
    skillProfs: ['Perception', 'Stealth', 'Survival', 'Athletics'],
    actions: [
      { id: 'a1', name: 'Longbow', category: 'attack', fav: true, icon: '🏹', actionType: 'ACT', toHit: 4, damage: '1d8+2', dmgType: 'Piercing', desc: 'ระยะ 150/600 ฟุต' },
      { id: 'a2', name: 'Shortsword', category: 'attack', fav: true, icon: '🗡️', actionType: 'ACT', toHit: 4, damage: '1d6+2', dmgType: 'Piercing', desc: 'Finesse, Light' },
      { id: 'a3', name: 'Unarmed Strike', category: 'attack', fav: false, icon: '👊', actionType: 'ACT', toHit: 4, damage: '1d4+2', dmgType: 'Bludgeoning', desc: 'โจมตีมือเปล่า' },
      { id: 'a4', name: "Hunter's Mark", category: 'spell', fav: true, icon: '🎯', actionType: 'BON', toHit: null, damage: '1d6', dmgType: 'Force', desc: 'Concentration • +1d6 dmg ต่อเป้าหมาย' },
      { id: 'a5', name: 'Cure Wounds', category: 'spell', fav: false, icon: '✨', actionType: 'ACT', toHit: null, damage: '1d8+2', dmgType: 'Healing', desc: 'ฟื้นฟู HP ระยะสัมผัส' },
      { id: 'a6', name: 'Healing Potion', category: 'item', fav: true, icon: '🧪', actionType: 'BON', toHit: null, damage: '2d4+2', dmgType: 'Healing', desc: 'ฟื้นฟู HP ทันที' }
    ],
    inventory: [
      { name: 'Longbow + Quiver (20 Arrows)', qty: 1, weight: 3 },
      { name: 'Leather Armor', qty: 1, weight: 10 },
      { name: 'Explorer Pack', qty: 1, weight: 20 }
    ],
    coins: { gp: 15, sp: 4, cp: 0 },
    notes: 'บันทึกการผจญภัยและภูมิหลังตัวละคร...'
  };
}

export const SKILLS_5E = [
  { name: 'Acrobatics', th: 'กายกรรม', ab: 'DEX' },
  { name: 'Animal Handling', th: 'ควบคุมสัตว์', ab: 'WIS' },
  { name: 'Arcana', th: 'เวทมนตร์ศาสตร์', ab: 'INT' },
  { name: 'Athletics', th: 'กรีฑา', ab: 'STR' },
  { name: 'Deception', th: 'หลอกลวง', ab: 'CHA' },
  { name: 'History', th: 'ประวัติศาสตร์', ab: 'INT' },
  { name: 'Insight', th: 'หยั่งรู้', ab: 'WIS' },
  { name: 'Intimidation', th: 'ข่มขู่', ab: 'CHA' },
  { name: 'Investigation', th: 'สืบสวน', ab: 'INT' },
  { name: 'Medicine', th: 'การแพทย์', ab: 'WIS' },
  { name: 'Nature', th: 'ธรรมชาติ', ab: 'INT' },
  { name: 'Perception', th: 'รับรู้', ab: 'WIS' },
  { name: 'Performance', th: 'การแสดง', ab: 'CHA' },
  { name: 'Persuasion', th: 'ชักจูง', ab: 'CHA' },
  { name: 'Religion', th: 'ศาสนา', ab: 'INT' },
  { name: 'Sleight of Hand', th: 'มือไว', ab: 'DEX' },
  { name: 'Stealth', th: 'ซ่อนเร้น', ab: 'DEX' },
  { name: 'Survival', th: 'เอาชีวิตรอด', ab: 'WIS' }
];

export const abMod = (score) => Math.floor(((Number(score) || 10) - 10) / 2);
export const fmtMod = (n) => (n >= 0 ? `+${n}` : `${n}`);

// --- Standalone Fallback Mode when previewed outside Owlbear Rodeo ---
export const isInOBR = (() => {
  try { return OBR && typeof OBR.isAvailable !== 'undefined' ? OBR.isAvailable : (window.self !== window.top); }
  catch { return true; }
})();

const LOCAL_KEY = 'tactical_suite_local_state_v1';
function getLocalStore() {
  try {
    const raw = localStorage.getItem(LOCAL_KEY);
    if (raw) return JSON.parse(raw);
  } catch {}
  const def = {
    [META_COMBAT]: DEFAULT_COMBAT,
    [META_WORLD]: DEFAULT_WORLD,
    [META_UI]: DEFAULT_UI,
    [META_SHEETS]: { 'sheet-demo-1': createDefaultSheet('sheet-demo-1', 'Puff') }
  };
  localStorage.setItem(LOCAL_KEY, JSON.stringify(def));
  return def;
}
function setLocalStore(patch) {
  const cur = getLocalStore();
  Object.assign(cur, patch);
  localStorage.setItem(LOCAL_KEY, JSON.stringify(cur));
  window.dispatchEvent(new StorageEvent('storage', { key: LOCAL_KEY }));
}

export function onReady(cb) {
  if (isInOBR) {
    OBR.onReady(() => cb(OBR));
  } else {
    setTimeout(() => cb(null), 30);
  }
}

export async function getRole() {
  if (!isInOBR) return 'GM';
  try { return await OBR.player.getRole(); } catch { return 'GM'; }
}

export async function getPlayerName() {
  if (!isInOBR) return 'DM (Preview)';
  try { return await OBR.player.getName(); } catch { return 'Player'; }
}

export async function loadAllState() {
  if (!isInOBR) {
    const d = getLocalStore();
    return {
      combat: d[META_COMBAT] || DEFAULT_COMBAT,
      world:  d[META_WORLD]  || DEFAULT_WORLD,
      ui:     d[META_UI]     || DEFAULT_UI,
      sheets: d[META_SHEETS] || { 'sheet-demo-1': createDefaultSheet('sheet-demo-1', 'Puff') }
    };
  }
  const meta = await OBR.room.getMetadata();
  return {
    combat: meta[META_COMBAT] || DEFAULT_COMBAT,
    world:  meta[META_WORLD]  || DEFAULT_WORLD,
    ui:     meta[META_UI]     || DEFAULT_UI,
    sheets: meta[META_SHEETS] || { 'sheet-demo-1': createDefaultSheet('sheet-demo-1', 'Puff') }
  };
}

export async function saveMeta(key, value) {
  if (!isInOBR) {
    setLocalStore({ [key]: value });
    return;
  }
  await OBR.room.setMetadata({ [key]: value });
}

export function subscribeState(cb) {
  const emit = async () => cb(await loadAllState());
  if (!isInOBR) {
    window.addEventListener('storage', (e) => { if (e.key === LOCAL_KEY) emit(); });
    return () => {};
  }
  return OBR.room.onMetadataChange((meta) => {
    cb({
      combat: meta[META_COMBAT] || DEFAULT_COMBAT,
      world:  meta[META_WORLD]  || DEFAULT_WORLD,
      ui:     meta[META_UI]     || DEFAULT_UI,
      sheets: meta[META_SHEETS] || { 'sheet-demo-1': createDefaultSheet('sheet-demo-1', 'Puff') }
    });
  });
}

// Local per-user HUD preferences (opacity / theme)
export function applyLocalHudPrefs(themeFromRoom) {
  const alpha = localStorage.getItem('ts_hud_alpha') || '0.88';
  const localTheme = localStorage.getItem('ts_hud_theme') || themeFromRoom || 'obsidian';
  document.documentElement.style.setProperty('--hud-alpha', alpha);
  document.documentElement.setAttribute('data-hud-theme', localTheme);
}

// --- Floating HUD Popover Management ---
export async function openInitHud() {
  if (!isInOBR) { window.open('hud-initiative.html', '_blank'); return; }
  const vw = await OBR.viewport.getWidth();
  const width = Math.min(Math.max(vw - 140, 480), 980);
  await OBR.popover.open({
    id: POPOVER_INIT,
    url: '/hud-initiative.html',
    width,
    height: 185,
    anchorPosition: { left: Math.round(vw / 2), top: 10 },
    anchorOrigin: { horizontal: 'CENTER', vertical: 'TOP' },
    transformOrigin: { horizontal: 'CENTER', vertical: 'TOP' },
    anchorReference: 'POSITION',
    disableClickAway: true,
    hidePaper: true
  });
}
export async function closeInitHud() {
  if (!isInOBR) return;
  try { await OBR.popover.close(POPOVER_INIT); } catch {}
}

export async function openActionHud() {
  if (!isInOBR) { window.open('hud-actionbar.html', '_blank'); return; }
  const vw = await OBR.viewport.getWidth();
  const vh = await OBR.viewport.getHeight();
  const width = Math.min(Math.max(vw - 120, 560), 820);
  await OBR.popover.open({
    id: POPOVER_ACTION,
    url: '/hud-actionbar.html',
    width,
    height: 158,
    anchorPosition: { left: Math.round(vw / 2), top: Math.max(vh - 10, 200) },
    anchorOrigin: { horizontal: 'CENTER', vertical: 'BOTTOM' },
    transformOrigin: { horizontal: 'CENTER', vertical: 'BOTTOM' },
    anchorReference: 'POSITION',
    disableClickAway: true,
    hidePaper: true
  });
}
export async function closeActionHud() {
  if (!isInOBR) return;
  try { await OBR.popover.close(POPOVER_ACTION); } catch {}
}

export async function openClockHud() {
  if (!isInOBR) { window.open('hud-clock.html', '_blank'); return; }
  const vw = await OBR.viewport.getWidth();
  const vh = await OBR.viewport.getHeight();
  await OBR.popover.open({
    id: POPOVER_CLOCK,
    url: '/hud-clock.html',
    width: 310,
    height: 104,
    anchorPosition: { left: Math.max(vw - 14, 320), top: Math.max(vh - 14, 140) },
    anchorOrigin: { horizontal: 'RIGHT', vertical: 'BOTTOM' },
    transformOrigin: { horizontal: 'RIGHT', vertical: 'BOTTOM' },
    anchorReference: 'POSITION',
    disableClickAway: true,
    hidePaper: true
  });
}
export async function closeClockHud() {
  if (!isInOBR) return;
  try { await OBR.popover.close(POPOVER_CLOCK); } catch {}
}

export async function openSheetModal(sheetId) {
  if (sheetId) {
    const st = await loadAllState();
    await saveMeta(META_UI, { ...st.ui, activeSheetId: sheetId });
  }
  if (!isInOBR) { window.open('sheet.html', '_blank'); return; }
  await OBR.modal.open({
    id: MODAL_SHEET,
    url: '/sheet.html',
    width: 880,
    height: 680,
    hidePaper: true
  });
}
export async function closeSheetModal() {
  if (!isInOBR) { window.close(); return; }
  try { await OBR.modal.close(MODAL_SHEET); } catch {}
}

// --- Dice Roller Engine (Normal / Advantage / Disadvantage + Expressions like 1d8+2) ---
export function rollD20(bonus = 0, mode = 'normal') {
  const r1 = Math.floor(Math.random() * 20) + 1;
  const r2 = Math.floor(Math.random() * 20) + 1;
  let chosen = r1;
  if (mode === 'adv') chosen = Math.max(r1, r2);
  if (mode === 'dis') chosen = Math.min(r1, r2);
  const total = chosen + Number(bonus || 0);
  return {
    r1, r2, chosen, bonus: Number(bonus || 0), total, mode,
    crit: chosen === 20, fumble: chosen === 1
  };
}

export function rollFormula(expr = '1d6') {
  const clean = String(expr).replace(/\s+/g, '').toLowerCase();
  const re = /([+-]?)(\d*)d(\d+)|([+-]?\d+)/g;
  let total = 0;
  const parts = [];
  let m;
  while ((m = re.exec(clean)) !== null) {
    if (m[3]) {
      const sign = m[1] === '-' ? -1 : 1;
      const count = Math.min(Math.max(parseInt(m[2] || '1', 10), 1), 50);
      const sides = Math.min(Math.max(parseInt(m[3], 10), 2), 1000);
      const rolls = [];
      for (let i = 0; i < count; i++) {
        const v = Math.floor(Math.random() * sides) + 1;
        rolls.push(v);
        total += sign * v;
      }
      parts.push(`${sign < 0 ? '-' : ''}[${rolls.join('+')}]`);
    } else if (m[4]) {
      const v = parseInt(m[4], 10);
      total += v;
      parts.push(v >= 0 ? `+${v}` : `${v}`);
    }
  }
  return { expr, total, detail: parts.join(' ') };
}

export async function broadcastRoll(payload) {
  if (!isInOBR) return;
  const msg = `${payload.isPrivate ? '🔒 ส่วนตัว • ' : '🎲 '}${payload.actor} — ${payload.label}: ${payload.summary}`;
  if (payload.isPrivate) {
    await OBR.notification.show(msg, 'INFO');
  } else {
    await OBR.broadcast.sendMessage(CH_ROLL, { ...payload, text: msg }, { destination: 'ALL' });
  }
}

// --- On-Map Token HP/AC Badges ---
export async function syncTokenBadges(combat) {
  if (!isInOBR) return;
  try {
    const ready = await OBR.scene.isReady();
    if (!ready) return;
    const allItems = await OBR.scene.items.getItems();
    const existing = allItems.filter(i => i.metadata?.[`${NS}/badge`] === true);

    if (!combat.showTokenBadges) {
      if (existing.length) await OBR.scene.items.deleteItems(existing.map(i => i.id));
      return;
    }

    const tokenMap = new Map(allItems.map(i => [i.id, i]));
    const keepIds = new Set();
    const toAdd = [];
    const toUpdate = [];

    for (const c of combat.combatants) {
      if (!c.tokenId || !tokenMap.has(c.tokenId)) continue;
      const tok = tokenMap.get(c.tokenId);
      const hpId = `${NS}-hp-${c.tokenId}`;
      const acId = `${NS}-ac-${c.tokenId}`;
      keepIds.add(hpId);
      keepIds.add(acId);

      const pct = c.maxHp > 0 ? c.hp / c.maxHp : 0;
      const hpBg = c.hp <= 0 ? '#9f1239' : pct <= 0.3 ? '#be123c' : pct <= 0.6 ? '#b45309' : '#065f46';
      const hpText = `${c.hp}/${c.maxHp}`;
      const acText = `🛡 ${c.ac}`;

      const yOffset = ((tok.image?.height || 150) / (tok.grid?.dpi || 150)) * 75 * Math.abs(tok.scale?.y || 1);
      const hpPos = { x: tok.position.x, y: tok.position.y + Math.max(yOffset, 55) };
      const acPos = { x: tok.position.x + Math.max(yOffset * 0.72, 46), y: tok.position.y + Math.max(yOffset * 0.55, 36) };

      const curHp = existing.find(e => e.id === hpId);
      if (!curHp) {
        toAdd.push(
          buildLabel()
            .id(hpId)
            .plainText(hpText)
            .position(hpPos)
            .attachedTo(c.tokenId)
            .layer('ATTACHMENT')
            .locked(true)
            .disableHit(true)
            .disableAttachmentBehavior(['ROTATION', 'SCALE'])
            .backgroundColor(hpBg)
            .backgroundOpacity(0.88)
            .cornerRadius(6)
            .fontSize(15)
            .fontWeight(700)
            .fillColor('#ffffff')
            .visible(!c.hidden)
            .metadata({ [`${NS}/badge`]: true })
            .build()
        );
      } else {
        toUpdate.push({ id: hpId, text: hpText, bg: hpBg, visible: !c.hidden });
      }

      const curAc = existing.find(e => e.id === acId);
      if (!curAc) {
        toAdd.push(
          buildLabel()
            .id(acId)
            .plainText(acText)
            .position(acPos)
            .attachedTo(c.tokenId)
            .layer('ATTACHMENT')
            .locked(true)
            .disableHit(true)
            .disableAttachmentBehavior(['ROTATION', 'SCALE'])
            .backgroundColor('#0f172a')
            .backgroundOpacity(0.9)
            .cornerRadius(8)
            .fontSize(13)
            .fontWeight(700)
            .fillColor('#38bdf8')
            .visible(!c.hidden)
            .metadata({ [`${NS}/badge`]: true })
            .build()
        );
      } else {
        toUpdate.push({ id: acId, text: acText, bg: '#0f172a', visible: !c.hidden });
      }
    }

    const toDelete = existing.filter(e => !keepIds.has(e.id)).map(e => e.id);
    if (toDelete.length) await OBR.scene.items.deleteItems(toDelete);
    if (toAdd.length) await OBR.scene.items.addItems(toAdd);
    if (toUpdate.length) {
      await OBR.scene.items.updateItems(toUpdate.map(u => u.id), (items) => {
        for (const item of items) {
          const u = toUpdate.find(x => x.id === item.id);
          if (!u) continue;
          item.text.plainText = u.text;
          item.style.backgroundColor = u.bg;
          item.visible = u.visible;
        }
      });
    }
  } catch (err) {
    console.warn('syncTokenBadges:', err);
  }
}

// --- Dynamic Ambient Lighting Engine (SkSL Viewport Shader + Color Math) ---
function hexToRgb01(hex) {
  const h = (hex || '#0f172a').replace('#', '');
  const n = parseInt(h.length === 3 ? h.split('').map(c => c + c).join('') : h, 16);
  return [((n >> 16) & 255) / 255, ((n >> 8) & 255) / 255, (n & 255) / 255];
}

export function computeAmbientLight(world) {
  if (!world.lightEnabled) return { r: 0, g: 0, b: 0, a: 0, label: 'ปิดแสง' };
  const intensity = Math.max(0, Math.min(1, Number(world.lightIntensity ?? 0.75)));

  if (world.lightMode === 'manual') {
    const [r, g, b] = hexToRgb01(world.manualColor);
    return { r, g, b, a: (world.manualOpacity ?? 0.35) * intensity, label: 'DM ตั้งเอง' };
  }

  if (world.lightMode === 'dungeon') {
    const presets = {
      dim:       { r: 0.06, g: 0.08, b: 0.14, a: 0.44, label: 'ดันเจี้ยนสลัว' },
      dark:      { r: 0.02, g: 0.03, b: 0.06, a: 0.72, label: 'ความมืดสนิท' },
      torch:     { r: 0.38, g: 0.18, b: 0.05, a: 0.32, label: 'แสงคบเพลิงอุ่น' },
      moonlight: { r: 0.08, g: 0.16, b: 0.36, a: 0.48, label: 'แสงจันทร์สีเงิน' }
    };
    const p = presets[world.dungeonPreset] || presets.dim;
    return { r: p.r, g: p.g, b: p.b, a: p.a * intensity, label: p.label };
  }

  // Auto by Time of Day (0..1440 mins)
  const mins = ((world.minutes % 1440) + 1440) % 1440;
  const h = mins / 60;
  // Keyframes: [hour, r, g, b, a]
  const keys = [
    [0,  0.03, 0.05, 0.16, 0.62], // Midnight
    [4,  0.04, 0.07, 0.20, 0.56], // Pre-dawn
    [5.5,0.28, 0.16, 0.26, 0.30], // Dawn purple-pink
    [7,  0.95, 0.58, 0.28, 0.16], // Sunrise warm gold
    [9,  0.98, 0.92, 0.80, 0.03], // Morning
    [12, 1.00, 1.00, 1.00, 0.00], // Noon crisp daylight
    [16, 0.98, 0.86, 0.66, 0.06], // Late afternoon
    [18, 0.88, 0.36, 0.16, 0.26], // Sunset amber-orange
    [19.5,0.16,0.12, 0.30, 0.46], // Dusk twilight
    [21, 0.04, 0.06, 0.18, 0.58], // Night
    [24, 0.03, 0.05, 0.16, 0.62]
  ];
  let k0 = keys[0], k1 = keys[keys.length - 1];
  for (let i = 0; i < keys.length - 1; i++) {
    if (h >= keys[i][0] && h <= keys[i + 1][0]) { k0 = keys[i]; k1 = keys[i + 1]; break; }
  }
  const t = (k1[0] - k0[0]) > 0 ? (h - k0[0]) / (k1[0] - k0[0]) : 0;
  let r = k0[1] + (k1[1] - k0[1]) * t;
  let g = k0[2] + (k1[2] - k0[2]) * t;
  let b = k0[3] + (k1[3] - k0[3]) * t;
  let a = k0[4] + (k1[4] - k0[4]) * t;

  // Blend Weather Tint
  const wObj = WEATHERS.find(w => w.id === world.weather) || WEATHERS[0];
  const [wr, wg, wb, wa] = wObj.tint;
  if (wa > 0) {
    const blend = wa / (a + wa + 0.001);
    r = r * (1 - blend) + wr * blend;
    g = g * (1 - blend) + wg * blend;
    b = b * (1 - blend) + wb * blend;
    a = Math.min(0.75, a + wa * 0.65);
  }

  const label = h < 5 ? 'กลางดึก' : h < 7.5 ? 'รุ่งสาง' : h < 11 ? 'เช้า' : h < 15.5 ? 'กลางวัน' : h < 18.5 ? 'ยามเย็น' : h < 20.5 ? 'พลบค่ำ' : 'กลางคืน';
  return { r, g, b, a: Math.min(0.8, a * intensity), label };
}

export function computeTemperature(world) {
  const s = SEASONS.find(x => x.id === world.season) || SEASONS[1];
  const w = WEATHERS.find(x => x.id === world.weather) || WEATHERS[0];
  const h = (((world.minutes % 1440) + 1440) % 1440) / 60;
  // Peak temp at 14:00, coolest at 04:00
  const diurnal = Math.round(Math.cos(((h - 14) / 24) * Math.PI * 2) * 5);
  return Math.round(s.baseTemp + w.tempDelta + diurnal);
}

export function formatTime(mins) {
  const m = ((Math.floor(mins) % 1440) + 1440) % 1440;
  const hh = String(Math.floor(m / 60)).padStart(2, '0');
  const mm = String(m % 60).padStart(2, '0');
  return `${hh}:${mm}`;
}

export async function applyAmbientLightingToScene(world) {
  if (!isInOBR) return;
  try {
    const ready = await OBR.scene.isReady();
    if (!ready) return;
    const effectId = `${NS}-ambient-light`;
    const light = computeAmbientLight(world);
    const locals = await OBR.scene.local.getItems([effectId]);

    if (light.a <= 0.005) {
      if (locals.length) await OBR.scene.local.deleteItems([effectId]);
      return;
    }

    const r = light.r.toFixed(3);
    const g = light.g.toFixed(3);
    const b = light.b.toFixed(3);
    const a = light.a.toFixed(3);

    const sksl = `
      uniform shader scene;
      half4 main(float2 coord) {
        half4 c = scene.eval(coord);
        half3 tint = half3(${r}, ${g}, ${b});
        half3 darkened = mix(c.rgb, c.rgb * (tint * 1.45 + half3(0.18)), ${a});
        half3 finalCol = mix(darkened, tint, ${a} * 0.42);
        return half4(finalCol, c.a);
      }
    `;

    if (typeof buildEffect === 'function') {
      if (locals.length) {
        await OBR.scene.local.updateItems([effectId], (items) => {
          for (const it of items) it.sksl = sksl;
        });
      } else {
        const eff = buildEffect()
          .id(effectId)
          .effectType('VIEWPORT')
          .layer('POST_PROCESS')
          .sksl(sksl)
          .locked(true)
          .disableHit(true)
          .build();
        await OBR.scene.local.addItems([eff]);
      }
    }
  } catch (err) {
    console.warn('applyAmbientLightingToScene:', err);
  }
}

// --- Character Sheet Importers (D&D Beyond JSON + Custom JSON + PDF Text/Form Extraction) ---
export function parseCharacterJson(rawText) {
  const obj = JSON.parse(rawText);
  // 1) Native Tactical Suite JSON
  if (obj && obj.abilities && obj.actions && obj.name) {
    return { ...createDefaultSheet(), ...obj, id: obj.id || `sheet-${Date.now()}` };
  }
  // 2) D&D Beyond Character API JSON (obj.data or root)
  const d = obj.data || obj;
  const sheet = createDefaultSheet(`sheet-${Date.now()}`, d.name || 'Imported Hero');
  if (d.avatarUrl || d.decorations?.avatarUrl) sheet.avatar = d.avatarUrl || d.decorations.avatarUrl;
  if (d.race?.fullName) sheet.race = d.race.fullName;
  if (Array.isArray(d.classes) && d.classes.length) {
    sheet.cls = d.classes.map(c => `${c.definition?.name || 'Class'} ${c.level || 1}`).join(' / ');
    sheet.level = d.classes.reduce((acc, c) => acc + (c.level || 0), 0) || 1;
    sheet.profBonus = Math.ceil(sheet.level / 4) + 1;
  }
  if (d.background?.definition?.name) sheet.background = d.background.definition.name;

  // Ability Scores (D&D Beyond IDs 1..6 = STR,DEX,CON,INT,WIS,CHA)
  const mapIds = { 1: 'STR', 2: 'DEX', 3: 'CON', 4: 'INT', 5: 'WIS', 6: 'CHA' };
  if (Array.isArray(d.stats)) {
    for (const s of d.stats) {
      const k = mapIds[s.id];
      if (k && s.value) sheet.abilities[k] = s.value;
    }
  }
  if (d.baseHitPoints) {
    const conBonus = abMod(sheet.abilities.CON) * sheet.level;
    sheet.maxHp = d.overrideHitPoints || (d.baseHitPoints + conBonus);
    sheet.hp = Math.max(0, sheet.maxHp - (d.removedHitPoints || 0));
  }
  if (Array.isArray(d.inventory)) {
    sheet.inventory = d.inventory.slice(0, 30).map(it => ({
      name: it.definition?.name || 'Item',
      qty: it.quantity || 1,
      weight: it.definition?.weight || 0
    }));
    const weapons = d.inventory.filter(it => it.definition?.filterType === 'Weapon' && it.equipped);
    if (weapons.length) {
      sheet.actions = weapons.map((w, idx) => {
        const dex = w.definition?.properties?.some(p => /finesse|range/i.test(p.name));
        const mod = abMod(dex ? Math.max(sheet.abilities.STR, sheet.abilities.DEX) : sheet.abilities.STR);
        return {
          id: `ddb-w-${idx}`,
          name: w.definition.name,
          category: 'attack',
          fav: idx < 3,
          icon: w.definition.attackType === 2 ? '🏹' : '⚔️',
          actionType: 'ACT',
          toHit: mod + sheet.profBonus,
          damage: `${w.definition.damage?.diceString || '1d6'}${mod >= 0 ? '+' + mod : mod}`,
          dmgType: w.definition.damageType || 'Physical',
          desc: 'นำเข้าจาก D&D Beyond'
        };
      });
    }
  }
  return sheet;
}

export async function parseCharacterPdf(file) {
  const pdfjs = await import('https://cdn.jsdelivr.net/npm/pdfjs-dist@4.6.82/build/pdf.min.mjs');
  pdfjs.GlobalWorkerOptions.workerSrc = 'https://cdn.jsdelivr.net/npm/pdfjs-dist@4.6.82/build/pdf.worker.min.mjs';
  const buf = await file.arrayBuffer();
  const pdf = await pdfjs.getDocument({ data: buf }).promise;

  const fields = {};
  let fullText = '';
  const maxPages = Math.min(pdf.numPages, 3);
  for (let p = 1; p <= maxPages; p++) {
    const page = await pdf.getPage(p);
    const annots = await page.getAnnotations();
    for (const a of annots) {
      if (a.fieldName && a.fieldValue !== undefined && a.fieldValue !== '') {
        fields[a.fieldName.toLowerCase()] = String(a.fieldValue).trim();
      }
    }
    const content = await page.getTextContent();
    fullText += ' ' + content.items.map(i => i.str).join(' ');
  }

  const pick = (...keys) => {
    for (const k of keys) {
      for (const fk of Object.keys(fields)) {
        if (fk === k || fk.includes(k)) return fields[fk];
      }
    }
    return '';
  };

  const sheet = createDefaultSheet(`sheet-${Date.now()}`, pick('charactername', 'charname', 'name') || file.name.replace(/\.pdf$/i, ''));
  const cls = pick('classlevel', 'class');
  if (cls) sheet.cls = cls;
  const race = pick('race', 'species');
  if (race) sheet.race = race;
  const bg = pick('background');
  if (bg) sheet.background = bg;

  const num = (v, fb) => { const m = String(v || '').match(/-?\d+/); return m ? parseInt(m[0], 10) : fb; };
  sheet.ac = num(pick('ac', 'armor'), sheet.ac);
  sheet.maxHp = num(pick('hpmax', 'maxhp', 'hitpointmax'), sheet.maxHp);
  sheet.hp = num(pick('hpcurrent', 'currenthp'), sheet.maxHp);
  sheet.speed = num(pick('speed'), sheet.speed);

  for (const ab of ['STR', 'DEX', 'CON', 'INT', 'WIS', 'CHA']) {
    const val = num(pick(ab.toLowerCase()), null);
    if (val && val >= 3 && val <= 30) sheet.abilities[ab] = val;
  }

  // Fallback regex from plain text if flattened PDF
  if (!Object.keys(fields).length && fullText.length > 20) {
    const acMatch = fullText.match(/ARMOR\s*CLASS\s*(\d{1,2})|\bAC\s*(\d{1,2})/i);
    if (acMatch) sheet.ac = parseInt(acMatch[1] || acMatch[2], 10);
    const hpMatch = fullText.match(/MAX\s*HP\s*(\d{1,3})|HIT\s*POINTS?\s*(\d{1,3})/i);
    if (hpMatch) { sheet.maxHp = parseInt(hpMatch[1] || hpMatch[2], 10); sheet.hp = sheet.maxHp; }
  }
  sheet.notes = `นำเข้าจาก PDF: ${file.name}\n(ตรวจสอบและปรับค่าเพิ่มเติมได้ในแท็บต่างๆ)`;
  return sheet;
}
