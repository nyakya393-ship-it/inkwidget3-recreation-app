# イカウィジェット3再現アプリ — PWA版（v0.3.0）

公開URL（静的・Nintendo連携なし）: https://nyakya393-ship-it.github.io/inkwidget3-recreation-app/
公開URL（Cloudflare Worker・Nintendo連携あり）: https://inkwidget3-recreation-app.nyakya393.workers.dev/


仕様書 v1.4 に沿って作ったサンプルデータ動作版のPWAパッケージです。Nintendoアカウント連携・nxapi・Cloudflare API は仕様書の技術検証待ちのため未実装で、外部への通信は行いません。

## ファイル構成

```text
index.html                    アプリ本体（単一HTML・CSS/JS内蔵）
manifest.webmanifest          PWAマニフェスト
sw.js                         Service Worker（アプリシェルのキャッシュ）
assets/icons/
  icon-192.png                192x192 アイコン
  icon-512.png                512x512 アイコン
  icon-maskable-512.png       maskable アイコン
  apple-touch-icon.png        iOS ホーム画面用 180x180
  favicon.svg                 ファビコン
```

## ローカルでの試し方

Service Worker は `http(s)://` でのみ動作します（ファイルを直接開くと通常のWebアプリとして動きます）。

```bash
cd pwa
python3 -m http.server 8080
```

ブラウザーで `http://localhost:8080/` を開きます。

- Chrome / Edge（PC）: アドレスバー右のインストールアイコン、または設定画面の「ホーム画面に追加」から追加できます。
- iPhone / iPad: Safari で開き、共有メニュー →「ホーム画面に追加」。
- オフライン確認: 一度読み込んだあとネットワークを切って再読み込みすると、保存済みデータとアプリシェルが表示されます。

## 更新の仕組み

1. 新しい `sw.js` を配置すると、ブラウザーが新しい Service Worker を取得します。
2. 新しいキャッシュの準備ができると、画面に「新しいバージョンがあります [更新]」バナーが表示されます。
3. 「更新」を押すと切り替わり、再読み込み後に旧キャッシュを整理します。取得に失敗した場合は現在のバージョンを維持します。

アプリの更新、ゲームデータ、画像キャッシュは別々に扱います（ゲームデータは端末内 IndexedDB に保存）。

## 公開する場合

仕様書 v1.4 の方針では Cloudflare Workers（Static Assets）が第一候補です。既存の GitHub リポジトリ・本番環境を変更する場合は、ユーザーの明示的な許可を得てから行ってください。`pwa/` 配下のファイルをそのまま静的アセットとして配置すれば動作します。


## Nintendo連携（Cloudflare Worker版）

Nintendo Account連携・SplatNet 3データ同期は、同一オリジンの Cloudflare Worker（`src/`）とD1で動作します。GitHub Pagesの静的配信では連携APIがないため利用できません。

- 構成: `index.html`（フロント）/ `src/worker.js`・`auth.js`・`znca.js`・`splatnet.js`（認証・同期API）/ `migrations/0001_auth.sql`（D1）
- 必要なシークレット: `AUTH_ENCRYPTION_KEY`（32バイトのランダム値をBase64）、`NXAPI_AUTH_CLIENT_ID`（nxapi-authのPublic Client ID）
- 手順: D1作成 → `migrations/0001_auth.sql` 適用 → Workerにシークレット設定 → デプロイ
- 認証フロー: 同意 → Nintendo公式ログイン → リダイレクトURL貼付 → Coral認証 → SplatNet 3認証 → データ同期
