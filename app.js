// ========== Data ==========
const DATA = {
  shotSize: [
    { zh: '大远景', en: 'Extreme Wide Shot' },{ zh: '远景', en: 'Wide Shot' },{ zh: '全景', en: 'Full Shot' },
    { zh: '中全景', en: 'Medium Full Shot' },{ zh: '中景', en: 'Medium Shot' },{ zh: '中近景', en: 'Medium Close-up' },
    { zh: '近景', en: 'Close-up Shot' },{ zh: '特写', en: 'Close-up' },{ zh: '大特写', en: 'Extreme Close-up' },
    { zh: '过肩镜头', en: 'Over-the-Shoulder Shot' },{ zh: '主观镜头', en: 'POV Shot' },
  ],
  dof: [
    { zh: '浅景深', en: 'Shallow depth of field' },{ zh: '深景深', en: 'Deep depth of field' },
    { zh: '全景深', en: 'Pan focus' },{ zh: '背景虚化', en: 'Blurred background, bokeh' },
    { zh: '前景虚化', en: 'Blurred foreground' },{ zh: '焦点过渡', en: 'Rack focus' },
    { zh: '大光圈', en: 'Wide aperture, f/1.4' },{ zh: '小光圈', en: 'Narrow aperture, f/16' },
  ],
  lensEffect: [
    { zh: '长焦压缩', en: 'Telephoto compression' },{ zh: '广角畸变', en: 'Wide-angle distortion' },
    { zh: '鱼眼效果', en: 'Fisheye lens effect' },{ zh: '移轴效果', en: 'Tilt-shift effect' },
    { zh: '微距镜头', en: 'Macro lens' },{ zh: '柔焦效果', en: 'Soft focus' },
    { zh: '镜头光晕', en: 'Lens flare' },{ zh: '色散/色差', en: 'Chromatic aberration' },
    { zh: '暗角', en: 'Vignette' },{ zh: '星芒效果', en: 'Starburst effect' },
    { zh: '散景光斑', en: 'Bokeh balls' },{ zh: '变形宽银幕', en: 'Anamorphic lens' },
    { zh: '运动模糊', en: 'Motion blur' },{ zh: '倾斜对焦', en: 'Tilt focus, Lensbaby effect' },
  ],
  composition: [
    { zh: '三分法构图', en: 'Rule of thirds' },{ zh: '中心构图', en: 'Center composition' },
    { zh: '对称构图', en: 'Symmetrical composition' },{ zh: '对角线构图', en: 'Diagonal composition' },
    { zh: '引导线构图', en: 'Leading lines' },{ zh: '框架构图', en: 'Frame within a frame' },
    { zh: '黄金比例', en: 'Golden ratio' },{ zh: '黄金螺旋', en: 'Golden spiral' },
    { zh: '三角形构图', en: 'Triangle composition' },{ zh: '留白构图', en: 'Negative space' },
    { zh: '低角度/仰拍', en: 'Low angle shot' },{ zh: '高角度/俯拍', en: 'High angle shot' },
    { zh: '平视角度', en: 'Eye level shot' },{ zh: '荷兰角/倾斜', en: 'Dutch angle' },
    { zh: '鸟瞰/顶拍', en: "Bird's eye view" },
  ],
  cameraPosition: [
    { zh: '正面机位', en: 'Front angle' },{ zh: '侧面机位', en: 'Side angle' },
    { zh: '3/4机位', en: 'Three-quarter angle' },{ zh: '背面机位', en: 'Rear angle' },
    { zh: '高机位', en: 'High position' },{ zh: '低机位', en: 'Low position' },
    { zh: '平视机位', en: 'Eye-level position' },{ zh: '顶机位', en: 'Overhead / Top-down' },
    { zh: '地面机位', en: 'Ground-level position' },
  ],
};

const LIGHTING_DATA = [
  { zh: '伦勃朗光', en: 'Rembrandt lighting', desc: '主光源从侧上方45度照射，在面部非受光侧形成标志性的倒三角形光斑。明暗对比强烈，营造戏剧性氛围。' },
  { zh: '蝴蝶光', en: 'Butterfly lighting', desc: '主光源从正上方照射面部，在鼻子下方形成蝴蝶状阴影。光线均匀柔和，突出颧骨轮廓。' },
  { zh: '环形光', en: 'Loop lighting', desc: '主光源位于侧前方约30-45度，在鼻侧形成小环形阴影，不与脸颊阴影相连。兼顾立体感与柔和感。' },
  { zh: '分割光', en: 'Split lighting', desc: '光源从正侧面90度照射，将面部精确分为明暗两半。对比极为强烈，营造神秘、紧张的视觉效果。' },
  { zh: '顶光', en: 'Top lighting', desc: '光源从正上方垂直向下照射，在眼窝和鼻下形成深重阴影。营造压迫感或神圣感。' },
  { zh: '底光', en: 'Under lighting', desc: '光源从下方向上照射面部，制造反常的阴影方向。产生诡异、不安的视觉效果。' },
  { zh: '逆光/背光', en: 'Backlighting', desc: '主光源位于被摄体背后，在轮廓边缘形成光晕或剪影效果。营造梦幻、浪漫或神秘氛围。' },
  { zh: '侧逆光', en: 'Rim lighting', desc: '光源从侧后方照射，在被摄体边缘勾勒出明亮的轮廓线。将主体从背景中分离，增加空间层次。' },
  { zh: '柔光/散射光', en: 'Soft diffused light', desc: '通过柔光箱、反射板或自然阴天获得的均匀散射光。阴影边缘柔和过渡，画面整体柔和自然。' },
  { zh: '硬光/直射光', en: 'Hard direct light', desc: '未经散射的直接光源照射，产生边缘锐利的明确阴影。对比度高，质感强烈。' },
  { zh: '自然窗光', en: 'Natural window light', desc: '通过窗户进入室内的自然光线，柔和且有方向感。随时间变化色温和角度，光影自然过渡。' },
  { zh: '霓虹灯光', en: 'Neon lighting', desc: '霓虹灯或LED彩色灯光照射，通常呈现粉、蓝、紫等饱和色彩。色彩浓烈，光影交错。' },
  { zh: '烛光/火光', en: 'Candlelight / firelight', desc: '蜡烛或火焰作为光源，色温极暖（约1800K），光线微弱且摇曳不定。' },
  { zh: '月光', en: 'Moonlight', desc: '冷色调照明，通常偏蓝或银白色。光线微弱而均匀，整体呈现冷静清冽的调性。' },
  { zh: '丁达尔效应/体积光', en: 'Volumetric light / God rays', desc: '光线穿过烟雾、尘埃或树叶间隙形成可见的光束。具有强烈的空间感和纵深感。' },
];

const CAMERA_DATA = [
  { zh: '推镜头', en: 'Dolly in' },{ zh: '拉镜头', en: 'Dolly out' },
  { zh: '左摇', en: 'Pan left' },{ zh: '右摇', en: 'Pan right' },
  { zh: '上摇', en: 'Tilt up' },{ zh: '下摇', en: 'Tilt down' },
  { zh: '跟拍', en: 'Tracking shot' },{ zh: '升镜头', en: 'Crane up' },
  { zh: '降镜头', en: 'Crane down' },{ zh: '环绕', en: 'Orbiting shot' },
  { zh: '变焦推', en: 'Zoom in' },{ zh: '变焦拉', en: 'Zoom out' },
  { zh: '手持', en: 'Handheld' },{ zh: '稳定器', en: 'Gimbal / Steadicam' },
  { zh: '航拍', en: 'Aerial / Drone shot' },{ zh: '滑轨', en: 'Slider shot' },
  { zh: '摇臂', en: 'Jib shot' },{ zh: '甩镜', en: 'Whip pan' },
  { zh: '希区柯克变焦', en: 'Dolly zoom / Vertigo effect' },
  { zh: '固定镜头', en: 'Static shot' },
];

const LAYER_COLORS = [
  { bg: 'rgba(108,92,231,.5)', border: 'rgba(108,92,231,.7)', solid: '#6c5ce7' },
  { bg: 'rgba(0,206,201,.5)', border: 'rgba(0,206,201,.7)', solid: '#00cec9' },
  { bg: 'rgba(225,112,85,.5)', border: 'rgba(225,112,85,.7)', solid: '#e17055' },
  { bg: 'rgba(253,121,168,.5)', border: 'rgba(253,121,168,.7)', solid: '#fd79a8' },
  { bg: 'rgba(253,203,110,.5)', border: 'rgba(253,203,110,.7)', solid: '#fdcb6e' },
  { bg: 'rgba(85,239,196,.5)', border: 'rgba(85,239,196,.7)', solid: '#55efc4' },
  { bg: 'rgba(116,185,255,.5)', border: 'rgba(116,185,255,.7)', solid: '#74b9ff' },
  { bg: 'rgba(162,155,254,.5)', border: 'rgba(162,155,254,.7)', solid: '#a29bfe' },
];
const COLOR_NAMES = ['紫色', '青色', '橙色', '粉色', '黄色', '薄荷色', '蓝色', '薰衣草色'];

const ANN_TARGETS = [
  { id: 'customContent', label: '1.自定义', color: '#74b9ff' },
  { id: 'actionInput',   label: '9.动作',   color: '#55efc4' },
  { id: 'sceneContent',  label: '10.画面',  color: '#e17055' },
  { id: 'extraContent',  label: '11.附加',  color: '#fd79a8' },
];
const ANN_TARGET_NAMES = { customContent: '自定义内容', actionInput: '人物动作', sceneContent: '画面内容', extraContent: '附加项' };

// Storyboard cell field config
const SB_FIELDS = {
  shotSize:       { label: '景别', data: DATA.shotSize, type: 'tags' },
  cameraPosition: { label: '机位', data: DATA.cameraPosition, type: 'tags' },
  dof:            { label: '景深', data: DATA.dof, type: 'tags' },
  lighting:       { label: '灯光', data: LIGHTING_DATA, type: 'tags' },
  composition:    { label: '构图', data: DATA.composition, type: 'tags' },
  cameraMove:     { label: '运镜', data: CAMERA_DATA, type: 'tags' },
};

// ========== State ==========
let currentMode = 'image';
const selected = { shotSize: new Set(), cameraPosition: new Set(), dof: new Set(), lighting: new Set(), lensEffect: new Set(), composition: new Set() };
const DEPTH_DEFAULTS = ['前景', '中景', '后景'];
const DEPTH_EN = { '前景': 'Foreground', '中景': 'Midground', '后景': 'Background' };

let layers = [
  { name: '图片1', cells: new Set(), desc: '', depth: '前景', action: '' },
  { name: '图片2', cells: new Set(), desc: '', depth: '中景', action: '' },
  { name: '图片3', cells: new Set(), desc: '', depth: '后景', action: '' },
];
let activeLayerIdx = 0, currentRatio = '16:9', isDragging = false, dragMode = null;
let referenceMode = false, savedDirHandle = null, lastSavedName = null;
let promptHistory = [];
const HISTORY_KEY = 'prompt-tool-history';

// Storyboard now syncs from promptHistory — no separate sbRows

// ========== Init ==========
function init() {
  for (const [key, items] of Object.entries(DATA)) {
    const container = document.getElementById(key);
    if (!container) continue;
    items.forEach((item, i) => {
      const btn = document.createElement('button');
      btn.className = 'tag'; btn.textContent = item.zh;
      btn.dataset.group = key; btn.dataset.index = i;
      btn.addEventListener('click', () => toggleTag(btn, key, i));
      container.appendChild(btn);
    });
  }

  const lightContainer = document.getElementById('lighting');
  LIGHTING_DATA.forEach((item, i) => {
    const btn = document.createElement('button');
    btn.className = 'tag'; btn.textContent = item.zh;
    btn.addEventListener('click', () => {
      if (selected.lighting.has(i)) { selected.lighting.delete(i); btn.classList.remove('active'); }
      else { selected.lighting.add(i); btn.classList.add('active'); }
      generate();
    });
    btn.addEventListener('contextmenu', (e) => { e.preventDefault(); showLightTooltip(e, i); });
    lightContainer.appendChild(btn);
  });

  const savedCustom = localStorage.getItem('prompt-tool-custom');
  const savedExtra = localStorage.getItem('prompt-tool-extra');
  if (savedCustom) document.getElementById('customContent').value = savedCustom;
  if (savedExtra) document.getElementById('extraContent').value = savedExtra;

  document.getElementById('customContent').addEventListener('input', () => {
    localStorage.setItem('prompt-tool-custom', document.getElementById('customContent').value); generate();
  });
  document.getElementById('sceneContent').addEventListener('input', generate);
  document.getElementById('extraContent').addEventListener('input', () => {
    localStorage.setItem('prompt-tool-extra', document.getElementById('extraContent').value); generate();
  });

  renderLayerTabs(); renderActionTabs(); initGrid(); loadHistory(); initScriptAnnotation();
  initEditableOutput();

  document.getElementById('actionInput').addEventListener('input', () => { saveCurrentAction(); generate(); });

  const tabsEl = document.getElementById('layerTabs');
  tabsEl.addEventListener('contextmenu', (e) => {
    const tab = e.target.closest('.layer-tab');
    if (tab && tab.dataset.layerIdx != null) showCtxMenu(e, Number(tab.dataset.layerIdx));
  });
  let clickTimer = null, lastClickIdx = -1;
  tabsEl.addEventListener('click', (e) => {
    const tab = e.target.closest('.layer-tab');
    if (!tab || tab.dataset.layerIdx == null) return;
    if (e.target.classList.contains('remove-layer')) return;
    const idx = Number(tab.dataset.layerIdx);
    if (clickTimer && lastClickIdx === idx) { clearTimeout(clickTimer); clickTimer = null; lastClickIdx = -1; openModal(idx); }
    else { if (clickTimer) clearTimeout(clickTimer); lastClickIdx = idx; clickTimer = setTimeout(() => { clickTimer = null; lastClickIdx = -1; selectLayer(idx); }, 250); }
  });

  // Close popups
  document.addEventListener('click', (e) => {
    if (!e.target.closest('.light-tooltip')) hideLightTooltip();
    if (!e.target.closest('.ctx-menu')) hideCtxMenu();
    if (!e.target.closest('.sb-cell-popup') && !e.target.closest('.sb-cell-click')) hideSbPopup();
    if (!e.target.closest('.sb-text-popup') && !e.target.closest('.sb-cell-click')) hideSbTextPopup();
  });
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') { hideCtxMenu(); hideSbPopup(); hideSbTextPopup(); if (document.getElementById('layerModal').classList.contains('open')) closeModal(); }
  });
  document.addEventListener('click', (e) => { if (e.target.id === 'layerModal') closeModal(); });

  renderSbTable();
  generate();
}

// ========== Mode ==========
function setMode(mode) {
  currentMode = mode;
  document.body.classList.toggle('video-mode', mode === 'video');
  document.querySelectorAll('.mode-btn').forEach(b => b.classList.remove('active'));
  document.querySelector(`.mode-btn[onclick="setMode('${mode}')"]`).classList.add('active');
}

// ========== Layer Tabs (Image mode) ==========
function renderLayerTabs() {
  const container = document.getElementById('layerTabs'); container.innerHTML = '';
  layers.forEach((layer, idx) => {
    const tab = document.createElement('div');
    tab.className = 'layer-tab' + (idx === activeLayerIdx ? ' active' : '');
    const color = LAYER_COLORS[idx % LAYER_COLORS.length];
    tab.style.borderColor = idx === activeLayerIdx ? color.solid : '';
    const dot = document.createElement('span'); dot.className = 'dot'; dot.style.background = color.solid; tab.appendChild(dot);
    const label = document.createElement('span'); label.textContent = layer.desc ? layer.name + ':' + layer.desc : layer.name; tab.appendChild(label);
    if (layer.depth) { const badge = document.createElement('span'); badge.className = 'depth-badge'; badge.textContent = layer.depth; tab.appendChild(badge); }
    if (layers.length > 1) {
      const rm = document.createElement('span'); rm.className = 'remove-layer'; rm.textContent = '\u00d7';
      rm.addEventListener('click', (e) => { e.stopPropagation(); removeLayer(idx); }); tab.appendChild(rm);
    }
    tab.dataset.layerIdx = idx; container.appendChild(tab);
  });
  const addBtn = document.createElement('button'); addBtn.className = 'add-layer-btn'; addBtn.textContent = '+'; addBtn.title = '添加图片';
  addBtn.addEventListener('click', addLayer); container.appendChild(addBtn);
  if (document.getElementById('actionTabs')) { if (activeActionIdx >= layers.length) activeActionIdx = layers.length - 1; renderActionTabs(); }
}
function selectLayer(idx) { activeLayerIdx = idx; renderLayerTabs(); renderGridColors(); updateGridStatus(); }
function addLayer() {
  const usedNums = new Set(layers.map(l => { const m = l.name.match(/^图片(\d+)$/); return m ? parseInt(m[1]) : 0; }));
  let num = 1; while (usedNums.has(num)) num++;
  const d = layers.length < DEPTH_DEFAULTS.length ? DEPTH_DEFAULTS[layers.length] : null;
  layers.push({ name: '图片' + num, cells: new Set(), desc: '', depth: d, action: '' });
  activeLayerIdx = layers.length - 1; renderLayerTabs(); renderGridColors(); updateGridStatus(); generate();
}
function removeLayer(idx) { layers.splice(idx, 1); if (activeLayerIdx >= layers.length) activeLayerIdx = layers.length - 1; renderLayerTabs(); renderGridColors(); updateGridStatus(); generate(); }

// ========== Action Tabs ==========
let activeActionIdx = 0;
function renderActionTabs() {
  const container = document.getElementById('actionTabs'); container.innerHTML = '';
  layers.forEach((layer, idx) => {
    const tab = document.createElement('div');
    tab.className = 'layer-tab' + (idx === activeActionIdx ? ' active' : '');
    const color = LAYER_COLORS[idx % LAYER_COLORS.length];
    tab.style.borderColor = idx === activeActionIdx ? color.solid : '';
    const dot = document.createElement('span'); dot.className = 'dot'; dot.style.background = color.solid; tab.appendChild(dot);
    const label = document.createElement('span'); label.textContent = layer.desc ? layer.name + ':' + layer.desc : layer.name; tab.appendChild(label);
    tab.addEventListener('click', () => selectActionTab(idx)); container.appendChild(tab);
  });
  updateActionInput();
}
function selectActionTab(idx) { saveCurrentAction(); activeActionIdx = idx; renderActionTabs(); }
function saveCurrentAction() { if (activeActionIdx < layers.length) layers[activeActionIdx].action = document.getElementById('actionInput').value; }
function updateActionInput() {
  const input = document.getElementById('actionInput');
  if (activeActionIdx < layers.length) { const layer = layers[activeActionIdx]; input.value = layer.action; input.placeholder = (layer.desc || layer.name) + '的动作：如走路、转身、挥手…'; }
}

// ========== Grid ==========
function initGrid() {
  const grid = document.getElementById('frameGrid'); grid.innerHTML = '';
  for (let r = 0; r < 4; r++) for (let c = 0; c < 7; c++) {
    const cell = document.createElement('div'); cell.className = 'grid-cell'; const key = r + '-' + c; cell.dataset.key = key;
    cell.addEventListener('mousedown', (e) => { e.preventDefault(); isDragging = true; dragMode = layers[activeLayerIdx].cells.has(key) ? 'deselect' : 'select'; applyCell(key); });
    cell.addEventListener('mouseenter', () => { if (isDragging) applyCell(key); });
    cell.addEventListener('touchstart', (e) => { e.preventDefault(); isDragging = true; dragMode = layers[activeLayerIdx].cells.has(key) ? 'deselect' : 'select'; applyCell(key); });
    grid.appendChild(cell);
  }
  document.addEventListener('mouseup', () => { isDragging = false; });
  document.addEventListener('touchend', () => { isDragging = false; });
  grid.addEventListener('touchmove', (e) => { if (!isDragging) return; const t = e.touches[0]; const el = document.elementFromPoint(t.clientX, t.clientY); if (el && el.classList.contains('grid-cell')) applyCell(el.dataset.key); });
  renderGridColors();
}
function applyCell(key) { const c = layers[activeLayerIdx].cells; dragMode === 'select' ? c.add(key) : c.delete(key); renderGridColors(); updateGridStatus(); generate(); }
function renderGridColors() {
  document.querySelectorAll('.grid-cell').forEach(cell => {
    const key = cell.dataset.key; let ownerIdx = -1;
    for (let i = 0; i < layers.length; i++) if (i !== activeLayerIdx && layers[i].cells.has(key)) ownerIdx = i;
    if (layers[activeLayerIdx].cells.has(key)) ownerIdx = activeLayerIdx;
    if (ownerIdx >= 0) { const c = LAYER_COLORS[ownerIdx % LAYER_COLORS.length]; cell.style.background = c.bg; cell.style.boxShadow = 'inset 0 0 0 1px ' + c.border; }
    else { cell.style.background = ''; cell.style.boxShadow = ''; }
  });
}
function setRatio(ratio) {
  currentRatio = ratio; const grid = document.getElementById('frameGrid');
  grid.classList.remove('ratio-16-9', 'ratio-21-9'); grid.classList.add(ratio === '16:9' ? 'ratio-16-9' : 'ratio-21-9');
  document.querySelectorAll('.ratio-btn').forEach(b => b.classList.remove('active'));
  document.querySelector(`.ratio-btn[onclick="setRatio('${ratio}')"]`).classList.add('active'); generate();
}
function clearCurrentLayer() { layers[activeLayerIdx].cells.clear(); renderGridColors(); updateGridStatus(); generate(); }
function clearAllLayers() { layers.forEach(l => l.cells.clear()); renderGridColors(); updateGridStatus(); generate(); }
function updateGridStatus() { const el = document.getElementById('gridStatus'), cur = layers[activeLayerIdx], total = layers.reduce((s, l) => s + l.cells.size, 0); el.textContent = total === 0 ? '未选择' : cur.name + ': ' + cur.cells.size + '格 | 总计: ' + total + '格'; }

// ========== Reference Mode ==========
function toggleRefMode() {
  referenceMode = document.getElementById('refModeToggle').checked;
  document.getElementById('refModeStatus').textContent = referenceMode ? '开' : '关';
  document.getElementById('refModeStatus').style.opacity = referenceMode ? '1' : '.5';
  document.getElementById('refModeStatus').style.color = referenceMode ? 'var(--accent)' : 'var(--text2)';
  generate();
}
function getGridImageNumber() { return layers.length + 1; }
function renderGridToCanvas() {
  const cols = 7, rows = 4, cellW = 80, cellH = 60, gap = 4, pad = 6;
  const w = pad * 2 + cols * cellW + (cols - 1) * gap, h = pad * 2 + rows * cellH + (rows - 1) * gap;
  const canvas = document.createElement('canvas'); canvas.width = w; canvas.height = h;
  const ctx = canvas.getContext('2d'); ctx.fillStyle = '#24243a'; ctx.fillRect(0, 0, w, h);
  for (let r = 0; r < rows; r++) for (let c = 0; c < cols; c++) {
    const key = r + '-' + c, x = pad + c * (cellW + gap), y = pad + r * (cellH + gap); let ownerIdx = -1;
    for (let i = 0; i < layers.length; i++) if (layers[i].cells.has(key)) ownerIdx = i;
    if (ownerIdx >= 0) { ctx.fillStyle = LAYER_COLORS[ownerIdx % LAYER_COLORS.length].solid; ctx.globalAlpha = 0.7; }
    else { ctx.fillStyle = 'rgba(255,255,255,0.06)'; ctx.globalAlpha = 1; }
    ctx.beginPath(); ctx.roundRect(x, y, cellW, cellH, 3); ctx.fill(); ctx.globalAlpha = 1;
  }
  return canvas;
}
function buildGridFileName() {
  const num = getGridImageNumber(); const descs = layers.map(l => l.desc.trim()).filter(Boolean); const actions = layers.map(l => l.action.trim()).filter(Boolean);
  const parts = [descs.length ? descs.join('+') : '', actions.length ? actions.join('_') : ''].filter(Boolean);
  return ('图片' + num + '_' + (parts.length ? parts.join('_') : '构图')).replace(/[\\/:*?"<>|]/g, '');
}
async function saveGridImage() {
  const canvas = renderGridToCanvas(); const blob = await new Promise(r => canvas.toBlob(r, 'image/png')); const baseName = buildGridFileName();
  try {
    if (!savedDirHandle) savedDirHandle = await window.showDirectoryPicker({ mode: 'readwrite' });
    let finalName = baseName + '.png';
    try { await savedDirHandle.getFileHandle(finalName); const choice = confirm('文件 "' + finalName + '" 已存在。\n\n确定 = 替换\n取消 = 保留两者（自动加批号）'); if (!choice) { let batch = 2; while (true) { const tryName = baseName + '（' + batch + '）.png'; try { await savedDirHandle.getFileHandle(tryName); batch++; } catch { finalName = tryName; break; } } } } catch {}
    const fh = await savedDirHandle.getFileHandle(finalName, { create: true }); const wr = await fh.createWritable(); await wr.write(blob); await wr.close(); lastSavedName = finalName;
  } catch (e) { if (e.name !== 'AbortError') { const url = URL.createObjectURL(blob); const a = document.createElement('a'); a.href = url; a.download = baseName + '.png'; a.click(); URL.revokeObjectURL(url); } }
}

// ========== Tooltips / Menus ==========
function showLightTooltip(e, idx) {
  const tip = document.getElementById('lightTooltip'), item = LIGHTING_DATA[idx];
  document.getElementById('lightTooltipTitle').textContent = item.zh + ' / ' + item.en;
  document.getElementById('lightTooltipDesc').textContent = item.desc; tip.classList.add('open');
  let x = e.clientX + 8, y = e.clientY + 8;
  requestAnimationFrame(() => { const r = tip.getBoundingClientRect(); if (x + r.width > window.innerWidth) x = window.innerWidth - r.width - 8; if (y + r.height > window.innerHeight) y = window.innerHeight - r.height - 8; tip.style.left = x + 'px'; tip.style.top = y + 'px'; });
}
function hideLightTooltip() { document.getElementById('lightTooltip').classList.remove('open'); }

function showCtxMenu(e, idx) {
  e.preventDefault(); const menu = document.getElementById('ctxMenu'); menu.innerHTML = '';
  const others = layers.map((_, i) => i).filter(i => i !== idx); if (!others.length) return;
  const g1 = document.createElement('div'); g1.className = 'ctx-group'; g1.textContent = '交换景层'; menu.appendChild(g1);
  others.forEach(ti => { const item = createCtxItem(ti); item.addEventListener('click', () => { swapDepth(idx, ti); hideCtxMenu(); }); menu.appendChild(item); });
  const sep = document.createElement('div'); sep.className = 'ctx-sep'; menu.appendChild(sep);
  const g2 = document.createElement('div'); g2.className = 'ctx-group'; g2.textContent = '交换画面构成'; menu.appendChild(g2);
  others.forEach(ti => { const item = createCtxItem(ti); item.addEventListener('click', () => { swapCells(idx, ti); hideCtxMenu(); }); menu.appendChild(item); });
  menu.classList.add('open'); let x = e.clientX, y = e.clientY;
  requestAnimationFrame(() => { const r = menu.getBoundingClientRect(); if (x + r.width > window.innerWidth) x = window.innerWidth - r.width - 8; if (y + r.height > window.innerHeight) y = window.innerHeight - r.height - 8; menu.style.left = x + 'px'; menu.style.top = y + 'px'; });
}
function createCtxItem(ti) {
  const item = document.createElement('div'); item.className = 'ctx-item';
  const dot = document.createElement('span'); dot.className = 'swap-dot'; dot.style.background = LAYER_COLORS[ti % LAYER_COLORS.length].solid; item.appendChild(dot);
  item.appendChild(document.createTextNode('↔ ' + (layers[ti].desc ? layers[ti].name + ':' + layers[ti].desc : layers[ti].name))); return item;
}
function hideCtxMenu() { document.getElementById('ctxMenu').classList.remove('open'); }
function swapDepth(a, b) { const t = layers[a].depth; layers[a].depth = layers[b].depth; layers[b].depth = t; renderLayerTabs(); generate(); }
function swapCells(a, b) { const t = layers[a].cells; layers[a].cells = layers[b].cells; layers[b].cells = t; renderLayerTabs(); renderGridColors(); generate(); }

// ========== Modal ==========
let modalLayerIdx = -1, modalDepth = null;
function openModal(idx) {
  modalLayerIdx = idx; const layer = layers[idx], color = LAYER_COLORS[idx % LAYER_COLORS.length];
  document.getElementById('modalDot').style.background = color.solid;
  document.getElementById('modalTitleText').textContent = layer.name + ' 设置';
  document.getElementById('modalDesc').value = layer.desc || ''; modalDepth = layer.depth;
  document.querySelectorAll('#depthOptions .depth-btn').forEach(btn => btn.classList.toggle('active', btn.dataset.depth === modalDepth));
  document.getElementById('layerModal').classList.add('open'); document.getElementById('modalDesc').focus();
}
function closeModal() { document.getElementById('layerModal').classList.remove('open'); modalLayerIdx = -1; }
function setModalDepth(d) { modalDepth = d; document.querySelectorAll('#depthOptions .depth-btn').forEach(btn => btn.classList.toggle('active', btn.dataset.depth === d)); }
function clearModalDepth() { modalDepth = null; document.querySelectorAll('#depthOptions .depth-btn').forEach(btn => btn.classList.remove('active')); }
function saveModal() { if (modalLayerIdx < 0) return; layers[modalLayerIdx].desc = document.getElementById('modalDesc').value.trim(); layers[modalLayerIdx].depth = modalDepth; closeModal(); renderLayerTabs(); generate(); }

// ========== Grid to Prompt ==========
function cellsToPosition(cellSet) {
  if (cellSet.size === 0) return null;
  const cells = [...cellSet].map(k => { const [r,c] = k.split('-').map(Number); return {r, c}; });
  const avgC = cells.reduce((s, c) => s + c.c, 0) / cells.length, avgR = cells.reduce((s, c) => s + c.r, 0) / cells.length;
  let hZh, hEn; if (avgC < 1.5) { hZh = '左侧'; hEn = 'left'; } else if (avgC < 2.5) { hZh = '中偏左'; hEn = 'center-left'; } else if (avgC < 4.5) { hZh = '中部'; hEn = 'center'; } else if (avgC < 5.5) { hZh = '中偏右'; hEn = 'center-right'; } else { hZh = '右侧'; hEn = 'right'; }
  let vZh, vEn; if (avgR < 0.8) { vZh = '顶部'; vEn = 'top'; } else if (avgR < 1.5) { vZh = '上方'; vEn = 'upper'; } else if (avgR < 2.5) { vZh = '中部'; vEn = 'middle'; } else if (avgR < 3.2) { vZh = '下方'; vEn = 'lower'; } else { vZh = '底部'; vEn = 'bottom'; }
  let posZh, posEn;
  if (hZh === '中部' && vZh === '中部') { posZh = '画面中央'; posEn = 'the center of the frame'; }
  else if (hZh === '中部') { posZh = '画面' + vZh; posEn = 'the ' + vEn + ' center of the frame'; }
  else if (vZh === '中部') { posZh = '画面' + hZh; posEn = 'the ' + hEn + ' of the frame'; }
  else { posZh = '画面' + vZh + hZh; posEn = 'the ' + vEn + '-' + hEn + ' of the frame'; }
  return { posZh, posEn, pct: Math.round(cellSet.size / 28 * 100) };
}
function gridToPrompt() {
  const pZh = [], pEn = [], gridImgNum = getGridImageNumber();
  layers.forEach((layer, idx) => {
    const pos = cellsToPosition(layer.cells); if (!pos) return;
    const nZh = layer.desc ? layer.name + '中的' + layer.desc : layer.name;
    const nEn = layer.desc ? layer.desc + ' (' + layer.name + ')' : layer.name;
    const colorName = COLOR_NAMES[idx % COLOR_NAMES.length];
    const refTag = referenceMode ? '（图片' + gridImgNum + '中的' + colorName + '区域）' : '';
    const refTagEn = referenceMode ? ' (the ' + colorName + ' area in Image ' + gridImgNum + ')' : '';
    if (layer.depth) { pZh.push(layer.depth + refTag + '是' + nZh + '，位于' + pos.posZh + '（占' + pos.pct + '%）'); pEn.push(DEPTH_EN[layer.depth] + refTagEn + ' is ' + nEn + ', in ' + pos.posEn + ' (' + pos.pct + '%)'); }
    else { pZh.push(nZh + refTag + '位于' + pos.posZh + '（占' + pos.pct + '%）'); pEn.push(nEn + refTagEn + ' in ' + pos.posEn + ' (' + pos.pct + '%)'); }
  });
  return pZh.length ? { zh: pZh.join('，'), en: pEn.join(', ') } : null;
}

// ========== Tags ==========
function toggleTag(btn, group, index) {
  selected[group].has(index) ? (selected[group].delete(index), btn.classList.remove('active')) : (selected[group].add(index), btn.classList.add('active'));
  generate();
}

// ========== Generate (Image mode) ==========
let lastFullZh = '', lastFullEn = '';
function generate() {
  const custom = document.getElementById('customContent').value.trim(), scene = document.getElementById('sceneContent').value.trim();
  const extra = document.getElementById('extraContent').value.trim();
  // Middle parts (sections 2-9)
  const midZh = [], midEn = [];
  if (selected.shotSize.size) { midZh.push([...selected.shotSize].map(i => DATA.shotSize[i].zh).join('，')); midEn.push([...selected.shotSize].map(i => DATA.shotSize[i].en).join(', ')); }
  if (selected.cameraPosition.size) { midZh.push([...selected.cameraPosition].map(i => DATA.cameraPosition[i].zh).join('，')); midEn.push([...selected.cameraPosition].map(i => DATA.cameraPosition[i].en).join(', ')); }
  if (selected.dof.size) { midZh.push([...selected.dof].map(i => DATA.dof[i].zh).join('，')); midEn.push([...selected.dof].map(i => DATA.dof[i].en).join(', ')); }
  if (selected.lighting.size) { midZh.push([...selected.lighting].map(i => LIGHTING_DATA[i].zh + '：' + LIGHTING_DATA[i].desc).join('；')); midEn.push([...selected.lighting].map(i => LIGHTING_DATA[i].en + ': ' + LIGHTING_DATA[i].desc).join('; ')); }
  if (selected.lensEffect.size) { midZh.push([...selected.lensEffect].map(i => DATA.lensEffect[i].zh).join('，')); midEn.push([...selected.lensEffect].map(i => DATA.lensEffect[i].en).join(', ')); }
  if (selected.composition.size) { midZh.push([...selected.composition].map(i => DATA.composition[i].zh).join('，')); midEn.push([...selected.composition].map(i => DATA.composition[i].en).join(', ')); }
  const gp = gridToPrompt(); if (gp) { midZh.push(gp.zh); midEn.push(gp.en); }
  const actionParts = [];
  layers.forEach((layer) => { if (!layer.action.trim()) return; actionParts.push((layer.desc || layer.name) + layer.action.trim()); });
  if (actionParts.length) { midZh.push(actionParts.join('，')); midEn.push(actionParts.join(', ')); }
  if (scene) { midZh.push(scene); midEn.push(scene); }
  // Full text (for copy/history)
  const fullZh = [], fullEn = [];
  if (custom) { fullZh.push(custom); fullEn.push(custom); }
  fullZh.push(...midZh); fullEn.push(...midEn);
  if (extra) { fullZh.push(extra); fullEn.push(extra); }
  lastFullZh = fullZh.join('，'); lastFullEn = fullEn.join(', ');
  // Display (tags for custom/extra)
  const outZh = document.getElementById('outputZh'), outEn = document.getElementById('outputEn');
  const hasAny = custom || midZh.length || extra;
  if (!hasAny) { outZh.innerHTML = '<span class="empty">选择参数后自动生成…</span>'; outEn.innerHTML = '<span class="empty">Auto-generated after selection…</span>'; return; }
  outZh.innerHTML = ''; outEn.innerHTML = '';
  const sep = '，', sepEn = ', ';
  // Build display parts list then join with separator
  const dZh = [], dEn = [];
  if (custom) { dZh.push({ tag: '[自定义]' }); dEn.push({ tag: '[Custom]' }); }
  if (midZh.length) { dZh.push({ text: midZh.join(sep) }); dEn.push({ text: midEn.join(sepEn) }); }
  if (extra) { dZh.push({ tag: '[附加]' }); dEn.push({ tag: '[Extra]' }); }
  dZh.forEach((item, i) => {
    if (i > 0) outZh.appendChild(document.createTextNode(sep));
    if (item.tag) { const t = document.createElement('span'); t.className = 'prompt-tag'; t.contentEditable = 'false'; t.textContent = item.tag; outZh.appendChild(t); }
    else outZh.appendChild(document.createTextNode(item.text));
  });
  dEn.forEach((item, i) => {
    if (i > 0) outEn.appendChild(document.createTextNode(sepEn));
    if (item.tag) { const t = document.createElement('span'); t.className = 'prompt-tag'; t.contentEditable = 'false'; t.textContent = item.tag; outEn.appendChild(t); }
    else outEn.appendChild(document.createTextNode(item.text));
  });
}

// ========== Editable Output ==========
function initEditableOutput() {
  ['outputZh', 'outputEn'].forEach(id => {
    const el = document.getElementById(id);
    el.contentEditable = 'true';
    el.addEventListener('input', () => {
      // Rebuild full text: replace tag text with actual content
      let text = '';
      el.childNodes.forEach(node => {
        if (node.nodeType === 3) { text += node.textContent; }
        else if (node.classList && node.classList.contains('prompt-tag')) {
          const tagText = node.textContent;
          if (tagText === '[自定义]' || tagText === '[Custom]') text += document.getElementById('customContent').value.trim();
          else if (tagText === '[附加]' || tagText === '[Extra]') text += document.getElementById('extraContent').value.trim();
          else text += tagText;
        } else { text += node.textContent; }
      });
      if (id === 'outputZh') lastFullZh = text.trim();
      else lastFullEn = text.trim();
    });
  });
}

// ========== Copy + History ==========
function copyPrompt(lang) {
  const text = lang === 'zh' ? lastFullZh : lastFullEn;
  if (!text) return;
  const el = lang === 'zh' ? document.getElementById('outputZh') : document.getElementById('outputEn');
  saveHistory(lang); if (referenceMode) saveGridImage();
  // Clear sections 2-9 after copy
  for (const key of ['shotSize', 'cameraPosition', 'dof', 'lighting', 'lensEffect', 'composition']) selected[key].clear();
  if (selected.cameraMove) selected.cameraMove.clear();
  document.querySelectorAll('#shotSize .tag, #cameraPosition .tag, #dof .tag, #lighting .tag, #lensEffect .tag, #composition .tag, #cameraMove .tag').forEach(t => t.classList.remove('active'));
  layers.forEach(l => { l.action = ''; });
  if (activeActionIdx < layers.length) document.getElementById('actionInput').value = '';
  document.getElementById('sceneContent').value = '';
  generate();
  const btn = el.parentElement.querySelector('.copy-btn');
  navigator.clipboard.writeText(text).then(() => {
    btn.classList.add('copied');
    btn.innerHTML = `<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round"><polyline points="20 6 9 17 4 12"/></svg>${lang === 'zh' ? '已复制' : 'Copied'}`;
    setTimeout(() => { btn.classList.remove('copied'); btn.innerHTML = `<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round"><rect x="9" y="9" width="13" height="13" rx="2"/><path d="M5 15H4a2 2 0 01-2-2V4a2 2 0 012-2h9a2 2 0 012 2v1"/></svg>${lang === 'zh' ? '复制' : 'Copy'}`; }, 1500);
  }).catch(() => {});
}

// ========== History ==========
function saveHistory(lang) {
  const entry = {
    time: new Date().toISOString(), lang,
    zh: lastFullZh,
    en: lastFullEn,
    state: {
      custom: document.getElementById('customContent').value,
      scene: document.getElementById('sceneContent').value,
      extra: document.getElementById('extraContent').value,
      selected: { shotSize: [...selected.shotSize], cameraPosition: [...selected.cameraPosition], dof: [...selected.dof], lighting: [...selected.lighting], lensEffect: [...selected.lensEffect], composition: [...selected.composition] },
      layers: layers.map(l => ({ name: l.name, cells: [...l.cells], desc: l.desc, depth: l.depth, action: l.action })),
      ratio: currentRatio,
    }
  };
  promptHistory.unshift(entry); localStorage.setItem(HISTORY_KEY, JSON.stringify(promptHistory)); renderHistory(); renderSbTable();
}
function loadHistory() { try { promptHistory = JSON.parse(localStorage.getItem(HISTORY_KEY)) || []; } catch { promptHistory = []; } renderHistory(); }
function renderHistory() {
  const list = document.getElementById('historyList'), footer = document.getElementById('historyFooter');
  if (promptHistory.length === 0) { list.innerHTML = '<div class="history-empty">暂无记录，复制 prompt 后自动保存</div>'; footer.style.display = 'none'; return; }
  footer.style.display = ''; list.innerHTML = '';
  promptHistory.forEach((entry, idx) => {
    const item = document.createElement('div'); item.className = 'history-item';
    const time = document.createElement('div'); time.className = 'history-time'; const d = new Date(entry.time);
    const num = document.createElement('span'); num.className = 'history-num'; num.textContent = '#' + (promptHistory.length - idx); time.appendChild(num);
    time.appendChild(document.createTextNode(d.toLocaleDateString('zh-CN') + ' ' + d.toLocaleTimeString('zh-CN', { hour: '2-digit', minute: '2-digit', second: '2-digit' }))); item.appendChild(time);
    const langBadge = document.createElement('div'); langBadge.className = 'history-lang'; langBadge.textContent = entry.lang === 'zh' ? '中文' : 'English'; item.appendChild(langBadge);
    const preview = document.createElement('div'); preview.className = 'history-preview'; preview.textContent = entry.lang === 'zh' ? entry.zh : entry.en; item.appendChild(preview);
    const del = document.createElement('button'); del.className = 'history-delete'; del.textContent = '\u00d7';
    del.addEventListener('click', (e) => { e.stopPropagation(); deleteHistory(idx); }); item.appendChild(del);
    item.addEventListener('click', () => { restoreFromHistory(entry); item.classList.add('copied-flash'); setTimeout(() => item.classList.remove('copied-flash'), 1000); });
    list.appendChild(item);
  });
}
function restoreFromHistory(entry) {
  if (!entry.state) {
    // Old history without state — just copy text
    navigator.clipboard.writeText(entry.lang === 'zh' ? entry.zh : entry.en).catch(() => {});
    return;
  }
  const s = entry.state;
  // Restore text fields
  if (s.custom != null) { document.getElementById('customContent').value = s.custom; localStorage.setItem('prompt-tool-custom', s.custom); }
  if (s.scene != null) document.getElementById('sceneContent').value = s.scene;
  if (s.extra != null) { document.getElementById('extraContent').value = s.extra; localStorage.setItem('prompt-tool-extra', s.extra); }
  // Restore tag selections
  if (s.selected) {
    for (const key of ['shotSize', 'cameraPosition', 'dof', 'lighting', 'lensEffect', 'composition']) {
      selected[key].clear();
      if (s.selected[key]) s.selected[key].forEach(i => selected[key].add(i));
    }
    // Update tag button active classes by container
    ['shotSize', 'cameraPosition', 'dof', 'lensEffect', 'composition'].forEach(id => {
      const el = document.getElementById(id); if (!el) return;
      el.querySelectorAll('.tag').forEach((btn, i) => btn.classList.toggle('active', selected[id].has(i)));
    });
    // Lighting tags (no dataset.group)
    document.getElementById('lighting').querySelectorAll('.tag').forEach((btn, i) => btn.classList.toggle('active', selected.lighting.has(i)));
  }
  // Restore layers
  if (s.layers) {
    layers.length = 0;
    s.layers.forEach(l => layers.push({ name: l.name, cells: new Set(l.cells || []), desc: l.desc || '', depth: l.depth || null, action: l.action || '' }));
    activeLayerIdx = 0; activeActionIdx = 0;
    renderLayerTabs(); renderGridColors(); updateGridStatus();
  }
  if (s.ratio) setRatio(s.ratio);
  generate();
}
function deleteHistory(idx) { promptHistory.splice(idx, 1); localStorage.setItem(HISTORY_KEY, JSON.stringify(promptHistory)); renderHistory(); renderSbTable(); }
function clearHistory() { promptHistory = []; localStorage.removeItem(HISTORY_KEY); renderHistory(); renderSbTable(); }
function exportHistory() {
  if (!promptHistory.length) return;
  const blob = new Blob([JSON.stringify(promptHistory, null, 2)], { type: 'application/json' });
  const url = URL.createObjectURL(blob); const a = document.createElement('a'); a.href = url; a.download = 'prompt-history-' + new Date().toISOString().slice(0, 10) + '.json'; a.click(); URL.revokeObjectURL(url);
}
function importHistory(e) {
  const file = e.target.files[0]; if (!file) return;
  const reader = new FileReader();
  reader.onload = function(ev) { try { const data = JSON.parse(ev.target.result); if (!Array.isArray(data)) throw 0; promptHistory = data.concat(promptHistory); localStorage.setItem(HISTORY_KEY, JSON.stringify(promptHistory)); renderHistory(); renderSbTable(); } catch { alert('导入失败：文件格式无效'); } };
  reader.readAsText(file); e.target.value = '';
}

// ========== Script Annotation ==========
const SCRIPT_STORAGE_KEY = 'prompt-tool-script-html';
let annHoverTimer = null;
function initScriptAnnotation() {
  const area = document.getElementById('scriptArea');
  const savedHtml = localStorage.getItem(SCRIPT_STORAGE_KEY);
  if (savedHtml) area.innerHTML = savedHtml;
  area.addEventListener('mouseup', () => setTimeout(showScriptActionBar, 10));
  area.addEventListener('input', () => localStorage.setItem(SCRIPT_STORAGE_KEY, area.innerHTML));
  area.addEventListener('mouseover', (e) => {
    const mark = e.target.closest('mark[data-target]'); if (!mark) return;
    clearTimeout(annHoverTimer);
    annHoverTimer = setTimeout(() => {
      const tip = document.getElementById('annotationTip');
      tip.textContent = '已发送到：' + (ANN_TARGET_NAMES[mark.dataset.target] || mark.dataset.target);
      tip.classList.add('open'); const rect = mark.getBoundingClientRect();
      tip.style.left = rect.left + 'px'; tip.style.top = (rect.top - 30) + 'px';
    }, 1500);
  });
  area.addEventListener('mouseout', (e) => { if (e.target.closest('mark[data-target]')) { clearTimeout(annHoverTimer); document.getElementById('annotationTip').classList.remove('open'); } });
  document.addEventListener('mousedown', (e) => { if (!e.target.closest('.script-action-bar') && !e.target.closest('#scriptArea')) document.getElementById('scriptActionBar').classList.remove('open'); });
}
function showScriptActionBar() {
  const sel = window.getSelection();
  if (!sel || sel.isCollapsed || !sel.rangeCount) { document.getElementById('scriptActionBar').classList.remove('open'); return; }
  const area = document.getElementById('scriptArea'); if (!area.contains(sel.anchorNode)) return;
  const rect = sel.getRangeAt(0).getBoundingClientRect(), bar = document.getElementById('scriptActionBar');
  bar.classList.add('open'); bar.style.left = (rect.left + rect.width / 2 - bar.offsetWidth / 2) + 'px'; bar.style.top = (rect.top - 40) + 'px';
}
function sendToTarget(targetId) {
  const sel = window.getSelection(); if (!sel || sel.isCollapsed || !sel.rangeCount) return;
  const area = document.getElementById('scriptArea'); if (!area.contains(sel.anchorNode)) return;
  const text = sel.toString(), range = sel.getRangeAt(0), mark = document.createElement('mark'); mark.dataset.target = targetId;
  try { range.surroundContents(mark); } catch { const fragment = range.extractContents(); mark.appendChild(fragment); range.insertNode(mark); }
  sel.removeAllRanges(); document.getElementById('scriptActionBar').classList.remove('open');
  const targetEl = document.getElementById(targetId);
  if (targetEl && (targetEl.tagName === 'TEXTAREA' || targetEl.tagName === 'INPUT')) { targetEl.value = targetEl.value ? targetEl.value + text : text; targetEl.dispatchEvent(new Event('input')); }
  localStorage.setItem(SCRIPT_STORAGE_KEY, area.innerHTML); generate();
}

// ========== Clear ==========
function clearAll() {
  for (const key of Object.keys(selected)) selected[key].clear();
  document.querySelectorAll('.tag.active').forEach(t => t.classList.remove('active'));
  document.getElementById('customContent').value = '';
  document.getElementById('sceneContent').value = '';
  document.getElementById('extraContent').value = '';
  localStorage.removeItem('prompt-tool-custom'); localStorage.removeItem('prompt-tool-extra');
  clearAllLayers(); generate();
}

// ================================================================
// =================== STORYBOARD TABLE (Video) ===================
// ================================================================
// Storyboard is now a VIEW of promptHistory — no separate data store.
// Each history entry can have an optional `sb` field for storyboard-specific
// overrides (cameraMove, sound, and any cell edits made in video mode).

function saveHistoryData() { localStorage.setItem(HISTORY_KEY, JSON.stringify(promptHistory)); }

// Convert a history entry to storyboard row data
function historyEntryToSbData(entry) {
  const empty = { shotSize: [], dof: [], lighting: [], composition: [], lensEffect: [], cameraMove: [], content: '', action: '', sound: { dialogue: '', ambient: '', sfx: '', music: '' } };
  if (!entry || !entry.state) return empty;
  const s = entry.state, sb = entry.sb || {};
  // Merge layer actions as default
  let defaultAction = '';
  if (s.layers) {
    const parts = [];
    s.layers.forEach(l => { if (l.action && l.action.trim()) parts.push((l.desc || l.name) + l.action.trim()); });
    defaultAction = parts.join('，');
  }
  return {
    shotSize: sb.shotSize || s.selected?.shotSize || [],
    cameraPosition: sb.cameraPosition || s.selected?.cameraPosition || [],
    dof: sb.dof || s.selected?.dof || [],
    lighting: sb.lighting || s.selected?.lighting || [],
    composition: sb.composition || s.selected?.composition || [],
    lensEffect: sb.lensEffect || s.selected?.lensEffect || [],
    cameraMove: sb.cameraMove || [],
    content: sb.content != null ? sb.content : (s.scene || ''),
    action: sb.action != null ? sb.action : defaultAction,
    sound: sb.sound || { dialogue: '', ambient: '', sfx: '', music: '' },
  };
}

// Ensure entry.sb exists
function ensureSb(entry) { if (!entry.sb) entry.sb = {}; return entry.sb; }

function sbAddRow() {
  // Add empty history entry (appears as last shot in storyboard)
  const entry = {
    time: new Date().toISOString(), lang: 'zh', zh: '', en: '',
    state: { custom: '', scene: '', extra: '', selected: { shotSize: [], cameraPosition: [], dof: [], lighting: [], lensEffect: [], composition: [] }, layers: [], ratio: currentRatio },
    sb: {},
  };
  promptHistory.unshift(entry); saveHistoryData(); renderHistory(); renderSbTable();
}

// historyIdx is index into promptHistory array
function sbDeleteRow(historyIdx) { promptHistory.splice(historyIdx, 1); saveHistoryData(); renderHistory(); renderSbTable(); }
function sbMoveRow(historyIdx, dir) {
  // dir: -1 means move shot earlier (lower shot number) = move toward end of promptHistory
  // dir: +1 means move shot later (higher shot number) = move toward start of promptHistory
  const ni = historyIdx - dir;
  if (ni < 0 || ni >= promptHistory.length) return;
  [promptHistory[historyIdx], promptHistory[ni]] = [promptHistory[ni], promptHistory[historyIdx]];
  saveHistoryData(); renderHistory(); renderSbTable();
}
function sbClearAll() { if (!promptHistory.length || !confirm('确定清空整个分镜表和历史记录？')) return; promptHistory = []; localStorage.removeItem(HISTORY_KEY); renderHistory(); renderSbTable(); }

function sbBuildVPrompt(rowData, entry, full) {
  const parts = [];
  if (full && entry?.state?.custom?.trim()) parts.push(entry.state.custom.trim());
  if (rowData.shotSize.length) parts.push(rowData.shotSize.map(i => DATA.shotSize[i]?.zh).filter(Boolean).join('，'));
  if (rowData.cameraPosition.length) parts.push(rowData.cameraPosition.map(i => DATA.cameraPosition[i]?.zh).filter(Boolean).join('，'));
  if (rowData.dof.length) parts.push(rowData.dof.map(i => DATA.dof[i]?.zh).filter(Boolean).join('，'));
  if (rowData.lighting.length) parts.push(rowData.lighting.map(i => LIGHTING_DATA[i]?.zh).filter(Boolean).join('，'));
  if (rowData.composition.length) parts.push(rowData.composition.map(i => DATA.composition[i]?.zh).filter(Boolean).join('，'));
  if (rowData.cameraMove.length) parts.push(rowData.cameraMove.map(i => CAMERA_DATA[i]?.zh).filter(Boolean).join('，'));
  if (rowData.lensEffect.length) parts.push(rowData.lensEffect.map(i => DATA.lensEffect[i]?.zh).filter(Boolean).join('，'));
  if (rowData.action?.trim()) parts.push(rowData.action.trim());
  if (rowData.content?.trim()) parts.push(rowData.content.trim());
  if (full && entry?.state?.extra?.trim()) parts.push(entry.state.extra.trim());
  return parts.join('，');
}

function renderSbTable() {
  const body = document.getElementById('sbBody'), empty = document.getElementById('sbEmpty');
  const countEl = document.getElementById('sbSideCount');
  if (countEl) countEl.textContent = promptHistory.length ? '(' + promptHistory.length + '镜)' : '';
  const badge = document.getElementById('shotBadge');
  if (badge) badge.textContent = '镜 #' + (promptHistory.length + 1);
  body.innerHTML = '';
  if (promptHistory.length === 0) { empty.style.display = ''; return; }
  empty.style.display = 'none';

  // Iterate oldest→newest (promptHistory is newest-first, so reverse)
  for (let hi = promptHistory.length - 1; hi >= 0; hi--) {
    const entry = promptHistory[hi];
    const shotNum = promptHistory.length - hi;
    const row = historyEntryToSbData(entry);
    const tr = document.createElement('tr');

    // 镜号
    const tdNum = document.createElement('td'); tdNum.className = 'col-num'; tdNum.textContent = shotNum; tr.appendChild(tdNum);

    // Tag cells: shotSize, cameraPosition, dof, lighting, composition, cameraMove
    ['shotSize', 'cameraPosition', 'dof', 'lighting', 'composition', 'cameraMove'].forEach(field => {
      const td = document.createElement('td');
      const div = document.createElement('div'); div.className = 'sb-cell-click';
      const cfg = SB_FIELDS[field];
      if (row[field].length) {
        row[field].forEach(i => { const item = cfg.data[i]; if (item) { const sp = document.createElement('span'); sp.className = 'sb-cell-tag'; sp.textContent = item.zh; div.appendChild(sp); } });
      } else {
        const ph = document.createElement('span'); ph.className = 'sb-cell-placeholder'; ph.textContent = cfg.label; div.appendChild(ph);
      }
      ((capturedHi) => { div.addEventListener('click', (e) => { e.stopPropagation(); openSbPopup(e, capturedHi, field); }); })(hi);
      td.appendChild(div); tr.appendChild(td);
    });

    // 内容 (content + action)
    const tdContent = document.createElement('td'); tdContent.className = 'col-wide';
    const cdiv = document.createElement('div'); cdiv.className = 'sb-cell-click';
    if (row.content || row.action) {
      const txt = document.createElement('div'); txt.className = 'sb-cell-text';
      if (row.action) { const lb = document.createElement('span'); lb.className = 'sb-text-label'; lb.textContent = '动作'; txt.appendChild(lb); txt.appendChild(document.createTextNode(row.action + '\n')); }
      if (row.content) { const lb = document.createElement('span'); lb.className = 'sb-text-label'; lb.textContent = '画面'; txt.appendChild(lb); txt.appendChild(document.createTextNode(row.content)); }
      cdiv.appendChild(txt);
    } else { const ph = document.createElement('span'); ph.className = 'sb-cell-placeholder'; ph.textContent = '内容'; cdiv.appendChild(ph); }
    ((capturedHi) => { cdiv.addEventListener('click', (e) => { e.stopPropagation(); openSbTextPopup(e, capturedHi, 'content'); }); })(hi);
    tdContent.appendChild(cdiv); tr.appendChild(tdContent);

    // 声音
    const tdSound = document.createElement('td');
    const sdiv = document.createElement('div'); sdiv.className = 'sb-cell-click';
    const soundParts = [];
    if (row.sound.dialogue) soundParts.push('台:' + row.sound.dialogue);
    if (row.sound.ambient) soundParts.push('环:' + row.sound.ambient);
    if (row.sound.sfx) soundParts.push('效:' + row.sound.sfx);
    if (row.sound.music) soundParts.push('乐:' + row.sound.music);
    if (soundParts.length) { const txt = document.createElement('div'); txt.className = 'sb-cell-text'; txt.textContent = soundParts.join('\n'); sdiv.appendChild(txt); }
    else { const ph = document.createElement('span'); ph.className = 'sb-cell-placeholder'; ph.textContent = '声音'; sdiv.appendChild(ph); }
    ((capturedHi) => { sdiv.addEventListener('click', (e) => { e.stopPropagation(); openSbTextPopup(e, capturedHi, 'sound'); }); })(hi);
    tdSound.appendChild(sdiv); tr.appendChild(tdSound);

    // V Prompt
    const tdV = document.createElement('td');
    const vdiv = document.createElement('div'); vdiv.className = 'sb-vprompt-cell';
    const vp = sbBuildVPrompt(row, entry, false);
    const customVal = entry.state?.custom?.trim();
    const extraVal = entry.state?.extra?.trim();
    if (customVal) { const tag = document.createElement('span'); tag.className = 'sb-cell-tag'; tag.textContent = '[自定义]'; vdiv.appendChild(tag); vdiv.appendChild(document.createTextNode(' ')); }
    vdiv.appendChild(document.createTextNode(vp || '—'));
    if (extraVal) { vdiv.appendChild(document.createTextNode(' ')); const tag = document.createElement('span'); tag.className = 'sb-cell-tag'; tag.textContent = '[附加]'; vdiv.appendChild(tag); }
    const flash = document.createElement('span'); flash.className = 'sb-copied-flash'; flash.textContent = '已复制'; vdiv.appendChild(flash);
    ((capturedEntry, capturedRow) => {
      vdiv.addEventListener('click', () => {
        const fullVp = sbBuildVPrompt(capturedRow, capturedEntry, true);
        if (!fullVp) return;
        navigator.clipboard.writeText(fullVp).then(() => { vdiv.classList.add('just-copied'); setTimeout(() => vdiv.classList.remove('just-copied'), 1000); }).catch(() => {});
      });
    })(entry, row);
    tdV.appendChild(vdiv); tr.appendChild(tdV);

    // Actions
    const tdAct = document.createElement('td');
    const acts = document.createElement('div'); acts.className = 'sb-row-actions';
    ((capturedHi) => {
      const btnUp = document.createElement('button'); btnUp.className = 'sb-row-btn'; btnUp.textContent = '↑'; btnUp.title = '上移'; btnUp.addEventListener('click', () => sbMoveRow(capturedHi, -1)); acts.appendChild(btnUp);
      const btnDown = document.createElement('button'); btnDown.className = 'sb-row-btn'; btnDown.textContent = '↓'; btnDown.title = '下移'; btnDown.addEventListener('click', () => sbMoveRow(capturedHi, 1)); acts.appendChild(btnDown);
      const btnDel = document.createElement('button'); btnDel.className = 'sb-row-btn del'; btnDel.textContent = '×'; btnDel.title = '删除'; btnDel.addEventListener('click', () => sbDeleteRow(capturedHi)); acts.appendChild(btnDel);
    })(hi);
    tdAct.appendChild(acts); tr.appendChild(tdAct);

    body.appendChild(tr);
  }
}

// ========== SB Cell Popup (Tag selector) ==========
let sbPopupHi = -1, sbPopupField = '';
function openSbPopup(e, historyIdx, field) {
  sbPopupHi = historyIdx; sbPopupField = field;
  const popup = document.getElementById('sbCellPopup'), cfg = SB_FIELDS[field];
  document.getElementById('sbPopupTitle').textContent = cfg.label;
  const tagsEl = document.getElementById('sbPopupTags'); tagsEl.innerHTML = '';
  const entry = promptHistory[historyIdx];
  const row = historyEntryToSbData(entry);
  cfg.data.forEach((item, i) => {
    const btn = document.createElement('button'); btn.className = 'tag' + (row[field].includes(i) ? ' active' : '');
    btn.textContent = item.zh;
    btn.addEventListener('click', () => {
      const ent = promptHistory[sbPopupHi]; if (!ent) return;
      const sb = ensureSb(ent);
      if (!sb[sbPopupField]) sb[sbPopupField] = [...(historyEntryToSbData(ent)[sbPopupField])];
      const arr = sb[sbPopupField], pos = arr.indexOf(i);
      if (pos >= 0) { arr.splice(pos, 1); btn.classList.remove('active'); } else { arr.push(i); btn.classList.add('active'); }
      saveHistoryData(); renderSbTable();
      document.getElementById('sbCellPopup').classList.add('open');
    });
    tagsEl.appendChild(btn);
  });
  popup.classList.add('open');
  const rect = e.currentTarget.getBoundingClientRect();
  let x = rect.left, y = rect.bottom + 4;
  requestAnimationFrame(() => { const r = popup.getBoundingClientRect(); if (x + r.width > window.innerWidth) x = window.innerWidth - r.width - 8; if (y + r.height > window.innerHeight) y = rect.top - r.height - 4; popup.style.left = x + 'px'; popup.style.top = y + 'px'; });
}
function hideSbPopup() { document.getElementById('sbCellPopup').classList.remove('open'); }

// ========== SB Text Popup (Content / Sound editor) ==========
let sbTextHi = -1, sbTextType = '';
function openSbTextPopup(e, historyIdx, type) {
  sbTextHi = historyIdx; sbTextType = type;
  const popup = document.getElementById('sbTextPopup'), body = document.getElementById('sbTextPopupBody');
  body.innerHTML = '';
  const entry = promptHistory[historyIdx];
  const row = historyEntryToSbData(entry);
  const shotNum = promptHistory.length - historyIdx;

  if (type === 'content') {
    document.getElementById('sbTextPopupTitle').textContent = '镜头 ' + shotNum + ' - 内容';
    body.innerHTML = `
      <div class="sb-text-field"><label>人物动作</label><textarea id="sbEditAction" rows="2" placeholder="人物动作描述…">${row.action}</textarea></div>
      <div class="sb-text-field"><label>画面内容</label><textarea id="sbEditContent" rows="2" placeholder="画面场景描述…">${row.content}</textarea></div>
      <div class="sb-text-field"><label>镜头特殊效果</label><div class="tags" id="sbEditLensEffect"></div></div>
    `;
    const leContainer = document.getElementById('sbEditLensEffect');
    DATA.lensEffect.forEach((item, i) => {
      const btn = document.createElement('button'); btn.className = 'tag' + (row.lensEffect.includes(i) ? ' active' : '');
      btn.textContent = item.zh;
      btn.addEventListener('click', () => {
        const ent = promptHistory[sbTextHi]; if (!ent) return;
        const sb = ensureSb(ent);
        if (!sb.lensEffect) sb.lensEffect = [...(historyEntryToSbData(ent).lensEffect)];
        const pos = sb.lensEffect.indexOf(i);
        if (pos >= 0) { sb.lensEffect.splice(pos, 1); btn.classList.remove('active'); } else { sb.lensEffect.push(i); btn.classList.add('active'); }
      });
      leContainer.appendChild(btn);
    });
  } else {
    document.getElementById('sbTextPopupTitle').textContent = '镜头 ' + shotNum + ' - 声音';
    body.innerHTML = `
      <div class="sb-text-field"><label>对白</label><input id="sbSndDialogue" value="${row.sound.dialogue}" placeholder="角色台词…"></div>
      <div class="sb-text-field"><label>环境音</label><input id="sbSndAmbient" value="${row.sound.ambient}" placeholder="雨声、风声、人群…"></div>
      <div class="sb-text-field"><label>音效</label><input id="sbSndSfx" value="${row.sound.sfx}" placeholder="脚步、开门、碰撞…"></div>
      <div class="sb-text-field"><label>配乐</label><input id="sbSndMusic" value="${row.sound.music}" placeholder="紧张、舒缓、无配乐…"></div>
    `;
  }

  popup.classList.add('open');
  const rect = e.currentTarget.getBoundingClientRect();
  let x = rect.left, y = rect.bottom + 4;
  requestAnimationFrame(() => { const r = popup.getBoundingClientRect(); if (x + r.width > window.innerWidth) x = window.innerWidth - r.width - 8; if (y + r.height > window.innerHeight) y = rect.top - r.height - 4; popup.style.left = x + 'px'; popup.style.top = y + 'px'; });
}
function hideSbTextPopup() { document.getElementById('sbTextPopup').classList.remove('open'); }
function sbSaveTextPopup() {
  const entry = promptHistory[sbTextHi]; if (!entry) return;
  const sb = ensureSb(entry);
  if (sbTextType === 'content') {
    sb.action = document.getElementById('sbEditAction').value;
    sb.content = document.getElementById('sbEditContent').value;
  } else {
    if (!sb.sound) sb.sound = { dialogue: '', ambient: '', sfx: '', music: '' };
    sb.sound.dialogue = document.getElementById('sbSndDialogue').value;
    sb.sound.ambient = document.getElementById('sbSndAmbient').value;
    sb.sound.sfx = document.getElementById('sbSndSfx').value;
    sb.sound.music = document.getElementById('sbSndMusic').value;
  }
  saveHistoryData(); renderSbTable(); hideSbTextPopup();
}

// ========== SB Export ==========
function sbCopyAllVPrompt() {
  const lines = [];
  for (let hi = promptHistory.length - 1; hi >= 0; hi--) {
    const entry = promptHistory[hi], row = historyEntryToSbData(entry);
    const shotNum = promptHistory.length - hi;
    lines.push(shotNum + '. ' + (sbBuildVPrompt(row, entry, true) || '—'));
  }
  navigator.clipboard.writeText(lines.join('\n')).catch(() => {});
}
function sbExportCSV() {
  const header = ['镜号', '景别', '机位', '景深', '灯光', '构图', '运镜', '人物动作', '画面内容', '镜头效果', '对白', '环境音', '音效', '配乐', '整合V Prompt'];
  const csvRows = [];
  for (let hi = promptHistory.length - 1; hi >= 0; hi--) {
    const entry = promptHistory[hi], row = historyEntryToSbData(entry);
    const shotNum = promptHistory.length - hi;
    csvRows.push([
      shotNum,
      row.shotSize.map(j => DATA.shotSize[j]?.zh).filter(Boolean).join('/'),
      row.cameraPosition.map(j => DATA.cameraPosition[j]?.zh).filter(Boolean).join('/'),
      row.dof.map(j => DATA.dof[j]?.zh).filter(Boolean).join('/'),
      row.lighting.map(j => LIGHTING_DATA[j]?.zh).filter(Boolean).join('/'),
      row.composition.map(j => DATA.composition[j]?.zh).filter(Boolean).join('/'),
      row.cameraMove.map(j => CAMERA_DATA[j]?.zh).filter(Boolean).join('/'),
      row.action, row.content,
      row.lensEffect.map(j => DATA.lensEffect[j]?.zh).filter(Boolean).join('/'),
      row.sound.dialogue, row.sound.ambient, row.sound.sfx, row.sound.music,
      sbBuildVPrompt(row, entry, false),
    ]);
  }
  const csv = [header, ...csvRows].map(r => r.map(c => '"' + String(c).replace(/"/g, '""') + '"').join(',')).join('\n');
  const blob = new Blob(['\uFEFF' + csv], { type: 'text/csv;charset=utf-8' });
  const url = URL.createObjectURL(blob); const a = document.createElement('a'); a.href = url; a.download = '分镜表_' + new Date().toISOString().slice(0, 10) + '.csv'; a.click(); URL.revokeObjectURL(url);
}

init();
