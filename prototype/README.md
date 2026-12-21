# イカウィジェット3

Splatoon 3の記録を端末で閲覧・管理するPWAの初期版です。

## 起動方法

静的ファイルをHTTPサーバーで配信してください（Service WorkerとIndexedDBは`localhost`またはHTTPSが必要です）。

```sh
python3 -m http.server 4173
```

ブラウザーで `http://localhost:4173` を開きます。依存パッケージ、Nintendo Accountの認証、外部APIへの通信はありません。画面の記録はデモデータです。

## 現在の機能

- プレイヤー、バトル、サーモンラン、分析の4タブ
- バトル・バイトの一覧、複合フィルター、詳細表示
- ブラウザー内IndexedDBへの記録・設定保存
- JSONバックアップの書き出し・復元
- ライト／ダーク／端末設定テーマ
- PWAマニフェストとオフライン用Service Worker
- レスポンシブレイアウト

## 未実装・未検証

Nintendo Account認証、nxapi連携、実ゲームデータの自動取得、Cloudflare Worker/D1、端末登録・ペアリングは接続していません。認証情報の入力・外部送信も行いません。これらは利用条件と技術的安全性を確認するまで有効化しない方針です。
