# イカウィジェット3

Splatoon 3の記録を端末で閲覧・管理するPWAの初期版です。

## 起動方法

静的ファイルをHTTPサーバーで配信してください（Service WorkerとIndexedDBは`localhost`またはHTTPSが必要です）。認証・同期を含む全機能の確認にはCloudflare Workerを使用します。

```sh
python3 -m http.server 4173
```

ブラウザーで `http://localhost:4173` を開きます。Workerが接続されていない場合はデモ記録を表示し、認証リクエストは行いません。Cloudflare Worker/D1の設定手順は[`../docs/NINTENDO_SETUP.md`](../docs/NINTENDO_SETUP.md)を参照してください。

## 現在の機能

- プレイヤー、バトル、サーモンラン、分析の4タブ
- バトル・バイトの一覧、複合フィルター、詳細表示
- ブラウザー内IndexedDBへの記録・設定保存
- JSONバックアップの書き出し・復元
- ライト／ダーク／端末設定テーマ
- PWAマニフェストとオフライン用Service Worker
- レスポンシブレイアウト

## 実装済み・未検証

Cloudflare Worker/D1設定後に限り、Nintendo Account認証、nxapi認証補助、SplatNet 3履歴の手動取得を利用できます。これらは非公式APIに依存し、実アカウントでの認証・同期はまだ検証していません。ユーザーの明示的同意がない限り、認証情報を送信しません。端末登録・QRペアリング・複数アカウント管理は未実装です。
