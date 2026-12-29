'use strict';

/* 海辺おでかけチェック — クライアント側で一次情報を取得して表示する
   出典: 気象庁 (地震/津波), Open-Meteo (天気/風/波), tide736 (潮汐), 国土地理院 (地図)
   判定は出さない。数字と発表状況の表示のみ。 */

const QUAKE_URL = 'https://www.jma.go.jp/bosai/quake/data/list.json';
const TSU_LIST_URL = 'https://www.jma.go.jp/bosai/tsunami/data/list.json';
const TSU_DETAIL_BASE = 'https://www.jma.go.jp/bosai/tsunami/data/';
const TSU_PAGE_URL = 'https://www.jma.go.jp/bosai/tsunami/';

const $ = (id) => document.getElementById(id);
const pad2 = (n) => String(n).padStart(2, '0');
function esc(s) {
  return String(s == null ? '' : s)
    .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}
function fmtDT(iso) {
  const d = new Date(iso);
  if (isNaN(d)) return esc(iso);
  return d.getFullYear() + '年' + (d.getMonth() + 1) + '月' + d.getDate() + '日 ' +
    pad2(d.getHours()) + ':' + pad2(d.getMinutes());
}
function stampNow() {
  const d = new Date();
  return (d.getMonth() + 1) + '月' + d.getDate() + '日 ' + pad2(d.getHours()) + ':' + pad2(d.getMinutes());
}
async function fetchJSON(url) {
  const r = await fetch(url, { cache: 'no-store' });
  if (!r.ok) throw new Error('HTTP ' + r.status);
  return r.json();
}
function dateStrOf(d) {
  return d.getFullYear() + '-' + pad2(d.getMonth() + 1) + '-' + pad2(d.getDate());
}

/* ---------- 震度 ---------- */
const INT_ORDER = { '1': 1, '2': 2, '3': 3, '4': 4, '5-': 5, '5+': 6, '6-': 7, '6+': 8, '7': 9 };
const INT_LABEL = { '1': '1', '2': '2', '3': '3', '4': '4', '5-': '5弱', '5+': '5強', '6-': '6弱', '6+': '6強', '7': '7' };

/* ---------- 状態 ---------- */
const ALL_PLACES = PLACES.beaches.concat(PLACES.coasts);
let currentPlace = null;
let currentDate = dateStrOf(new Date());
let quakeCache = null;      // { list, fetchedAt }
let tsunamiCache = null;    // { zones: Map, fetchedAt } or { error:true, fetchedAt }
let map = null, marker = null, circle = null;

/* ---------- 場所リスト ---------- */
function renderPlaceList() {
  const q = $('search').value.trim();
  const box = $('place-list');
  box.innerHTML = '';
  ALL_PLACES.filter((p) => !q || p.name.includes(q) || p.pref.includes(q) || p.zone.includes(q))
    .forEach((p) => {
      const b = document.createElement('button');
      b.type = 'button';
      b.className = 'place-item' + (currentPlace === p ? ' active' : '');
      b.innerHTML = '<span class="badge">' + (p.type === 'beach' ? 'ビーチ' : '沿岸') + '</span>' +
        esc(p.name) + '<span class="meta">' + esc(p.pref) + '／津波予報区：' + esc(p.zone) + '</span>';
      b.addEventListener('click', () => selectPlace(p));
      box.appendChild(b);
    });
  if (!box.children.length) {
    box.innerHTML = '<p class="note">候補がありません。別の言葉で検索してください。</p>';
  }
}

function openList() {
  renderPlaceList();
  $('place-list').classList.add('open');
}

function closeList() {
  $('place-list').classList.remove('open');
}

function selectPlace(p) {
  currentPlace = p;
  $('selected-info').textContent =
    '選択中：' + p.name + '（' + p.pref + '）／津波予報区：' + p.zone +
    '／潮汐の港：' + p.tide.name + '（約' + p.tide.distKm + 'km）';
  $('search').value = '';
  closeList();
  $('search').blur();
  updateMap();
  refreshAll();
}

/* ---------- 地図 ---------- */
function updateMap() {
  if (!currentPlace) return;
  if (typeof L === 'undefined') return; // 地図ライブラリが読めなくても他の情報は出す
  const ll = [currentPlace.lat, currentPlace.lon];
  if (!map) {
    map = L.map('map').setView(ll, 11);
    L.tileLayer('https://cyberjapandata.gsi.go.jp/xyz/std/{z}/{x}/{y}.png', {
      attribution: '<a href="https://maps.gsi.go.jp/development/ichiran.html" target="_blank" rel="noopener">地理院タイル（国土地理院）</a>',
      maxZoom: 18
    }).addTo(map);
    marker = L.marker(ll).addTo(map);
    circle = L.circle(ll, { radius: 3000, color: '#14476b', weight: 1 }).addTo(map);
  } else {
    map.setView(ll, 11);
    marker.setLatLng(ll);
    circle.setLatLng(ll);
  }
  marker.bindPopup(esc(currentPlace.name)).openPopup();
  $('link-gsi').href = 'https://maps.gsi.go.jp/#15/' + currentPlace.lat + '/' + currentPlace.lon + '/';
}

/* ---------- 地震 ---------- */
async function loadQuake() {
  if (quakeCache) return quakeCache;
  const list = await fetchJSON(QUAKE_URL);
  quakeCache = { list: list, fetchedAt: stampNow() };
  return quakeCache;
}
async function renderQuake() {
  const body = $('quake-body'), fetched = $('quake-fetched');
  body.innerHTML = '<p class="loading">取得中…</p>';
  fetched.textContent = '';
  try {
    const data = await loadQuake();
    const code = currentPlace.prefCode;
    const now = Date.now();
    const inPref = data.list.filter((e) => (e.int || []).some((i) => i.code === code));
    const prefMaxi = (e) => {
      const it = (e.int || []).find((i) => i.code === code);
      return it ? it.maxi : '';
    };
    const within = (e, days) => now - new Date(e.at).getTime() <= days * 86400000;
    const isGe3 = (e) => (INT_ORDER[prefMaxi(e)] || 0) >= INT_ORDER['3'];
    const c7 = inPref.filter((e) => within(e, 7) && isGe3(e)).length;
    const c30 = inPref.filter((e) => within(e, 30) && isGe3(e)).length;
    let maxLabel = '—';
    let maxOrd = 0;
    inPref.filter((e) => within(e, 30)).forEach((e) => {
      const o = INT_ORDER[prefMaxi(e)] || 0;
      if (o > maxOrd) { maxOrd = o; maxLabel = INT_LABEL[prefMaxi(e)]; }
    });
    let html = '<div class="stats">' +
      '<div class="stat"><span class="stat-label">過去7日間　震度3以上</span><span class="stat-num">' + c7 + '<small>回</small></span></div>' +
      '<div class="stat"><span class="stat-label">過去30日間　震度3以上</span><span class="stat-num">' + c30 + '<small>回</small></span></div>' +
      '</div><table class="kv">' +
      '<tr><th>過去30日間の最大震度（' + esc(currentPlace.pref) + '）</th><td>' + esc(maxLabel) + '</td></tr>';
    if (inPref.length) {
      const e = inPref[0];
      html += '<tr><th>直近の地震</th><td>' + fmtDT(e.at) + '／' + esc(e.anm) +
        '／M' + esc(e.mag) + '／最大震度 ' + esc(INT_LABEL[prefMaxi(e)] || prefMaxi(e)) + '</td></tr>';
    } else {
      html += '<tr><th>直近の地震</th><td>リストの範囲では、' + esc(currentPlace.pref) +
        'で震度を観測した地震はありません</td></tr>';
    }
    html += '</table><p class="note">気象庁の地震情報リスト（直近約30日分）から、その都道府県で観測された震度で集計しています。</p>';
    body.innerHTML = html;
    fetched.textContent = '気象庁 地震情報より取得：' + data.fetchedAt;
  } catch (err) {
    body.innerHTML = '<p class="error">地震情報を取得できませんでした。時間をおいて再度開くか、' +
      '<a href="https://www.jma.go.jp/bosai/quake/" target="_blank" rel="noopener">気象庁の地震情報ページ</a>で直接確認してください。</p>';
    fetched.textContent = '';
  }
}

/* ---------- 津波 ---------- */
async function loadTsunami() {
  if (tsunamiCache) return tsunamiCache;
  try {
    const list = await fetchJSON(TSU_LIST_URL);
    const sorted = list.slice().sort((a, b) => new Date(b.rdt) - new Date(a.rdt)).slice(0, 8);
    const results = await Promise.allSettled(sorted.map((e) => fetchJSON(TSU_DETAIL_BASE + e.json)));
    const zones = new Map();
    let okCount = 0;
    results.forEach((res) => {
      if (res.status !== 'fulfilled') return;
      okCount++;
      const d = res.value;
      const head = d.Head || {};
      const fc = d.Body && d.Body.Tsunami && d.Body.Tsunami.Forecast;
      if (!fc || !fc.Item) return;
      const items = Array.isArray(fc.Item) ? fc.Item : [fc.Item];
      items.forEach((item) => {
        const area = item.Area || {};
        const kind = (item.Category && item.Category.Kind) || {};
        if (!area.Name || zones.has(area.Name)) return;
        zones.set(area.Name, {
          kindName: kind.Name || '',
          kindCode: kind.Code || '',
          rdt: head.ReportDateTime || '',
          valid: head.ValidDateTime || '',
          headline: (head.Headline && head.Headline.Text) || ''
        });
      });
    });
    if (!okCount && sorted.length) throw new Error('detail fetch failed');
    tsunamiCache = { zones: zones, fetchedAt: stampNow() };
  } catch (err) {
    tsunamiCache = { error: true, fetchedAt: stampNow() };
  }
  return tsunamiCache;
}
function isAdvisory(rec) {
  if (!rec) return false;
  if (['51', '52', '53'].indexOf(rec.kindCode) >= 0) return true;
  return rec.kindName.indexOf('大津波警報') >= 0 ||
    rec.kindName.indexOf('津波警報') >= 0 ||
    rec.kindName.indexOf('津波注意報') >= 0;
}
async function renderTsunami() {
  const body = $('tsunami-body'), fetched = $('tsunami-fetched');
  body.innerHTML = '<p class="loading">取得中…</p>';
  fetched.textContent = '';
  const data = await loadTsunami();
  if (data.error) {
    body.innerHTML = '<p class="error">津波の発表状況を取得できませんでした。' +
      '<a href="' + TSU_PAGE_URL + '" target="_blank" rel="noopener">気象庁の津波情報ページ</a>で直接確認してください。</p>';
    fetched.textContent = '取得失敗：' + data.fetchedAt;
    return;
  }
  const zone = currentPlace.zone;
  const rec = data.zones.get(zone);
  const now = new Date();
  const stillValid = rec && (!rec.valid || new Date(rec.valid) > now);
  if (rec && isAdvisory(rec) && stillValid) {
    body.innerHTML = '<div class="alert"><p class="kind">' + esc(rec.kindName) + '</p>' +
      '<p>対象：' + esc(zone) + '<br>発表：' + fmtDT(rec.rdt) +
      (rec.valid ? '<br>有効期限：' + fmtDT(rec.valid) : '') + '</p>' +
      (rec.headline ? '<p>' + esc(rec.headline) + '</p>' : '') +
      '<p>詳細は<a href="' + TSU_PAGE_URL + '" target="_blank" rel="noopener">気象庁の津波情報ページ</a>で確認してください。</p></div>';
  } else {
    let html = '<p>現在、<strong>' + esc(zone) + '</strong>に津波注意報・警報は発表されていません。</p>';
    if (rec && !isAdvisory(rec) && stillValid) {
      html += '<p class="note">なお、この予報区には「' + esc(rec.kindName) + '」が発表されています（' +
        fmtDT(rec.rdt) + '発表）。</p>';
    } else if (rec && !stillValid) {
      html += '<p class="note">直近の発表（' + esc(rec.kindName) + '）は有効期限（' +
        fmtDT(rec.valid) + '）を過ぎています。</p>';
    }
    body.innerHTML = html;
  }
  fetched.textContent = '気象庁 津波情報より取得：' + data.fetchedAt;
}

/* ---------- 天気・風・波 ---------- */
const WMO = {
  0: '快晴', 1: '晴れ', 2: '晴れ時々くもり', 3: 'くもり', 45: '霧', 48: '霧',
  51: '弱い霧雨', 53: '霧雨', 55: '霧雨', 56: '着氷性の霧雨', 57: '着氷性の霧雨',
  61: '弱い雨', 63: '雨', 65: '強い雨', 66: '着氷性の雨', 67: '着氷性の雨',
  71: '弱い雪', 73: '雪', 75: '強い雪', 77: '雪あられ',
  80: 'にわか雨（弱）', 81: 'にわか雨', 82: 'にわか雨（強）',
  85: 'にわか雪', 86: 'にわか雪', 95: '雷雨', 96: '雷雨（ひょうを伴う）', 99: '雷雨（ひょうを伴う）'
};
function ms(kmh) { return kmh == null ? '—' : (kmh / 3.6).toFixed(1) + ' m/s'; }
async function renderWeatherWave() {
  const wBody = $('weather-body'), wF = $('weather-fetched');
  const vBody = $('wave-body'), vF = $('wave-fetched');
  wBody.innerHTML = '<p class="loading">取得中…</p>';
  vBody.innerHTML = '<p class="loading">取得中…</p>';
  wF.textContent = ''; vF.textContent = '';
  const lat = currentPlace.lat, lon = currentPlace.lon, date = currentDate;
  const fUrl = 'https://api.open-meteo.com/v1/forecast?latitude=' + lat + '&longitude=' + lon +
    '&daily=weather_code,temperature_2m_max,temperature_2m_min,precipitation_probability_max,' +
    'wind_speed_10m_max,wind_gusts_10m_max&timezone=Asia%2FTokyo&forecast_days=10';
  const mUrl = 'https://marine-api.open-meteo.com/v1/marine?latitude=' + lat + '&longitude=' + lon +
    '&daily=wave_height_max&timezone=Asia%2FTokyo&forecast_days=10';
  const results = await Promise.allSettled([fetchJSON(fUrl), fetchJSON(mUrl)]);
  const stamp = stampNow();
  if (results[0].status === 'fulfilled') {
    const d = results[0].value.daily;
    const i = d.time.indexOf(date);
    if (i >= 0) {
      wBody.innerHTML = '<table class="kv">' +
        '<tr><th>天気</th><td>' + esc(WMO[d.weather_code[i]] || '—') + '</td></tr>' +
        '<tr><th>気温</th><td>' + d.temperature_2m_min[i] + '〜' + d.temperature_2m_max[i] + ' ℃</td></tr>' +
        '<tr><th>降水確率（最大）</th><td>' + (d.precipitation_probability_max[i] == null ? '—' : d.precipitation_probability_max[i] + ' %') + '</td></tr>' +
        '<tr><th>最大風速</th><td>' + ms(d.wind_speed_10m_max[i]) + '</td></tr>' +
        '<tr><th>最大瞬間風速</th><td>' + ms(d.wind_gusts_10m_max[i]) + '</td></tr></table>';
    } else {
      wBody.innerHTML = '<p class="error">その日付の予報が取得できませんでした。</p>';
    }
    wF.textContent = 'Open-Meteo 天気予報より取得：' + stamp;
  } else {
    wBody.innerHTML = '<p class="error">天気予報を取得できませんでした。</p>';
  }
  if (results[1].status === 'fulfilled') {
    const d = results[1].value.daily;
    const i = d.time.indexOf(date);
    const v = i >= 0 ? d.wave_height_max[i] : null;
    if (v != null) {
      vBody.innerHTML = '<p>当日の最大波高：<span class="big">' + v.toFixed(2) + ' m</span></p>' +
        '<p class="note">沖合の格子点での予報値です。実際の波は地形や風で変わります。</p>';
    } else {
      vBody.innerHTML = '<p>この地点では波のデータが提供されていません（内湾など）。</p>';
    }
    vF.textContent = 'Open-Meteo 海洋予報より取得：' + stamp;
  } else {
    vBody.innerHTML = '<p class="error">波の予報を取得できませんでした。</p>';
  }
}

/* ---------- 潮汐 ---------- */
async function renderTide() {
  const body = $('tide-body'), fetched = $('tide-fetched');
  body.innerHTML = '<p class="loading">取得中…</p>';
  fetched.textContent = '';
  const t = currentPlace.tide;
  const parts = currentDate.split('-');
  const url = 'https://tide736.net/api/get_tide.php?pc=' + t.pc + '&hc=' + t.hc +
    '&yr=' + parts[0] + '&mn=' + Number(parts[1]) + '&dy=' + Number(parts[2]) + '&rg=day';
  try {
    const j = await fetchJSON(url);
    const chart = j.tide && j.tide.chart && j.tide.chart[currentDate];
    if (!chart) throw new Error('no chart');
    const portName = (j.tide.port && j.tide.port.harbor_namej) || t.name;
    const fmtList = (arr) => (arr && arr.length)
      ? arr.map((x) => x.time + '（' + Math.round(x.cm) + 'cm）').join('、')
      : '—';
    let html = '<table class="kv">' +
      '<tr><th>港</th><td>' + esc(portName) + '（' + esc(currentPlace.name) + 'から約' + t.distKm + 'km）</td></tr>';
    if (chart.moon && chart.moon.title) {
      html += '<tr><th>潮</th><td>' + esc(chart.moon.title) + '</td></tr>';
    }
    html += '<tr><th>満潮</th><td>' + esc(fmtList(chart.flood)) + '</td></tr>' +
      '<tr><th>干潮</th><td>' + esc(fmtList(chart.edd)) + '</td></tr>';
    if (chart.sun) {
      html += '<tr><th>日の出／日の入り</th><td>' + esc(chart.sun.rise) + '／' + esc(chart.sun.set) + '</td></tr>';
    }
    html += '</table><p class="note">潮位は計算値です。公式の潮汐表（海上保安庁）の代替にはなりません。</p>';
    body.innerHTML = html;
    fetched.textContent = 'tide736 潮汐APIより取得：' + stampNow();
  } catch (err) {
    body.innerHTML = '<p class="error">潮汐データを取得できませんでした。' +
      '<a href="https://tide736.net/" target="_blank" rel="noopener">tide736.net</a>で「' +
      esc(t.name) + '」の潮汐を確認してください。</p>' +
      '<p class="note">潮汐APIは個人運営の無料サービスのため、混雑時などに取得できないことがあります。他の項目はそのまま確認できます。</p>';
    fetched.textContent = '';
  }
}

/* ---------- 全体更新 ---------- */
function refreshAll() {
  if (!currentPlace) return;
  renderTsunami();
  renderQuake();
  renderWeatherWave();
  renderTide();
}

/* ---------- 初期化 ---------- */
(function init() {
  const dateInput = $('date');
  const today = new Date();
  const max = new Date(today.getTime() + 7 * 86400000);
  dateInput.min = dateStrOf(today);
  dateInput.max = dateStrOf(max);
  dateInput.value = currentDate;
  dateInput.addEventListener('change', () => {
    currentDate = dateInput.value || currentDate;
    renderWeatherWave();
    renderTide();
  });
  const searchInput = $('search');
  searchInput.addEventListener('focus', openList);
  searchInput.addEventListener('input', openList);
  document.addEventListener('click', (e) => {
    if (!e.target.closest('#search, #place-list')) closeList();
  });
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') closeList();
  });
  $('page-fetched').textContent = 'このページの情報は、開いた時点で各出典から取得しています。';
  const def = ALL_PLACES.find((p) => p.name === '白浜大浜海水浴場') || ALL_PLACES[0];
  selectPlace(def);
})();
