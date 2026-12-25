# Shiyou Travel Website Audit

- 最終確認日: 2026-12-25
- 作業ブランチ: `cursor/prod-audit-compare-fix-e0cf`
- 正本: https://shiyou-travel.pages.dev/
- 旧サイト: Netlify は公開・修正対象外
- GitHub `main`: PR #10 マージ済み `92183d1`
- 方針: 市場調査は添付レポートを再利用。未取得の提携URLは捏造しない。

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

---

## マージ前受入監査（2026-12-25）

検証対象: ローカル `http://127.0.0.1:8765` と Cloudflare preview `https://cursor-phase1-5-audit-fixes.shiyou-travel.pages.dev`。CI 成功だけでは合格にしていない。

### 既存15項目

| ID | 項目 | 判定 | 根拠 |
| --- | --- | --- | --- |
| Task 01 | 宿泊37軒の写真 | PASS | 37カード。許諾済み写真は既存5件のみ。未確認写真は追加していない |
| Task 02 | 地図・位置情報 | PASS | stay-map ピン 37。名称・地図リンクあり |
| Task 03 | アフィリエイト | BLOCKED | GYG 4件は修正済。未取得9系統は素リンクのまま |
| Task 04 | 計測 | BLOCKED | preview の Umami domain は修正済。管理画面の実イベントは未確認 |
| Task 05 | 広告開示 | PASS | 主要予約ページと privacy に日英開示あり |
| Task 06 | 日英切替 | PASS | 主要8ページで JA 切替と表示を確認。全文字列の人手校正は未検証 |
| Task 07 | 外部リンク | 未検証 | 優先130件中、自動取得は 200/403/503/999 が混在。ボット対策のため実ブラウザ未確認 |
| Task 08 | 内部リンク・診断導線 | PASS | preview 主要ルート 200、不明パス 404。finder 結果からガイドリンク 7 |
| Task 09 | お気に入り保存削除 | PASS | 保存・削除・リロード保持 |
| Task 10 | 予算計算・比較 | FAIL | 予算計算は PASS。旅行先の専用比較 UI は現行コードに存在しない |
| Task 11 | レスポンシブ | PASS | 375 / 768 / 1440 で横スクロール 0。前回 320/390/1024 も 0 |
| Task 12 | デプロイ・404 | PASS | preview 配信成功。本番は未マージのため旧内容のまま |
| Task 13 | お気に入り5カテゴリ | PASS | stay / play / destination / airline / discount |
| Task 14 | ADHDチェックリスト | PASS | 保存・進捗 `1 / 55`・JA 表示 |
| Task 15 | Humanizer | FAIL | Membership の Coming soon は妥当。about の「準備中」は修正。全ページ文体の人手監査は未完了。公開 tours から placeholder カードは除外済 |

### 追加品質項目

| 項目 | 判定 | 根拠 |
| --- | --- | --- |
| GYG 漏れ4件 | PASS | preview `/about` 3件と `/tours` ハイヴァン峠に `partner_id=GZZ5QOZ` |
| 空URL 1件 | PASS | 現行 shop データに空 URL なし。描画カードの空 href 0。tours の空 URL 2件はボタン非表示 |
| 未設定アフィリエイト 9件 | BLOCKED | 下記一覧。正式 URL 未取得のため未置換 |
| 画像 alt 121枚以上 | PASS | HTML 空 alt 0。描画後も主要9ページで空 alt 0 / 200 img |
| sitemap 掲載漏れ | PASS | 公開対象 20 URL。`/inspire` は redirect + noindex、`/portfolio` は about へ redirect、`404` は noindex |
| canonical | PASS | 公開 HTML は pages.dev。404 は canonical なし（noindex） |
| 構造化データ | PASS | 公開ページに JSON-LD。トップに FAQPage |
| hreflang | PASS | 本番 `/ja/about` は日本語、`/about` は英語。`/budget-ja` は `/ja/budget` へ 301。sitemap に日英 URL と hreflang |
| CSS・フォント・速度 | PARTIAL | 本番ホーム mobile Performance 63、LCP 16.4s。描画待ちが 96%。日本語フォントを英語ページから外してもローカル LCP は改善しなかった |
| JSエラー・回帰 | PASS | 自サイト JS の pageerror なし。preview の Instagram embed が Facebook 側エラーを出す |
| 本番反映 | PASS | pages.dev が正本。Klook 正式リンクまで反映済み |

### 未取得アフィリエイト一覧

正式リンクは捏造していない。発行はオーナー操作が必要。新規契約は未実施。

| サービス | 現在のURL | 提携状況 | 対象ページ | 発行手順 |
| --- | --- | --- | --- | --- |
| Agoda | `https://www.agoda.com/` | 未提携 / 素リンク | `/shop` shop.js `agoda` | Travelpayouts にログイン → Agoda 案件を申請 → 承認後の tracking URL を `shop.js` の `url` に入れ `affiliate: false` を外す |
| Google Flights | `https://www.google.com/travel/flights` | アフィリエイト対象外の検索 | `/shop` | 提携不要。現状維持 |
| 12Go | `https://12go.asia/` | 未提携 / 素リンク | `/shop` | Travelpayouts で 12Go を申請し、発行 URL に置換 |
| FlixBus | `https://www.flixbus.com/` | 未提携 / 素リンク | `/shop` | Travelpayouts または公式パートナー画面で発行後に置換 |
| Grab | `https://www.grab.com/` | 未提携 / 素リンク | `/shop` | 公式アフィリエイトの有無を管理画面で確認。未取得なら素リンク維持 |
| Epos card | `https://www.eposcard.co.jp/` | 未提携 / 素リンク | `/shop` | カード会社または ASP の正式リンク取得後に置換 |
| foodpanda | `https://www.foodpanda.com/` | 未提携 / 素リンク | `/shop` | 公式パートナー URL 取得後に置換 |
| UNIQLO | UNIQLO 商品ページ | 未提携 / 素リンク | `/shop` | 楽天/公式アフィリエイト等の正式リンク取得後に置換 |
| Klook | `https://klook.tp.st/5YR5sjUT` | 発行済み Travelpayouts リンク。転送先の `pid=777341` を確認 | `/shop` | 本番反映後に同じリンクが開くことを確認 |
| Holafly | `https://esim.holafly.com/` | 未提携 / 素リンク | `/shop` app map | Holafly 直接提携または ASP で正式 URL を発行 |

既存の正式コードは維持: Travelpayouts `582466` / `tp.st`, Trip.com `Allianceid=10931222`, Hostelworld `camref:1011l5R6LD`, SafetyWing `referenceID=26503728`, GetYourGuide `partner_id=GZZ5QOZ`, Amazon `tag=shiyoutrave0d-22`, Wise `wise.com/invite/dic/ohtakes`.

### 旧 Netlify 301 対応表（未実施・承認待ち）

旧サイトは変更していない。承認後に Netlify の `_redirects` または同等設定へ入れる。

| 旧URL | 移行先 |
| --- | --- |
| `https://shiyou-otake.netlify.app/` | `https://shiyou-travel.pages.dev/` |
| `/about` | `https://shiyou-travel.pages.dev/about` |
| `/checklist.html` および `/checklist` | `https://shiyou-travel.pages.dev/checklist` |
| `/map.html` および `/map` | `https://shiyou-travel.pages.dev/map` |
| `/notes.html` および `/notes` | `https://shiyou-travel.pages.dev/notes` |
| `/plan.html` および `/plan` | `https://shiyou-travel.pages.dev/plan` |
| `/recommend.html` および `/recommend` | `https://shiyou-travel.pages.dev/recommend` |
| `/shop.html` および `/shop` | `https://shiyou-travel.pages.dev/shop` |
| `/stays.html` および `/stays` | `https://shiyou-travel.pages.dev/stays` |
| `/tours.html` および `/tours` | `https://shiyou-travel.pages.dev/tours` |
| `/privacy.html` および `/privacy` | `https://shiyou-travel.pages.dev/privacy` |
| `/backpacking.html` および `/backpacking` | `https://shiyou-travel.pages.dev/backpacking` |
| `/discounts.html` および `/discounts` | `https://shiyou-travel.pages.dev/discounts` |
| `/airlines.html` および `/airlines` | `https://shiyou-travel.pages.dev/airlines` |
| `/inspire.html` および `/inspire` | `https://shiyou-travel.pages.dev/` |
| `/finder.html` および `/finder` | `https://shiyou-travel.pages.dev/finder` |
| `/safety.html` および `/safety` | `https://shiyou-travel.pages.dev/safety` |
| `/budget.html` および `/budget` | `https://shiyou-travel.pages.dev/budget` |
| `/budget-ja.html` および `/budget-ja` | `https://shiyou-travel.pages.dev/budget-ja` |
| `/saved.html` および `/saved` | `https://shiyou-travel.pages.dev/saved` |
| `/place.html` および `/place` | `https://shiyou-travel.pages.dev/place` |
| その他パス | `https://shiyou-travel.pages.dev/:splat` |

ロールバック:
1. Netlify の `_redirects` / リダイレクト設定を削除または無効化する。
2. 直前の Netlify 本番デプロイを再公開する。
3. 旧 sitemap / canonical が Netlify 自身を指す状態に戻ったことを確認する。
4. pages.dev 側は触らない。

### 最終承認に必要な判断

1. PR #7 をマージして pages.dev 本番へ出すか。 → 実施済み
2. 未取得アフィリエイトを誰がいつ発行するか。
3. 旧 Netlify 301 を実施するか。 → 承認済み。本ブランチで設定。
4. 旅行先比較 UI を新規実装するか。 → 承認済み。本ブランチで実装。
5. hreflang / 日英 URL 分離を着手するか。 → 着手承認。大規模 URL 分離は公開前承認が必要。
6. マージ後に Umami と ASP の実測確認をするか。

---

## 本番反映後の継続作業（2026-12-25）

PR #7 は `main` に squash merge 済み。Cloudflare Pages 本番 `https://shiyou-travel.pages.dev/` で再検証した。

### 本番再検証

| 項目 | 判定 | 根拠 |
| --- | --- | --- |
| GYG 漏れ4件 | PASS | 本番 `/about` 京都3件と `/tours` ハイヴァン峠に `partner_id=GZZ5QOZ` |
| Umami domain | PASS | 本番 `data-domains="shiyou-travel.pages.dev"` |
| sitemap 20 URL | PASS | すべて 200 |
| canonical / llms.txt / robots | PASS | pages.dev を指す |
| 宿泊37軒・地図ピン | PASS | 37 cards / 37 pins |
| 日英切替 | PASS | ホームで `data-lang=ja` かつ `lang=ja` |
| チェックリスト保存 | PASS | `shiyou-checklist` に保存 |
| レスポンシブ | PASS | 320/375/390/768/1024/1440 で横スクロール 0 |
| JSエラー | PASS | 自サイト pageerror なし |
| アフィリエイトクリック計測 | PASS | 本番 shop の GYG クリックで `affiliate-click` を確認。Umami 管理画面の受信は未検証 |
| 旅行先比較 UI | PASS | 本番で初期合計 `$255.00` / `$184.00`。日本語切替、ラオス空欄、不正日数の拒否を確認 |
| hreflang | PARTIAL | 本番 `/budget` と `/budget-ja` に en / ja / x-default。他ページの URL 分離は未実施 |
| Netlify 301 | 保留 | ユーザー指示により追加調査・公開を停止。正式サイトは pages.dev |
| 未取得アフィリエイト | BLOCKED | 本番 shop の Agoda / 12Go / Klook / Holafly は素リンクのまま。Travelpayouts 管理画面は未認証 |

### 旅行先比較

- 対象: `/`, `/budget`, `/budget-ja`
- 最大3か所。掲載済みの1日予算、宿スタイル、移動のしやすさを表示
- 宿泊・食費・交通の USD 内訳は、既存の予算ページ初期値がある Vietnam / Thailand / Indonesia / France のみ自動入力
- Laos / Cambodia / Türkiye / Italy / Ireland は空欄。未確認の費用は作っていない
- 日数 1–90、費用 0–10000。範囲外は計算しない
- 7日の Chiang Mai 初期値は `$255.00`（6泊×18 + 7×15 + 7×6）

### Travelpayouts

- 既存マーカー `582466` と Drive スクリプト `emrldtp.cc/NTgyNDY2.js?t=582466` は本番で読込済み
- 8秒待機後も Agoda / 12Go / Klook / Holafly の href は公式サイトのまま
- 管理画面ログイン情報がないため、案件接続・正式リンク発行・報酬帰属は確認できない
- 新規契約や有料申込はしていない

### 多言語SEO

実施済み:
- `/budget` は `lang=en`、`/budget-ja` は `lang=ja`
- 相互 `hreflang` と `x-default`
- 言語別 description
- sitemap に xhtml:link

未実施（公開前承認が必要）:
- 全ページの `/en/` `/ja/` 分離
- 既存ブックマーク、`localStorage`、アフィリエイト URL への影響が大きい

### Netlify 301

未検証のため、301 設定は `cursor/netlify-301-hold-e0cf` に分離した。PR #8 の `netlify.toml` は `main` と同じで、redirects は空。

確認できたこと:
- Netlify check は preview deploy `6b2dcdc5c32262db586ea787` で「24 redirect rules processed」「All redirect rules processed without errors」
- ただし `https://deploy-preview-8--shiyou-otake.netlify.app/` は 401。画面は「This site is private. Sign in with an invited Netlify account to view it.」
- 同じ 401 は PR #7 の preview でも出る。今回の 301 設定が原因ではない
- 本番 `https://shiyou-otake.netlify.app/about.html?utm=keep` は 200 のまま。転送していない
- 本番 Netlify の CSS は `style.css?v=20261104c`、canonical は Netlify 自身。GitHub `main` の PR #7 内容は Netlify 本番に出ていない
- Netlify API はトークンなしで 401。この環境に Netlify CLI ログインもない

Cloudflare Pages はこの `netlify.toml` を使わない。

| 旧URL | 移行先 |
| --- | --- |
| `/` | `https://shiyou-travel.pages.dev/` |
| `/about.html` `/about` | `/about` |
| `/checklist.html` `/checklist` | `/checklist` |
| `/map.html` `/map` | `/map` |
| `/notes.html` `/notes` | `/notes` |
| `/plan.html` `/plan` | `/plan` |
| `/recommend.html` `/recommend` | `/recommend` |
| `/shop.html` `/shop` | `/shop` |
| `/stays.html` `/stays` | `/stays` |
| `/tours.html` `/tours` | `/tours` |
| `/privacy.html` `/privacy` | `/privacy` |
| `/backpacking.html` `/backpacking` | `/backpacking` |
| `/discounts.html` `/discounts` | `/discounts` |
| `/airlines.html` `/airlines` | `/airlines` |
| `/finder.html` `/finder` | `/finder` |
| `/safety.html` `/safety` | `/safety` |
| `/budget.html` `/budget` | `/budget` |
| `/budget-ja.html` `/budget-ja` | `/budget-ja` |
| `/saved.html` `/saved` | `/saved` |
| `/place.html` `/place` | `/place` |
| `/inspire.html` `/inspire` | `/inspire` |
| `/portfolio.html` `/portfolio` | `/about` |
| その他 | `/:splat` |

ループ防止: pages.dev 側に同じ転送は置かない。

ロールバック:
1. この PR を revert するか、`netlify.toml` の redirects を空に戻す
2. 直前の Netlify 本番デプロイを再公開する
3. `https://shiyou-otake.netlify.app/about` が 200 を返すことを確認する
4. pages.dev は触らない

### 最終受入（継続後）

| ID | 項目 | 判定 |
| --- | --- | --- |
| Task 01 | 宿泊37軒の写真 | PASS |
| Task 02 | 地図・位置情報 | PASS |
| Task 03 | アフィリエイト | PARTIAL（Klook は発行リンク `https://klook.tp.st/5YR5sjUT` を本番反映済み。Agoda / 12Go / Holafly は集客条件達成後まで保留） |
| Task 04 | 計測 | PASS（クリック計測と、オーナーによる Umami 管理画面の実測確認） |
| Task 05 | 広告開示 | PASS |
| Task 06 | 日英切替 | PASS |
| Task 07 | 外部リンク | PARTIAL（Agoda / 12Go / Holafly は本文確認。GetYourGuide / Worldpackers / Klook / Instagram / LinkedIn はボット対策で本文未確認。リンク切れとは判定していない） |
| Task 08 | 内部リンク・診断導線 | PASS |
| Task 09 | お気に入り保存削除 | PASS |
| Task 10 | 予算計算・比較 | PASS（本番の予算合計 `$292.10`、日数10で `$423.20`、日英切替後も日数10を保持） |
| Task 11 | レスポンシブ | PASS |
| Task 12 | デプロイ・404 | PASS（pages.dev 本番） |
| Task 13 | お気に入り5カテゴリ | PASS |
| Task 14 | ADHDチェックリスト | PASS |
| Task 15 | Humanizer | PASS（公開文の再確認。機械翻訳調の定型句は見つからず、自然な文章は変更していない） |
| 追加 | hreflang | PASS（PR #13 本番反映。`/ja/`、canonical、hreflang、sitemap を確認） |
| 追加 | Netlify 301 | 対象外（旧サイト） |
| 追加 | Lighthouse | PARTIAL（本番ホーム mobile: Performance 62 / Accessibility 100 / Best Practices 100 / SEO 100。LCP 18.9s。フォント遅延読込は改善しなかった） |
| 追加 | 本番比較UI | PASS（PR #10 本番反映済み） |
| 追加 | Umami 管理画面 | PASS（オーナー確認済み） |
| 追加 | Quick Links | PASS（本番 375px で `/` `/shop` `/about` `/stays` の表示中テキストとの重なりなし） |

### 残存タスク

- 完了: Klook 正式リンク `https://klook.tp.st/5YR5sjUT`。PR #14 を本番反映済み
- 完了: Umami のクリック計測と管理画面確認
- 完了: PR #10 のモバイル比較機能修正と本番反映
- 保留: Agoda / 12Go / Holafly。集客条件達成後に対応
- 対象外: Netlify。旧サイト
- 完了: 全ページの日英 URL 分離と canonical / hreflang / sitemap。PR #13 を本番反映済み
- 対象外: デジタル商品、メール登録、新規記事30本。新しい販売・契約・体験の創作が必要
- 未確認のまま: GetYourGuide / Worldpackers / Instagram / Tripadvisor / Klook 本体はボット対策。リンク切れとは判定していない
- TikTok はブラウザでページ本文を確認

### PR #10 本番確認（2026-12-25）

対象は比較UI周辺のみ。320 / 375 / 390 / 430px で確認した。

| 項目 | 判定 | 根拠 |
| --- | --- | --- |
| 横スクロール | PASS | 4幅とも overflow 0 |
| 行き先チップ | PASS | シェムリアップを含むチップは Quick Links と重ならない |
| 比較結果の合計 | PASS | `$255.00` は Quick Links の左に表示される |
| 入力欄・日数 | PASS | 宿泊・食費・交通・日数の入力は操作できる |
| 比較・予算・日英 | PASS | 合計 `$255.00` / `$184.00`、日本語見出し、予算 `$292.10`、日数10の保持 |
| カード本文 | PASS | PR #12 の共通CSSを本番反映済み。375px で表示中テキストとの重なりなし |
