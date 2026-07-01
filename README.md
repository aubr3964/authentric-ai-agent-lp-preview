# AUTHENTRIC AIエージェント初期導入パック LPプロトタイプ

WP-0036（集客・問い合わせ導線構築）のレビュー用静的LP bundle。見た目は6枚の画像をそのまま使用し、CTAと相談フォームはDOMで重ねている。

GitHub共有時は、このディレクトリの `index.html` を入口としてレビューする。公開CV前の実装確認は、下記Preview手順でローカルHTTPサーバーを起動して行う。

## Files

| File | Role |
|---|---|
| `index.html` | LP本体 |
| `styles.css` | 画像セクション、ホットスポット、フォーム重ね込み |
| `script.js` | CTAイベント、フォーム送信処理 |
| `assets/panel-01.png` - `panel-06.png` | 提供画像を順に保存したLPセクション |
| `meta.yml` | bundleメタ情報 |

## Preview

ローカルでは `index.html` をブラウザで開くか、bundleディレクトリでHTTPサーバーを起動して確認する。

```bash
python3 -m http.server 4173
```

## Publish Notes

- `script.js` の `FORM_ENDPOINT` に送信先URLを設定すると、フォーム送信を外部サービスへ接続できる。
- `index.html` の `data-cta` 属性は、CV計測タグを入れる際のイベント識別子として使える。
- 画像内の文言を変更する場合は、元画像を差し替える。DOM上のテキストはSEOとアクセシビリティ補助に限定している。
- 現時点ではGitHub共有用ドラフトであり、フォーム送信先、計測タグ、プライバシーポリシーURLは未接続。

*最終確認: 2026-07-01*
