(() => {
  "use strict";

  const DB_NAME = "inkwidget3-local";
  const DB_VERSION = 1;
  const STORE = "app";
  const TAB_TITLES = { player: "プレイヤー", battle: "バトル", salmon: "サーモンラン", analysis: "分析", settings: "設定" };
  const $ = (selector, root = document) => root.querySelector(selector);
  const esc = value => String(value ?? "").replace(/[&<>"']/g, char => ({
    "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;"
  })[char]);
  const fmt = value => value === undefined || value === null || value === "" ? "—" : esc(value);
  const nowText = () => new Intl.DateTimeFormat("ja-JP", { dateStyle: "medium", timeStyle: "short" }).format(new Date());
  const sampleData = () => ({
    profile: { name: "イカメンテナンス", title: "イカのかけら拾い屋", plate: "メロンソーダ", badges: ["バトル好き", "毎日プレイ"], updatedAt: "デモデータ" },
    friends: [
      { name: "タコスタジアム", online: true, status: "ナワバリバトル", stage: "キンメダイ美術館" },
      { name: "ホタルのアトリエ", online: true, status: "待機中" },
      { name: "エビセン", online: false, lastOnline: "昨日" },
      { name: "シャケトメ", online: false, lastOnline: "12月19日" }
    ],
    battles: [
      { id: "b-101", date: "2026-12-21T02:25:00", type: "レギュラーマッチ", rule: "ナワバリバトル", stage: "キンメダイ美術館", weapon: "スプラローラー", result: "WIN", paint: 1402, kill: 8, assist: 2, death: 4, special: 3, teamPaint: 64, enemyPaint: 36, awards: ["塗りポイント No.1", "スペシャル No.1"], players: [
        { name: "イカメンテナンス", team: "自分", weapon: "スプラローラー", kill: 8, death: 4, special: 3, paint: 1402, self: true },
        { name: "タコスタジアム", team: "自分", weapon: "シャープマーカー", kill: 11, death: 5, special: 2, paint: 1280 },
        { name: "ウツボツインズ", team: "自分", weapon: "ダイナモローラー", kill: 7, death: 6, special: 3, paint: 1170 },
        { name: "イカサマ", team: "自分", weapon: "ラピッドブラスター", kill: 9, death: 5, special: 2, paint: 1020 },
        { name: "タコトレーラー", team: "相手", weapon: "ドライブワイパー", kill: 6, death: 8, special: 2, paint: 480 },
        { name: "ホタルのアトリエ", team: "相手", weapon: "スプラシューター", kill: 5, death: 7, special: 2, paint: 420 },
        { name: "エビセン", team: "相手", weapon: "ホクサイ", kill: 4, death: 9, special: 1, paint: 310 },
        { name: "シャケトメ", team: "相手", weapon: "ヒッセン", kill: 3, death: 10, special: 1, paint: 250 }
      ] },
      { id: "b-100", date: "2026-12-20T23:48:00", type: "バンカラマッチ", rule: "ガチエリア", stage: "マテガイ放水路", weapon: "スプラローラー", result: "LOSE", count: "0 - 2", paint: 824, kill: 7, assist: 1, death: 9, special: 2, awards: ["キル&アシスト No.1"], players: [
        { name: "イカメンテナンス", team: "自分", weapon: "スプラローラー", kill: 7, death: 9, special: 2, paint: 824, self: true },
        { name: "タコスタジアム", team: "自分", weapon: "シャープマーカー", kill: 8, death: 7, special: 3, paint: 790 },
        { name: "ウツボツインズ", team: "自分", weapon: "ダイナモローラー", kill: 5, death: 8, special: 2, paint: 620 },
        { name: "イカサマ", team: "自分", weapon: "ラピッドブラスター", kill: 6, death: 8, special: 1, paint: 590 }
      ] },
      { id: "b-099", date: "2026-12-20T21:12:00", type: "イベントマッチ", rule: "ガチヤグラ", stage: "ユノハナ大渓谷", weapon: "スプラローラー", result: "WIN", count: "65 - 58", paint: 946, kill: 12, assist: 3, death: 6, special: 4, awards: ["キル&アシスト No.1"], players: [] },
      { id: "b-098", date: "2026-12-19T20:01:00", type: "バンカラマッチ", rule: "ガチホコバトル", stage: "ナメロウ金属", weapon: "スプラローラー", result: "WIN", count: "100 - 0", paint: 1002, kill: 9, assist: 2, death: 5, special: 3, awards: ["カウント進行 No.1"], players: [] }
    ],
    jobs: [
      { id: "s-101", date: "2026-12-21T01:10:00", type: "レギュラーバイト", stage: "シェケナダム", result: "クリア", danger: 70, gold: 28, red: 52, rescue: 3, death: 1, bosses: 12, waves: [
        { quota: 8, delivered: 8, tide: "通常", special: "ラッシュ", players: ["イカメンテナンス", "タコスタジアム", "ウツボツインズ", "イカサマ"] },
        { quota: 9, delivered: 9, tide: "干潮", special: "", players: ["イカメンテナンス", "タコスタジアム", "ウツボツインズ", "イカサマ"] },
        { quota: 10, delivered: 11, tide: "満潮", special: "霧", players: ["イカメンテナンス", "タコスタジアム", "ウツボツインズ", "イカサマ"] }
      ] },
      { id: "s-100", date: "2026-12-19T20:10:00", type: "ビッグラン", stage: "すじこジャンクション跡", result: "失敗", danger: 100, gold: 38, red: 61, rescue: 2, death: 3, bosses: 18, waves: [
        { quota: 12, delivered: 12, tide: "通常", special: "霧", players: ["イカメンテナンス", "タコスタジアム", "ウツボツインズ", "イカサマ"] },
        { quota: 14, delivered: 14, tide: "満潮", special: "ラッシュ", players: ["イカメンテナンス", "タコスタジアム", "ウツボツインズ", "イカサマ"] },
        { quota: 16, delivered: 12, tide: "干潮", special: "ドスコイ", players: ["イカメンテナンス", "タコスタジアム", "ウツボツインズ", "イカサマ"] },
        { quota: 18, delivered: 16, tide: "満潮", special: "グリル発進", players: ["イカメンテナンス", "タコスタジアム", "ウツボツインズ", "イカサマ"] }
      ] }
    ]
  });

  let db;
  let data;
  let tab = localStorage.getItem("iw3-tab") || "player";
  let detail = null;
  let settingsOpen = false;
  let analysisMode = "battle";
  let filters = {};
  let theme = localStorage.getItem("iw3-theme") || "system";
  const main = $("#main-content");

  function openDatabase() {
    return new Promise((resolve, reject) => {
      const request = indexedDB.open(DB_NAME, DB_VERSION);
      request.onupgradeneeded = () => request.result.createObjectStore(STORE);
      request.onsuccess = () => resolve(request.result);
      request.onerror = () => reject(request.error);
    });
  }
  function read(key) {
    return new Promise((resolve, reject) => {
      const request = db.transaction(STORE).objectStore(STORE).get(key);
      request.onsuccess = () => resolve(request.result);
      request.onerror = () => reject(request.error);
    });
  }
  function write(key, value) {
    return new Promise((resolve, reject) => {
      const tx = db.transaction(STORE, "readwrite");
      tx.objectStore(STORE).put(value, key);
      tx.oncomplete = resolve;
      tx.onerror = () => reject(tx.error);
      tx.onabort = () => reject(tx.error);
    });
  }
  async function persist() {
    await write("data", data);
    await write("theme", theme);
    await write("tab", tab);
  }
  function toast(message) {
    const node = $("#toast");
    node.textContent = message;
    node.classList.add("show");
    clearTimeout(toast.timer);
    toast.timer = setTimeout(() => node.classList.remove("show"), 2600);
  }
  function heading(title) {
    $("#page-title").textContent = title;
    $("#sync-label").textContent = data?.profile?.updatedAt === "デモデータ" ? "デモデータ・端末内保存" : "この端末のデータ";
  }
  function section(title, meta = "") {
    return `<div class="section-title"><h2>${title}</h2><span>${meta}</span></div>`;
  }
  function panel(content, classes = "") {
    return `<section class="panel ${classes}">${content}</section>`;
  }
  function avatar(name) {
    const initials = [...String(name || "イカ")].slice(0, 1).join("");
    return `<span class="avatar" aria-hidden="true">${esc(initials)}</span>`;
  }
  function notice() {
    return `<aside class="notice"><span><b>デモ表示中</b><br>Nintendo連携は未接続です。実データの取得や外部送信は行っていません。</span><button data-action="auth-info">連携について</button></aside>`;
  }
  function playerPage() {
    heading(TAB_TITLES.player);
    const profile = data.profile;
    const friends = [...data.friends].sort((a, b) => Number(b.online) - Number(a.online));
    const online = friends.filter(friend => friend.online).length;
    return notice() +
      panel(`<div class="profile">${avatar(profile.name)}<div class="profile-copy"><span class="eyebrow">PLAYER PROFILE</span><h2>${fmt(profile.name)}</h2><p>${fmt(profile.title)}</p><div class="badge-row">${profile.badges.map(badge => `<span class="badge">${fmt(badge)}</span>`).join("")}</div></div><span aria-hidden="true">›</span></div>`) +
      panel(`<div class="profile-meta"><div><small>プレート</small><b>${fmt(profile.plate)}</b></div><div><small>最終更新</small><b>${fmt(profile.updatedAt)}</b></div></div>`) +
      section("フレンド", `オンライン ${online} / ${friends.length}人`) +
      panel(friends.length ? friends.map(friend => `<div class="friend-row">${avatar(friend.name)}<div class="friend-copy"><b>${fmt(friend.name)}</b><small>${fmt(friend.online ? friend.status : `最終オンライン ${friend.lastOnline}`)}${friend.stage ? ` · ${fmt(friend.stage)}` : ""}</small></div><span class="presence ${friend.online ? "online" : ""}">${friend.online ? "オンライン" : "オフライン"}</span></div>`).join("") : `<div class="empty">フレンドがいません</div>`);
  }
  function filterOptions(kind, key, rows, label) {
    const values = key === "special"
      ? rows.flatMap(row => (row.waves || []).map(wave => wave.special))
      : rows.map(row => row[key]);
    const options = [...new Set(values.filter(Boolean))].sort((a, b) => String(a).localeCompare(String(b), "ja"));
    return `<div class="filter"><label>${label}</label><select data-filter="${key}" aria-label="${label}"><option value="">すべて</option>${options.map(value => `<option value="${esc(value)}" ${filters[key] === value ? "selected" : ""}>${fmt(value)}</option>`).join("")}</select></div>`;
  }
  function filterBar(kind, rows) {
    const defs = kind === "battle"
      ? [["type", "バトルの種類"], ["rule", "ルール"], ["stage", "ステージ"], ["weapon", "ブキ"]]
      : [["type", "バイトの種類"], ["stage", "ステージ"], ["special", "スペシャル"]];
    return `<div class="filters">${defs.map(([key, label]) => filterOptions(kind, key, rows, label)).join("")}<button class="clear-filter" data-action="clear-filters">リセット</button></div>`;
  }
  function matchesFilters(row, keys) {
    return keys.every(key => {
      if (!filters[key]) return true;
      if (key === "special") return row.waves.some(wave => wave.special === filters[key]);
      return row[key] === filters[key];
    });
  }
  function recordCard(row, kind) {
    const battle = kind === "battle";
    const win = battle ? row.result === "WIN" : row.result === "クリア";
    const summary = battle ? `${row.kill} K · ${row.death} D · ${row.special} SP` : `${row.gold} 金イクラ · WAVE ${row.waves.length}`;
    const subtitle = battle ? `${row.type} · ${row.rule}` : `${row.type} · 危険度 ${row.danger}%`;
    const score = battle ? row.count || `${row.teamPaint || "—"}% : ${row.enemyPaint || "—"}%` : summary;
    return `<button class="record" data-open="${kind}" data-id="${esc(row.id)}"><span class="result-icon ${win ? "win" : ""}">${win ? "✓" : "×"}</span><span class="record-main"><b>${fmt(row.stage)}</b><small>${fmt(subtitle)}</small><strong>${fmt(score)}</strong><small>${fmt(summary)}</small></span><span class="record-tail"><span class="result-pill ${win ? "win" : ""}">${fmt(row.result)}</span>›</span></button>`;
  }
  function listPage(kind) {
    const battle = kind === "battle";
    heading(TAB_TITLES[kind]);
    const source = battle ? data.battles : data.jobs;
    const keys = battle ? ["type", "rule", "stage", "weapon"] : ["type", "stage", "special"];
    const rows = source.filter(row => matchesFilters(row, keys)).sort((a, b) => b.date.localeCompare(a.date));
    let markup = notice() + `<div class="section-title"><h2>${rows.length}<span> 件の記録</span></h2><span>${battle ? "BATTLE HISTORY" : "SALMON RUN HISTORY"}</span></div>` + filterBar(kind, source);
    let lastDate = "";
    for (const row of rows) {
      const day = row.date.slice(0, 10);
      if (day !== lastDate) markup += `<h3 class="day-heading">${esc(day)}</h3>`;
      markup += panel(recordCard(row, kind), "record-list");
      lastDate = day;
    }
    if (!rows.length) markup += panel(`<div class="empty">${source.length ? "条件に一致する記録がありません" : "記録がありません"}</div>`);
    return markup;
  }
  function toolbar(title, position, total) {
    return `<div class="toolbar"><button class="back" data-action="back">‹ 戻る</button><strong>${fmt(title)}</strong><button class="step" data-action="previous" ${position <= 0 ? "disabled" : ""} aria-label="古い記録">‹</button><button class="step" data-action="next" ${position >= total - 1 ? "disabled" : ""} aria-label="新しい記録">›</button></div>`;
  }
  function battleDetail(row) {
    const sorted = [...data.battles].sort((a, b) => a.date.localeCompare(b.date));
    const index = sorted.findIndex(item => item.id === row.id);
    const left = Number(row.teamPaint || 0);
    const right = Number(row.enemyPaint || 0);
    const teams = ["自分", "相手"];
    const players = row.players || [];
    let markup = toolbar(new Date(row.date).toLocaleString("ja-JP"), index, sorted.length) +
      `<div class="stage"><small>${fmt(row.type)} · ${fmt(row.rule)}</small><h2>${fmt(row.stage)}</h2><span>${fmt(row.result)}</span></div>` +
      panel(`<div class="score-label"><span>自分のチーム</span><span>相手チーム</span></div><div class="score-values"><b>${left ? `${left}%` : fmt(row.count)}</b><b>${right ? `${right}%` : ""}</b></div>${left && right ? `<div class="scorebar"><i style="width:${left}%"></i></div>` : ""}`);
    for (const team of teams) {
      const teamPlayers = players.filter(player => player.team === team);
      if (!teamPlayers.length) continue;
      markup += `<div class="team-head"><i style="background:${team === "自分" ? "var(--pink)" : "var(--cyan)"}"></i>${team}のチーム <span style="margin-left:auto">${teamPlayers.length}人</span></div>` +
        panel(teamPlayers.map(player => `<button class="player-row ${player.self ? "self" : ""}" data-player="${esc(player.name)}">${avatar(player.name)}<span class="player-name"><b>${fmt(player.name)}</b><small>${fmt(player.weapon)}</small></span><span class="player-metrics">K ${fmt(player.kill)}　D ${fmt(player.death)}<small>SP ${fmt(player.special)} · ${fmt(player.paint)}p</small></span>›</button>`).join(""), "roster");
    }
    if (row.awards?.length) markup += section("自分の表彰") + panel(row.awards.map(award => `<div class="award"><span>★</span>${fmt(award)}</div>`).join(""));
    return markup;
  }
  function salmonDetail(row) {
    const sorted = [...data.jobs].sort((a, b) => a.date.localeCompare(b.date));
    const index = sorted.findIndex(item => item.id === row.id);
    const waves = row.waves.slice(0, row.type === "ビッグラン" || row.type === "バイトチームコンテスト" ? 5 : 3);
    return toolbar(new Date(row.date).toLocaleString("ja-JP"), index, sorted.length) +
      panel(`<span class="eyebrow">${fmt(row.type)} · ${fmt(row.date.slice(0, 10))}</span><h2>${fmt(row.stage)}</h2><div class="profile-meta"><div><small>結果</small><b>${fmt(row.result)}</b></div><div><small>危険度</small><b>${fmt(row.danger)}%</b></div><div><small>金イクラ</small><b>${fmt(row.gold)}</b></div><div><small>赤イクラ</small><b>${fmt(row.red)}</b></div></div>`) +
      section("WAVE", `${waves.length} WAVE`) +
      waves.map((wave, index) => panel(`<div class="wave-head"><b>WAVE ${index + 1}</b><span>${fmt(wave.tide)}</span></div><div class="wave-stats"><div><small>納品数 / ノルマ</small><b>${fmt(wave.delivered)} / ${fmt(wave.quota)}</b></div><div><small>特殊WAVE</small><b>${fmt(wave.special)}</b></div></div><div class="chips">${wave.players.map(name => `<span class="chip">${fmt(name)}</span>`).join("")}</div>`, "wave")).join("") +
      section("個人記録") +
      panel(`<div class="stat-grid">${[["金イクラ", row.gold], ["赤イクラ", row.red], ["救助", row.rescue], ["デス", row.death], ["オオモノ", row.bosses]].map(([label, value]) => `<div class="stat"><small>${label}</small><b>${fmt(value)}</b></div>`).join("")}</div>`);
  }
  function average(rows, key) {
    const values = rows.map(row => Number(row[key])).filter(Number.isFinite);
    return values.length ? (values.reduce((sum, value) => sum + value, 0) / values.length).toFixed(1) : "—";
  }
  function analysisPage() {
    heading(TAB_TITLES.analysis);
    const battle = analysisMode === "battle";
    const records = battle ? data.battles : data.jobs;
    const wins = records.filter(record => battle ? record.result === "WIN" : record.result === "クリア").length;
    const total = records.length;
    const percentage = total ? (wins / total * 100).toFixed(1) : "—";
    if (battle) {
      const stats = [["勝率", `${percentage}${total ? "%" : ""}`], ["平均キル", average(records, "kill")], ["平均デス", average(records, "death")], ["平均SP", average(records, "special")], ["平均塗り", average(records, "paint")]];
      const grouped = [...new Set(records.map(record => record.weapon))].map(weapon => {
        const rows = records.filter(record => record.weapon === weapon);
        const winsForWeapon = rows.filter(record => record.result === "WIN").length;
        const ratio = rows.length ? Math.round(winsForWeapon / rows.length * 100) : 0;
        return `<div class="bar-row"><span>${fmt(weapon)}</span><div class="bar-track"><i style="width:${ratio}%"></i></div><b>${ratio}%</b></div>`;
      }).join("");
      return notice() + `<div class="segmented"><button class="active" data-analysis="battle">バトル</button><button data-analysis="salmon">サーモンラン</button></div>` +
        panel(`<div class="stat-grid">${stats.map(([label, value]) => `<div class="stat"><small>${label}</small><b>${value}</b></div>`).join("")}</div>`) +
        section("ブキ別勝率") + panel(grouped || `<div class="empty">分析できる記録がありません</div>`);
    }
    const stats = [["成功率", `${percentage}${total ? "%" : ""}`], ["平均金イクラ", average(records, "gold")], ["平均赤イクラ", average(records, "red")], ["平均救助数", average(records, "rescue")], ["平均デス数", average(records, "death")]];
    return notice() + `<div class="segmented"><button data-analysis="battle">バトル</button><button class="active" data-analysis="salmon">サーモンラン</button></div>` +
      panel(`<div class="stat-grid">${stats.map(([label, value]) => `<div class="stat"><small>${label}</small><b>${value}</b></div>`).join("")}</div>`) +
      section("ステージ別記録") + data.jobs.map(job => panel(`<div class="settings-row"><b>${fmt(job.stage)}</b><span>${fmt(job.result)} · ${fmt(job.gold)} 金イクラ</span></div>`)).join("");
  }
  function settingsPage() {
    heading(TAB_TITLES.settings);
    const accountStatus = `<div class="settings-row"><div><b>Nintendo Account</b><small>認証機能は未接続です。パスワード等の入力を求めることはありません。</small></div><span class="presence">未接続</span></div><button class="wide-button" data-action="auth-info">ⓘ　連携について</button>`;
    const dataActions = `<div class="settings-row"><div><b>保存データ</b><small>この端末のIndexedDBに保存しています。</small></div><b>${data.battles.length + data.jobs.length}件</b></div><button class="wide-button" data-action="export">⇧　JSONバックアップを保存</button><button class="wide-button" data-action="import">⇩　JSONバックアップを復元</button><button class="wide-button danger" data-action="delete">⌫　保存データを削除</button>`;
    const display = `<div class="settings-row"><div><b>テーマ</b><small>ライト・ダーク・端末設定</small></div><select class="setting-select" id="theme-select"><option value="system" ${theme === "system" ? "selected" : ""}>端末設定に従う</option><option value="light" ${theme === "light" ? "selected" : ""}>ライト</option><option value="dark" ${theme === "dark" ? "selected" : ""}>ダーク</option></select></div>`;
    const about = `<div class="settings-row"><div><b>アプリ</b><small>イカウィジェット3 · Preview</small></div><span>v0.1.0</span></div><div class="settings-row"><div><b>データとプライバシー</b><small>デモデータは端末内だけで使用します。サーバー送信や通知はありません。</small></div></div>`;
    return section("アカウント管理") + panel(accountStatus) + section("データ管理") + panel(dataActions) + section("表示設定") + panel(display) + section("アプリ情報") + panel(about);
  }
  function playerDetail(name) {
    heading("プレイヤー詳細");
    return `<div class="toolbar"><button class="back" data-action="back">‹ 戻る</button><strong>プレイヤー詳細</strong></div>` +
      panel(`<div class="profile">${avatar(name)}<div class="profile-copy"><span class="eyebrow">BATTLE PLAYER</span><h2>${fmt(name)}</h2><p>このバトルの参加プレイヤー</p></div></div>`) +
      section("このバトルの成績") + panel(`<div class="empty">このデモ記録には、プレイヤー個別の装備・成績情報は含まれていません。</div>`);
  }
  function render() {
    if (detail?.type === "player") {
      main.innerHTML = playerDetail(detail.name);
    } else if (detail?.type === "battle") {
      const row = data.battles.find(item => item.id === detail.id);
      main.innerHTML = row ? battleDetail(row) : playerPage();
    } else if (detail?.type === "salmon") {
      const row = data.jobs.find(item => item.id === detail.id);
      main.innerHTML = row ? salmonDetail(row) : listPage("salmon");
    } else if (settingsOpen) {
      main.innerHTML = settingsPage();
    } else {
      main.innerHTML = tab === "player" ? playerPage() :
        tab === "battle" || tab === "salmon" ? listPage(tab) : analysisPage();
    }
    document.querySelectorAll(".tab").forEach(button => button.classList.toggle("active", !settingsOpen && !detail && button.dataset.tab === tab));
  }
  function applyTheme() {
    const dark = theme === "dark" || (theme === "system" && matchMedia("(prefers-color-scheme: dark)").matches);
    document.body.classList.toggle("dark", dark);
  }
  function download(filename, contents, type) {
    const url = URL.createObjectURL(new Blob([contents], { type }));
    const link = document.createElement("a");
    link.href = url;
    link.download = filename;
    link.click();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
  }
  function exportBackup() {
    const backup = { format: "inkwidget3-backup", version: 1, createdAt: new Date().toISOString(), data };
    download(`InkWidget3_backup_${new Date().toISOString().slice(0, 10)}.json`, JSON.stringify(backup, null, 2), "application/json");
    toast("バックアップを作成しました");
  }
  async function importBackup(file) {
    try {
      const parsed = JSON.parse(await file.text());
      const incoming = parsed?.format === "inkwidget3-backup" ? parsed.data : parsed;
      if (!incoming || !Array.isArray(incoming.battles) || !Array.isArray(incoming.jobs)) throw new Error("invalid_backup");
      if (!confirm("バックアップの記録を既存データへ統合しますか？")) return;
      const merge = (current, added) => {
        const records = new Map(current.map(item => [String(item.id), item]));
        for (const item of added) {
          if (!item || typeof item.id !== "string") continue;
          records.set(item.id, { ...records.get(item.id), ...item });
        }
        return [...records.values()].sort((a, b) => String(b.date || "").localeCompare(String(a.date || "")));
      };
      data = {
        profile: incoming.profile || data.profile,
        friends: Array.isArray(incoming.friends) ? incoming.friends : data.friends,
        battles: merge(data.battles, incoming.battles),
        jobs: merge(data.jobs, incoming.jobs)
      };
      await persist();
      detail = null;
      settingsOpen = false;
      render();
      toast("バックアップを統合しました");
    } catch {
      toast("ファイルを読み込めません。対応するJSONバックアップを選んでください");
    } finally {
      $("#restore-file").value = "";
    }
  }
  async function moveDetail(direction) {
    if (!detail || !["battle", "salmon"].includes(detail.type)) return;
    const rows = [...(detail.type === "battle" ? data.battles : data.jobs)].sort((a, b) => a.date.localeCompare(b.date));
    const index = rows.findIndex(row => row.id === detail.id);
    const next = rows[index + direction];
    if (next) {
      detail.id = next.id;
      render();
      main.scrollTop = 0;
      window.scrollTo(0, 0);
    }
  }
  async function init() {
    try {
      db = await openDatabase();
      data = await read("data") || sampleData();
      theme = await read("theme") || theme;
      tab = await read("tab") || tab;
      await persist();
    } catch {
      data = sampleData();
      toast("端末ストレージに接続できません。デモ表示で起動しました");
    }
    if (!TAB_TITLES[tab] || tab === "settings") tab = "player";
    applyTheme();
    render();
    if ("serviceWorker" in navigator && location.protocol !== "file:") {
      navigator.serviceWorker.register("./sw.js").catch(() => {});
    }
  }

  document.addEventListener("click", async event => {
    const target = event.target.closest("button");
    if (!target) return;
    if (target.matches("[data-tab]")) {
      detail = null;
      settingsOpen = false;
      tab = target.dataset.tab;
      filters = {};
      await persist().catch(() => {});
      render();
      return;
    }
    if (target.id === "settings-button") {
      detail = null;
      settingsOpen = !settingsOpen;
      render();
      return;
    }
    if (target.id === "backup-button") {
      exportBackup();
      return;
    }
    if (target.id === "refresh-button") {
      toast("実データの同期は未接続です。Nintendo連携は行っていません");
      return;
    }
    if (target.dataset.open) {
      detail = { type: target.dataset.open, id: target.dataset.id };
      settingsOpen = false;
      render();
      main.focus();
      window.scrollTo(0, 0);
      return;
    }
    if (target.dataset.player) {
      detail = { type: "player", name: target.dataset.player };
      render();
      window.scrollTo(0, 0);
      return;
    }
    if (target.dataset.action === "back") {
      detail = null;
      render();
      return;
    }
    if (target.dataset.action === "previous") return moveDetail(-1);
    if (target.dataset.action === "next") return moveDetail(1);
    if (target.dataset.action === "clear-filters") {
      filters = {};
      render();
      return;
    }
    if (target.dataset.action === "auth-info") {
      alert("Nintendo Account連携はまだ有効ではありません。このアプリはNintendoのパスワードを収集せず、外部サービスへ認証情報を送信しません。");
      return;
    }
    if (target.dataset.action === "export") {
      exportBackup();
      return;
    }
    if (target.dataset.action === "import") {
      $("#restore-file").click();
      return;
    }
    if (target.dataset.action === "delete") {
      if (!confirm("この端末に保存されたアプリデータをすべて削除しますか？")) return;
      data = sampleData();
      await write("data", data).catch(() => {});
      render();
      toast("保存データを初期状態に戻しました");
    }
  });
  document.addEventListener("change", async event => {
    if (event.target.matches("[data-filter]")) {
      filters[event.target.dataset.filter] = event.target.value;
      render();
    }
    if (event.target.id === "theme-select") {
      theme = event.target.value;
      localStorage.setItem("iw3-theme", theme);
      await write("theme", theme).catch(() => {});
      applyTheme();
      render();
    }
    if (event.target.id === "restore-file" && event.target.files?.[0]) importBackup(event.target.files[0]);
  });
  matchMedia("(prefers-color-scheme: dark)").addEventListener?.("change", () => {
    if (theme === "system") applyTheme();
  });
  init();
})();
