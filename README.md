# イカウィジェット3再現アプリ — PWA版（v0.2.0）

公開URL: https://nyakya393-ship-it.github.io/inkwidget3-recreation-app/


既存の公開ルートPWAは、サンプルデータで動作する静的版として保持しています。Nintendo Account連携・SplatNetデータ同期を含むモジュール版は [`prototype/`](./prototype/) にあり、Cloudflare Worker/D1を設定した環境でのみ認証・同期を利用できます。実アカウントでの認証と本番デプロイはまだ検証していません。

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

## App

The existing root PWA is preserved. The modular PWA and Worker are available in [`prototype/`](./prototype/). To run the static preview:

```bash
cd prototype
python3 -m http.server 4173
```

Open `http://localhost:4173/`. The prototype uses demo records and local browser storage until configured with a Worker. Nintendo authentication and SplatNet requests require Cloudflare secrets and explicit user consent. Read [Nintendo setup](./docs/NINTENDO_SETUP.md) before configuring real account access.
