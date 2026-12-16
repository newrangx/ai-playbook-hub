/* AI 활용법 & GitHub 추천 — 공통 상태·필터·드로어 (3안 공용) */
window.AIHUB = (function(){
  var ITEMS = window.AIHUB_ITEMS || [];
  var AREAS = window.AIHUB_AREAS || [];
  var KEY = 'aihub-' + (window.PAGE_KEY || 'plain') + '-v1';
  var TYPES = { all:'전체', sns:'SNS·X', blog:'블로그·노트', github:'GitHub' };
  var defaults = { theme:null, q:'', type:'all', area:'all', sort:'default', picked:[], skipped:[] };
  var state = loadState();
  var listeners = [];

  function loadState(){
    var s = {};
    try { s = JSON.parse(localStorage.getItem(KEY) || '{}') || {}; } catch(e){ s = {}; }
    return Object.assign({}, defaults, s,
      { picked: Array.isArray(s.picked) ? s.picked : [], skipped: Array.isArray(s.skipped) ? s.skipped : [] });
  }
  function save(){ try { localStorage.setItem(KEY, JSON.stringify(state)); } catch(e){} }
  function emit(){ listeners.forEach(function(f){ try{ f(state); }catch(e){} }); }
  function subscribe(fn){ listeners.push(fn); return function(){ listeners = listeners.filter(function(f){ return f !== fn; }); }; }

  /* ---- 폰·PC 동기화 (담기·건너뛰기) ----
     항목마다 마지막 조작 시각을 남겨 두 기기 기록을 합친다. 한쪽에서 해제한 것은
     그쪽이 더 최근이므로 되살아나지 않고, 서버가 비어 있던 기존 기록도 올라간다. */
  var SYNC_APP = 'playbook';
  var FLAGS_KEY = 'aihub-flags-v1';
  var sync = null;
  var flagsReady = false;

  function loadFlags(){
    var v = null;
    try { v = JSON.parse(localStorage.getItem(FLAGS_KEY) || 'null'); } catch(e){ v = null; }
    return v && typeof v === 'object' ? v : {};
  }
  function saveFlags(f){ try { localStorage.setItem(FLAGS_KEY, JSON.stringify(f)); } catch(e){} }

  function flagsFromState(now){
    var flags = loadFlags();
    var out = {};
    [['picked', state.picked], ['skipped', state.skipped]].forEach(function(pair){
      var kind = pair[0], arr = pair[1] || [];
      var cur = flags[kind] || {};
      var next = {};
      arr.forEach(function(id){
        var prev = cur[String(id)];
        next[String(id)] = { v: 1, t: prev && prev.t ? prev.t : (now || 0) };
      });
      Object.keys(cur).forEach(function(id){
        if (next[id]) return;
        next[id] = cur[id] && cur[id].v ? { v: 0, t: now || Date.now() } : cur[id];
      });
      out[kind] = next;
    });
    saveFlags(out);
    return out;
  }

  function pushFlags(now){
    if (!sync || !flagsReady) return;
    sync.put('flags', flagsFromState(now || Date.now()));
  }

  function applyRemoteFlags(remote){
    if (!remote || typeof remote !== 'object') return;
    var local = loadFlags();
    var merged = {
      picked: DSync.mergeFlags(local.picked, remote.picked),
      skipped: DSync.mergeFlags(local.skipped, remote.skipped)
    };
    saveFlags(merged);
    var nextPicked = DSync.listFlags(merged.picked);
    var nextSkipped = DSync.listFlags(merged.skipped);
    var changed = JSON.stringify(nextPicked) !== JSON.stringify(state.picked)
      || JSON.stringify(nextSkipped) !== JSON.stringify(state.skipped);
    state.picked = nextPicked;
    state.skipped = nextSkipped;
    if (changed && flagsReady) { save(); emit(); }
    if (sync && !DSync.sameJSON(merged, remote)) sync.put('flags', merged);
  }

  function initSync(){
    flagsFromState(0);
    flagsReady = true;
    if (!window.DSync) return;
    sync = DSync.open(SYNC_APP);
    sync.on(function(key, value){ if (key === 'flags') applyRemoteFlags(value); });
    sync.start().then(function(ok){
      if (ok && sync.value('flags') === undefined) sync.put('flags', loadFlags());
    });
  }

  /* ---- 테마 ---- */
  function applyTheme(t){
    document.documentElement.setAttribute('data-theme', t);
    document.querySelectorAll('[data-theme-toggle]').forEach(function(btn){
      btn.setAttribute('aria-label', t === 'dark' ? '라이트 모드로 전환' : '다크 모드로 전환');
      btn.setAttribute('aria-pressed', String(t === 'dark'));
    });
  }
  function initTheme(){
    var sys = window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches;
    applyTheme(state.theme === 'dark' ? 'dark' : 'light');
  }
  function toggleTheme(){
    state.theme = (document.documentElement.getAttribute('data-theme') === 'dark') ? 'light' : 'dark';
    applyTheme(state.theme); save();
  }

  /* ---- 필터 ---- */
  function haystack(it){
    return [it.title, it.summary, it.apply, it.source, it.area.join(' '), it.tool, it.license || ''].join(' ').toLowerCase();
  }
  function matches(it){
    if (state.type !== 'all' && it.type !== state.type) return false;
    if (state.area !== 'all' && it.area.indexOf(state.area) < 0) return false;
    if (state.q){
      var q = state.q.trim().toLowerCase();
      if (q && haystack(it).indexOf(q) < 0) return false;
    }
    return state.skipped.indexOf(it.id) < 0;
  }
  function visible(){
    var list = ITEMS.filter(matches);
    if (state.sort === 'stars') list = list.slice().sort(function(a,b){ return (b.stars||0)-(a.stars||0); });
    if (state.sort === 'date') list = list.slice().sort(function(a,b){ return (b.date||'').localeCompare(a.date||''); });
    if (state.sort === 'picked') list = list.slice().sort(function(a,b){ return (state.picked.indexOf(b.id)>-1?1:0)-(state.picked.indexOf(a.id)>-1?1:0); });
    return list;
  }
  function set(patch, opts){
    Object.assign(state, patch || {}); save(); emit();
    if (!(opts && opts.silent)) return state;
  }

  /* ---- 담기·건너뛰기 ---- */
  function isPicked(id){ return state.picked.indexOf(id) > -1; }
  function togglePick(id){
    var i = state.picked.indexOf(id);
    if (i > -1) state.picked.splice(i,1); else state.picked.push(id);
    save(); pushFlags(); emit(); return isPicked(id);
  }
  function skip(id){
    if (state.skipped.indexOf(id) < 0) state.skipped.push(id);
    var p = state.picked.indexOf(id); if (p > -1) state.picked.splice(p,1);
    save(); pushFlags(); emit();
  }
  function unskip(id){
    state.skipped = state.skipped.filter(function(x){ return x !== id; });
    save(); pushFlags(); emit();
  }
  function reset(){
    state.picked = []; state.skipped = []; save(); pushFlags(); emit();
  }
  function byId(id){ return ITEMS.filter(function(it){ return it.id === id; })[0]; }

  /* ---- 토스트 ---- */
  var toastEl, toastTimer;
  function toast(msg, actionLabel, actionFn, ms){
    if (!toastEl){ toastEl = document.querySelector('.toast'); }
    if (!toastEl) return;
    toastEl.innerHTML = '';
    var span = document.createElement('span'); span.textContent = msg; toastEl.appendChild(span);
    if (actionLabel){
      var b = document.createElement('button'); b.type = 'button'; b.textContent = actionLabel;
      b.addEventListener('click', function(){ actionFn && actionFn(); hideToast(); });
      toastEl.appendChild(b);
    }
    toastEl.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(hideToast, ms || 5000);
  }
  function hideToast(){ if (toastEl) toastEl.classList.remove('show'); }

  /* ---- 드로어: 스와이프·바깥클릭·ESC ---- */
  var drawer, backdrop, lastFocus;
  function initDrawer(){
    drawer = document.querySelector('.drawer');
    backdrop = document.querySelector('.backdrop');
    if (!drawer || !backdrop) return;
    backdrop.addEventListener('click', closeDrawer);
    document.addEventListener('keydown', function(e){
      if (e.key === 'Escape' && drawer.classList.contains('open')){ e.preventDefault(); closeDrawer(); }
    });
    var grip = drawer.querySelector('.drawer-grip, .drawer-head');
    if (!grip) return;
    var startX = 0, startY = 0, dragging = false, isSheet = drawer.classList.contains('sheet');
    grip.addEventListener('pointerdown', function(e){
      if (e.target.closest('button, a')) return;
      dragging = true; startX = e.clientX; startY = e.clientY;
      drawer.style.transition = 'none'; grip.setPointerCapture && grip.setPointerCapture(e.pointerId);
    });
    grip.addEventListener('pointermove', function(e){
      if (!dragging) return;
      var dx = e.clientX - startX, dy = e.clientY - startY;
      var d = isSheet ? Math.max(0, dy) : Math.max(0, dx);
      drawer.style.transform = isSheet ? 'translateY(' + d + 'px)' : 'translateX(' + d + 'px)';
    });
    grip.addEventListener('pointerup', function(e){
      if (!dragging) return; dragging = false;
      var dx = e.clientX - startX, dy = e.clientY - startY;
      var d = isSheet ? dy : dx;
      drawer.style.transition = '';
      if (d > 90) closeDrawer(); else drawer.style.transform = '';
    });
    grip.addEventListener('pointercancel', function(){ dragging = false; drawer.style.transition = ''; drawer.style.transform = ''; });
  }
  function openDrawer(html){
    if (!drawer) initDrawer();
    if (!drawer) return;
    lastFocus = document.activeElement;
    drawer.querySelector('.drawer-body').innerHTML = html;
    drawer.style.transform = '';
    drawer.classList.add('open'); backdrop.classList.add('open');
    document.body.style.overflow = 'hidden';
    var closeBtn = drawer.querySelector('[data-drawer-close]');
    if (closeBtn) closeBtn.addEventListener('click', function(){ closeDrawer(); });
  }
  function closeDrawer(){
    if (!drawer) return;
    drawer.classList.remove('open'); backdrop.classList.remove('open');
    document.body.style.overflow = '';
    if (lastFocus && lastFocus.focus) { try{ lastFocus.focus(); }catch(e){} }
  }

  /* ---- 표기 도우미 ---- */
  function fmtStars(n){ return n ? n.toLocaleString('en-US') : ''; }
  function typeLabel(t){ return TYPES[t] || t; }
  function esc(s){ return String(s == null ? '' : s).replace(/[&<>"']/g, function(c){ return ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'})[c]; }); }
  function counts(){
    var c = { all: ITEMS.length, sns:0, blog:0, github:0 };
    ITEMS.forEach(function(it){ c[it.type] = (c[it.type]||0) + 1; });
    return c;
  }

  function rawState(){ return state; }

  return {
    initTheme: initTheme, toggleTheme: toggleTheme, applyTheme: applyTheme,
    subscribe: subscribe, set: set, state: rawState, visible: visible, matches: matches,
    pick: togglePick, isPicked: isPicked, skip: skip, unskip: unskip, reset: reset, byId: byId,
    toast: toast, openDrawer: openDrawer, closeDrawer: closeDrawer, initDrawer: initDrawer,
    fmtStars: fmtStars, typeLabel: typeLabel, esc: esc, counts: counts, initSync: initSync,
    AREAS: AREAS, ITEMS: ITEMS, TYPES: TYPES
  };
})();
