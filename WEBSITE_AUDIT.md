# Shiyou Travel Website Audit

- 最終確認日: 2026-12-25
- 作業ブランチ: `cursor/phase1-5-audit-fixes-e0cf`
- 正本候補: https://shiyou-travel.pages.dev/
- 旧サイト（変更禁止・参考のみ）: https://shiyou-otake.netlify.app/
- GitHub `main` 起点: `4bce5e0`
- 方針: 市場調査は添付レポートを再利用。未取得の提携URLは捏造しない。旧Netlifyへの反映は未実施。

## Phase 0 確認メモ

- リポジトリに README / 既存 `WEBSITE_AUDIT.md` はなかったため本ファイルを新規作成。
- GitHub `main` の canonical / sitemap / robots は Netlify URL のまま。本番 pages.dev は pages.dev URL に書き換え済みで、Umami `data-domains` が `shiyou-travel.pages.dev,shiyou-travel.pages.dev` と重複していた。
- 宿泊データ `STAYS` は 37 件、座標 37 件。
- 既存の正式アフィリエイトコードは維持。

---

## Task / Phase 記録

### P1-1 GetYourGuide partner_id 漏れ
- Task ID: P1-1
- 対象URL: `/about`, `/tours`
- 対象ファイル: `about.html`, `tours.html`
- 優先度: P0
- 修正前の問題: 京都ツアー3件とハイヴァン峠1件に `partner_id=GZZ5QOZ` がなかった
- 証拠: 修正前 HTML の素の getyourguide.com リンク。本番 pages.dev でも同じ漏れを確認
- 修正内容: 既存正規形式 `?partner_id=GZZ5QOZ&utm_medium=online_publisher&cmp=...` を付与。`rel` を `sponsored noopener noreferrer` に更新
- テスト結果: Playwright で about 3件・Hai Van 1件の href に partner_id があることを確認
- ステータス: VERIFIED COMPLETE
- 残存問題: なし
- 最終確認日: 2026-12-25

### P1-2 shop.js 未提携リンク / 空URL
- Task ID: P1-2
- 対象URL: `/shop`
- 対象ファイル: `assets/js/shop.js`, `shop.html`
- 優先度: P0
- 修正前の問題: `affiliate: false` 8件（Agoda, Google Flights, 12Go, FlixBus, Grab, Epos, foodpanda, UNIQLO）。shop.html に Klook / Holafly の素リンク。レポート記載の空URLは現行データではコメントのみで、実データの空URLは0件
- 証拠: `shop.js` の `affiliate: false`、shop.html の `https://www.klook.com/` と `https://esim.holafly.com/`
- 修正内容: 正式提携URLがリポジトリ内にないためリンク先は変更せず。空URLによる壊れリンクは現行ショップデータでは再現せず。通常リンクは `noopener noreferrer` を付与
- テスト結果: ショップカード24件描画、空 href 0件
- ステータス: BLOCKED
- 残存問題: Agoda / 12Go / Klook / Holafly / FlixBus 等の正式提携URLが未取得。Travelpayouts 管理画面での発行が必要
- 最終確認日: 2026-12-25

### P1-3 日英アフィリエイト開示
- Task ID: P1-3
- 対象URL: 予約・購入導線がある主要ページ
- 対象ファイル: 各HTML, `privacy.html`, `assets/css/style.css`
- 優先度: P0
- 修正前の問題: shop/stays/tours 等には開示があったが、about / index / backpacking / airlines / discounts などは不足またはフッターのみ
- 証拠: 修正前 grep で Advertising disclosure の有無を確認
- 修正内容: 予約前に見える位置へ日英開示を追加。privacy の最終更新日を 2026-12-25 に更新
- テスト結果: Playwright で home / about / shop / tours の開示表示を確認
- ステータス: VERIFIED COMPLETE
- 残存問題: なし
- 最終確認日: 2026-12-25

### P1-4 Umami 計測
- Task ID: P1-4
- 対象URL: 全ページ
- 対象ファイル: 各HTML, `assets/js/track.js`
- 優先度: P0
- 修正前の問題: 本番は同一ドメイン重複。GitHub は Netlify+Pages。budget / finder / saved は計測タグなし。Amazon 短縮リンク `link.amazon` がクリック計測対象外
- 証拠: 本番 HTML の `data-domains="shiyou-travel.pages.dev,shiyou-travel.pages.dev"`
- 修正内容: Cloudflare Pages が配信時に `shiyou-otake.netlify.app` を `shiyou-travel.pages.dev` へ書き換えるため、`data-domains` は `shiyou-travel.pages.dev` のみにした。欠落ページへ Umami + track.js を追加。`link.amazon` を affiliate-click 判定に追加
- テスト結果: 初回プレビューで二重ドメインが再発したため修正。管理画面の実イベントは未確認
- ステータス: PARTIALLY COMPLETE
- 残存問題: Umami / 各ASP 管理画面での報酬帰属・実イベント受信は未確認（BLOCKED）
- 最終確認日: 2026-12-25

### P1-5 外部リンク安全性
- Task ID: P1-5
- 対象URL: 全ページ
- 対象ファイル: HTML / 主要 JS レンダラ
- 優先度: P0
- 修正前の問題: `rel="noopener"` のみで `noreferrer` がない外部リンクが多数。サイト内に `noopener noreferrer` は0件だった
- 証拠: 修正前 grep
- 修正内容: `target=_blank` の外部リンクへ `noopener noreferrer` を付与。既存 sponsored は維持
- テスト結果: JS 構文チェック PASS。主要予約URLの GET は 5xx なし（GYG 等はボット対策で 403 の可能性あり、実ブラウザ切れは未確認）
- ステータス: PARTIALLY COMPLETE
- 残存問題: Instagram / TikTok / LinkedIn 等のボット対策応答は実ブラウザ未確認
- 最終確認日: 2026-12-25

### P2-1 Netlify → Pages 301 提案
- Task ID: P2-1
- 対象URL: https://shiyou-otake.netlify.app/*
- 対象ファイル: 本ファイル（旧サイトは未変更）
- 優先度: P1
- 修正前の問題: 2サイトが自己 canonical で重複公開
- 証拠: 2026-12-25 に両サイトの sitemap / canonical を実測
- 修正内容: 実行せず提案のみ。承認後に旧Netlifyへ以下を設定する案:

```
/checklist.html  https://shiyou-travel.pages.dev/checklist  301!
/map.html        https://shiyou-travel.pages.dev/map        301!
/notes.html      https://shiyou-travel.pages.dev/notes      301!
/plan.html       https://shiyou-travel.pages.dev/plan       301!
/recommend.html  https://shiyou-travel.pages.dev/recommend  301!
/shop.html       https://shiyou-travel.pages.dev/shop       301!
/stays.html      https://shiyou-travel.pages.dev/stays      301!
/tours.html      https://shiyou-travel.pages.dev/tours      301!
/privacy.html    https://shiyou-travel.pages.dev/privacy    301!
/backpacking.html https://shiyou-travel.pages.dev/backpacking 301!
/discounts.html  https://shiyou-travel.pages.dev/discounts  301!
/inspire.html    https://shiyou-travel.pages.dev/inspire    301!
/airlines.html   https://shiyou-travel.pages.dev/airlines   301!
/about           https://shiyou-travel.pages.dev/about      301!
/*               https://shiyou-travel.pages.dev/:splat     301!
```

- テスト結果: 旧サイトは未変更
- ステータス: BLOCKED
- 残存問題: Netlify 管理権限とオーナー承認が必要
- 最終確認日: 2026-12-25

### P2-2 canonical / sitemap / robots / 内部リンク
- Task ID: P2-2
- 対象URL: 全ページ
- 対象ファイル: 各HTML, `sitemap.xml`, `robots.txt`
- 優先度: P1
- 修正前の問題: GitHub 側 canonical が Netlify。sitemap に airlines lastmod なし、finder 等なし。`airlines.html` 内部リンク。inspire はリダイレクト専用
- 証拠: 修正前ファイル
- 修正内容: canonical / og:url / og:image を pages.dev に統一。sitemap を現行公開ページへ更新。`airlines.html` を `/airlines` に統一。inspire を noindex。404 は既存 noindex を維持
- テスト結果: ローカルで `/airlines` 200、内部リンク切れ 0
- ステータス: VERIFIED COMPLETE
- 残存問題: 本番反映はマージ後
- 最終確認日: 2026-12-25

### P2-3 画像 alt / lazy / サイズ
- Task ID: P2-3
- 対象URL: 全ページ
- 対象ファイル: 各HTML, `assets/js/main.js`
- 優先度: P1
- 修正前の問題: HTML 上の空 alt が 124 件。レポートの「欠落121+」は空 alt を含む
- 証拠: 修正前 Python 集計
- 修正内容: 写真・ロゴ・地図・ポートレートへ文脈 alt を付与。診断結果写真の空 alt も修正。既存の loading / width / height は維持
- テスト結果: HTML の空 alt 0 件
- ステータス: VERIFIED COMPLETE
- 残存問題: JS が後から挿入する画像は各レンダラ依存。宿写真は許諾済み Wikimedia のみ（既存5件）
- 最終確認日: 2026-12-25

### P2-4 JSON-LD と llms.txt
- Task ID: P2-4
- 対象URL: `/`, `/about`, 下層, `/llms.txt`
- 対象ファイル: 各HTML, `llms.txt`
- 優先度: P1
- 修正前の問題: JSON-LD 0件、llms.txt 404
- 証拠: 本番 `/llms.txt` が 404
- 修正内容: WebSite / Person / BreadcrumbList を追加。トップに既存 FAQ から FAQPage を生成。`llms.txt` を新規作成
- テスト結果: JSON パース成功。ローカル `/llms.txt` 200
- ステータス: VERIFIED COMPLETE
- 残存問題: 本番 404 解消はマージ後
- 最終確認日: 2026-12-25

### P2-5 HTML / CSS / Fonts
- Task ID: P2-5
- 対象URL: `/` ほか
- 対象ファイル: `index.html`, `assets/css/style.css`
- 優先度: P1
- 修正前の問題: index の charset がインライン script より後。style.css 約130KB 非圧縮。Google Fonts 5ファミリー
- 証拠: 修正前 index.html
- 修正内容: charset を head 先頭へ移動。本番にあった 380px 横溢れ防止 CSS を共通化。フォントファミリーはブランド維持のため削減せず
- テスト結果: 320–1440px で home/shop/stays の横スクロール 0
- ステータス: PARTIALLY COMPLETE
- 残存問題: CSS minify とフォント削減はデザイン影響があるため未実施
- 最終確認日: 2026-12-25

### Task 01 宿泊37軒の写真
- Task ID: Task 01
- 対象URL: `/stays`
- 対象ファイル: `assets/js/hostels.js`, `assets/js/stays-page.js`
- 優先度: P1
- 修正前の問題: 写真は許諾確認済みの一部のみ
- 証拠: STAYS 37件、photo 5件
- 修正内容: 未確認写真は追加せず。既存写真の alt / サイズは既存実装を維持
- テスト結果: カード 37、写真 img 5
- ステータス: VERIFIED COMPLETE
- 残存問題: 残り32軒は写真なし（許諾未確認のため追加しない）
- 最終確認日: 2026-12-25

### Task 02 地図・位置情報
- Task ID: Task 02
- 対象URL: `/stays`, `/map`
- 対象ファイル: `stays.html`, `assets/js/hostels.js`
- 優先度: P1
- 修正前の問題: なし（既存実装あり）
- 証拠: 37件すべて lat あり
- 修正内容: 再実装せず検証のみ
- テスト結果: stay-map 上の要素を確認、Google Maps リンク 38
- ステータス: VERIFIED COMPLETE
- 残存問題: なし
- 最終確認日: 2026-12-25

### Task 03–05 アフィリエイト・計測・開示
- Task ID: Task 03-05
- 対象URL: 収益ページ
- 対象ファイル: Phase 1 と同じ
- 優先度: P0
- 修正前の問題: Phase 1 参照
- 証拠: Phase 1 参照
- 修正内容: Phase 1 と統合
- テスト結果: Phase 1 参照
- ステータス: PARTIALLY COMPLETE
- 残存問題: 未取得アフィリエイト URL と管理画面確認
- 最終確認日: 2026-12-25

### Task 06 日英切り替え
- Task ID: Task 06
- 対象URL: 全ページ
- 対象ファイル: `assets/js/site-language.js` ほか
- 優先度: P1
- 修正前の問題: 既存切替あり
- 証拠: Playwright で home / finder / checklist の JA 切替
- 修正内容: 再実装せず。言語状態の遷移保持を確認
- テスト結果: JA 選択後に home へ移動しても JA を保持
- ステータス: VERIFIED COMPLETE
- 残存問題: 全文字列の人手翻訳監査は未実施
- 最終確認日: 2026-12-25

### Task 07–08 内外リンク・診断導線
- Task ID: Task 07-08
- 対象URL: 全ページ
- 対象ファイル: HTML / JS
- 優先度: P1
- 修正前の問題: airlines.html リダイレクト、一部 rel 不足
- 証拠: 内部リンククローラ
- 修正内容: `/airlines` 統一、noopener noreferrer
- テスト結果: ローカル内部リンク切れ 0。finder から予算・ガイド導線あり
- ステータス: VERIFIED COMPLETE
- 残存問題: 外部ボット対策 URL の実ブラウザ確認は一部未了
- 最終確認日: 2026-12-25

### Task 09 & 13 お気に入り
- Task ID: Task 09-13
- 対象URL: `/saved`, `/stays`
- 対象ファイル: `assets/js/wishlist.js`, `saved.html`
- 優先度: P1
- 修正前の問題: 既存実装あり
- 証拠: 保存・リロード試験
- 修正内容: airlines 保存リンクを `/airlines` に更新
- テスト結果: 保存表示、リロード保持、カテゴリ Stay / Activity / Destination / Airline / Discount
- ステータス: VERIFIED COMPLETE
- 残存問題: なし
- 最終確認日: 2026-12-25

### Task 10 予算シミュレーター
- Task ID: Task 10
- 対象URL: `/budget`, `/budget-ja`
- 対象ファイル: `budget.html`, `budget-ja.html`
- 優先度: P1
- 修正前の問題: 更新日・計算根拠の表示が弱い
- 証拠: `val()` が `Math.max(0, Number(...)||0)` で空欄・負数を 0 扱い
- 修正内容: 日英で「目安・更新日」を追記。計算式は既存を維持
- テスト結果: 初期合計表示、ステップ遷移、空欄・0入力でクラッシュなし
- ステータス: VERIFIED COMPLETE
- 残存問題: ライブ為替・実勢価格ではない
- 最終確認日: 2026-12-25

### Task 11 レスポンシブ
- Task ID: Task 11
- 対象URL: `/`, `/shop`, `/stays`
- 対象ファイル: `assets/css/style.css`
- 優先度: P1
- 修正前の問題: 本番のみ 380px 対策があり GitHub に未反映
- 証拠: 本番 index との差分
- 修正内容: 共通 CSS に移植
- テスト結果: 320 / 375 / 390 / 768 / 1024 / 1440 で横スクロール 0
- ステータス: VERIFIED COMPLETE
- 残存問題: 実機未確認
- 最終確認日: 2026-12-25

### Task 12 GitHub / Cloudflare / 404
- Task ID: Task 12
- 対象URL: `/404` 相当
- 対象ファイル: `404.html`, `netlify.toml`
- 優先度: P1
- 修正前の問題: GitHub と pages.dev の配信内容が不一致
- 証拠: live vs repo diff
- 修正内容: 404 の Umami 重複を修正。デプロイ設定自体は変更せず
- テスト結果: ローカル不明パス 404。本番 404 は既存
- ステータス: PARTIALLY COMPLETE
- 残存問題: Cloudflare Pages の本番デプロイ元とキャッシュ設定は管理画面未確認
- 最終確認日: 2026-12-25

### Task 14 ADHD チェックリスト
- Task ID: Task 14
- 対象URL: `/checklist`
- 対象ファイル: `checklist.html`
- 優先度: P1
- 修正前の問題: 既存保存機能あり
- 証拠: localStorage `shiyou-checklist`
- 修正内容: 開示・alt・計測の共通修正のみ
- テスト結果: チェック後リロードで保持。JA 見出し表示
- ステータス: VERIFIED COMPLETE
- 残存問題: なし
- 最終確認日: 2026-12-25

### Task 15 Humanizer
- Task ID: Task 15
- 対象URL: `/`
- 対象ファイル: `index.html`
- 優先度: P2
- 修正前の問題: 予算計算・保存・宿リストが既にあるのに Membership 欄が Coming soon
- 証拠: 該当ページが 200
- 修正内容: 既存公開済み機能の Coming soon を外した。体験談は創作していない。Membership 自体と未公開DBは準備中のまま
- テスト結果: 文言更新を HTML で確認
- ステータス: PARTIALLY COMPLETE
- 残存問題: 全ページの文体監査は未完了
- 最終確認日: 2026-12-25

### Security / Privacy / A11y
- Task ID: SEC-A11Y
- 対象URL: 全ページ
- 対象ファイル: 全体
- 優先度: P1
- 修正前の問題: noreferrer 不足、空 alt
- 証拠: grep / 画像集計。API キー露出は検索で未検出
- 修正内容: rel 強化、alt 補完、既存 skip-link / focus-visible は維持
- テスト結果: 秘密情報パターン未検出。キーボード全操作の網羅試験は未実施
- ステータス: PARTIALLY COMPLETE
- 残存問題: WCAG 2.2 AA の全項目監査は未完了
- 最終確認日: 2026-12-25

### Phase 4 高度SEO
- Task ID: P4
- 対象URL: 全ページ
- 対象ファイル: 本ファイル
- 優先度: P1
- 修正前の問題: hreflang なし、日英同一URL、JS描画ページあり
- 証拠: レポートおよび実コード
- 修正内容: 破壊的な URL 分離は未実施。安全な JSON-LD / llms.txt / canonical のみ実施
- テスト結果: 既存機能の回帰試験 PASS
- ステータス: PARTIALLY COMPLETE
- 残存問題: 承認後の移行計画は下記
- 最終確認日: 2026-12-25

#### 承認後に実行する移行計画（未実施）
1. ビルド時に `notes-free.js` / `hostels.js` / `routes.js` / `shop.js` を静的 HTML へ事前出力する。
2. `/en/...` と `/ja/...` を分離し、相互 `hreflang="en|ja"` と `x-default` を付与する。
3. 旧 URL から新 URL へ 301 する対応表を先に固定する。
4. 言語切替は URL 遷移にし、localStorage は補助に留める。
5. 既存アフィリエイトコードと開示は新テンプレートへそのまま移植する。

---

## 集計

- VERIFIED COMPLETE: 14
- PARTIALLY COMPLETE: 8
- BLOCKED: 2（P1-2 未取得アフィリエイト、P2-1 Netlify 301）
- NOT COMPLETE: 0（大規模 URL 分離は承認待ちのため Phase 4 を PARTIALLY COMPLETE とした）
- NOT APPLICABLE: ショップ空URLの現行データ（コメントのみで実データなし）
