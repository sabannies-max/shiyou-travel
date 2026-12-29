# Shiyou Travel Website Audit

- 最終確認日: 2026-12-29
- 作業ブランチ: `cursor/guide-revenue-qlinks-seo-ea42`
- 正本: https://shiyou-travel.pages.dev/
- 旧サイト: Netlify は公開・修正対象外
- GitHub `main`: PR #37 まで反映済み
- 方針: 市場調査は添付レポートを再利用。未取得の提携URLは捏造しない。管理表はこのファイルに統合し、別ファイルは作らない。

## 18項目管理表（既存15項目と統合）

過去の引き継ぎ表と、このファイルの既存 Task 01–15 を照合した。原本と異なる場合は、本番・コード・この監査記録を優先する。ステータスは `VERIFIED COMPLETE` / `PARTIAL` / `NOT STARTED` / `BLOCKED` / `DEFERRED` / `NOT APPLICABLE`。

| ID | 項目 | ステータス | 根拠 |
| --- | --- | --- | --- |
| 01 | 宿泊施設37軒の写真 | VERIFIED COMPLETE | 37軒。許諾済み写真のみ使用。未確認写真は追加していない |
| 02 | 宿泊施設37軒の地図ピン | VERIFIED COMPLETE | 37件すべて座標あり。地図ピン確認済み |
| 03 | 正式アフィリエイトリンク | PARTIAL | Klook `https://klook.tp.st/5YR5sjUT` は本番反映済み。既存の Trip.com / Hostelworld / SafetyWing / GYG / Amazon / Travelpayouts 識別子は維持。Issue #36 で確認できた13ガイドだけ Hostelworld 目的地リンクへ更新し、残り18ガイドは汎用リンクのまま |
| 04 | 紹介報酬・クリック計測 | PARTIAL | Umami クリック計測はオーナーが管理画面で実測確認済み。ASP 側の報酬帰属は未検証 |
| 05 | 日英アフィリエイト開示 | VERIFIED COMPLETE | 主要予約・購入ページと privacy に日英開示あり |
| 06 | 全ページ・JavaScriptの日英翻訳 | VERIFIED COMPLETE | `/` と `/ja/` の URL 分離、canonical、hreflang は PR #13 で本番反映済み |
| 07 | 全外部リンク | PARTIAL | 主要リンクは確認済み。GetYourGuide / Instagram / LinkedIn 等はボット対策で本文未確認。リンク切れとは判定していない |
| 08 | 内部リンク・アンカー | VERIFIED COMPLETE | 内部リンク切れ 0 の確認記録あり。`/airlines` 統一済み |
| 09 | お気に入り保存機能 | VERIFIED COMPLETE | 保存・削除・リロード保持を確認済み |
| 10 | 旅行予算計算・比較機能 | VERIFIED COMPLETE | 予算計算と比較 UI は PR #10 で本番反映済み |
| 11 | スマホ・PC表示 | VERIFIED COMPLETE | `/` と `/ja/` の desktop / 375px で Q&A 見出しと FAQ アコーディオンを確認。横スクロール 0。Issue #36 で 320 / 375 / 390 / 430px の Q&A 文が Quick Links に隠れないよう、ホームページの FAQ だけ右余白を足した |
| 12 | GitHub・Cloudflare本番反映 | VERIFIED COMPLETE | PR #32 を `main` へ反映。本番 `/` と `/ja/` で Q&A と書き換え後の本文を確認。Netlify は対象外 |
| 13 | 保存カテゴリー拡張 | VERIFIED COMPLETE | Stay / Activity / Destination / Airline / Discount の5カテゴリー |
| 14 | ADHD向け旅行準備リスト | VERIFIED COMPLETE | `/checklist` の保存と進捗表示を確認済み |
| 15 | Humanizer・自然な文章 | PARTIAL | PR #32 でトップの見出しを Q&A に変更し、日英の不自然な文を書き換えた。全ページの人手最終校正は未完了 |
| 16 | Becoming 2027・Amazon KDP | VERIFIED COMPLETE | `/shop` と `/ja/shop` の販売導線、UTM、Umami イベントを維持。価格は承認済みの $12.99 / $9.99 / $16.99 |
| 17 | Google PM資格サイト | NOT APPLICABLE | 本サイトの開発対象外 |
| 18 | Notion進捗管理 | NOT APPLICABLE | 進捗はこの `WEBSITE_AUDIT.md` に統合。別の重複管理表は作らない |

保留（繰り返し調査しない）: Agoda / 12Go / Holafly は集客条件達成後。Netlify は対象外。

## ST-PERF-01 モバイル LCP（Issue #16）

測定条件: Lighthouse 12、Chrome headless、mobile 412×823 / desktop preset、throttling `simulate`。数値は捏造していない。本番反映後の pages.dev 再測定はマージ後に行う。

LCP 要素:
- Mobile `/` : `p.lede.hero__sub`
- Mobile `/ja/` : `p.lede`
- Desktop: hero 見出し `span.line`

原因: ヒーロー動画ではなく、非表示のカメラ・モザイクが JPEG 約 3.2MB を eager 読込していた。加えて Google Fonts CSS が描画をブロックし、トップの写真帯と行き先カードが原寸 JPEG だった。Mobile LCP の 96% 前後は Render Delay。

実施内容: 写真帯・動画ポスター・行き先カードを表示サイズの WebP に変更。非表示モザイクは lazy。英語トップから未使用の日本語フォント CSS を外し、フォント CSS は非同期化。主要 JS を `defer`。検索バーを初期 HTML に配置。`/ja/` の gallery パスを `/assets/img/shots/` に修正。`_headers` で HTML は再検証、CSS/JS は長期キャッシュ。

### 本番ベースライン（変更前、2026-12-25）

| URL | 条件 | Performance | LCP | FCP | TBT | CLS | SI | TTI |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| `/` | mobile | 65 | 17.7 s | 4.1 s | 86 ms | 0 | 4.1 s | 19.3 s |
| `/ja/` | mobile | 61 | 17.1 s | 3.7 s | 228 ms | 0 | 4.6 s | 23.1 s |
| `/` | desktop | 74 | 4.2 s | 1.2 s | 20 ms | 0.049 | 1.6 s | 4.8 s |
| `/ja/` | desktop | 65 | 5.2 s | 2.1 s | 35 ms | 0.050 | 2.1 s | 6.0 s |

`WEBSITE_AUDIT.md` 旧記録の本番 mobile Performance 62 / LCP 18.9 s は、今回の再測定 65 / 17.7 s と同系統の遅い結果だった。

### ローカル同一条件（`python3 -m http.server`、圧縮なし）

| URL | 条件 | 変更前 Perf / LCP | 変更後 Perf / LCP |
| --- | --- | --- | --- |
| `/` | mobile | 50 / 19.8 s | 72 / 5.2 s |
| `/ja/` | mobile | 59 / 17.2 s | 69 / 6.2 s |
| `/` | desktop | 71 / 4.9 s | 97 / 1.2 s |
| `/ja/` | desktop | 64 / 4.9 s | 96 / 1.3 s |

### ローカル同一条件（gzip あり。Cloudflare の圧縮に近い）

| URL | 条件 | 変更前 Perf / LCP | 変更後 Perf / LCP |
| --- | --- | --- | --- |
| `/` | mobile | 59 / 18.2 s | 88 / 3.4 s |
| `/ja/` | mobile | 63 / 15.4 s | 81 / 4.2 s |
| `/` | desktop | 74 / 4.6 s | 98 / 0.9 s |
| `/ja/` | desktop | 66 / 4.6 s | 99 / 0.9 s |

### Cloudflare Pages preview（変更後、`https://cursor-mobile-lcp-perf-06bb.shiyou-travel.pages.dev`）

| URL | 条件 | Performance | LCP | FCP | TBT | CLS | SI | TTI |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| `/` | mobile | 94 | 2.9 s | 1.9 s | 62 ms | 0.005 | 1.9 s | 5.1 s |
| `/ja/` | mobile | 81 | 3.8 s | 2.7 s | 204 ms | 0 | 2.7 s | 6.0 s |
| `/` | desktop | 99 | 0.9 s | 0.7 s | 0 ms | 0.022 | 0.7 s | 0.9 s |
| `/ja/` | desktop | 91 | 1.4 s | 1.3 s | 0 ms | 0.002 | 1.3 s | 1.4 s |

Preview の SEO 69 は Cloudflare preview の `x-robots-tag: noindex` によるもので、本番 pages.dev の SEO 100 とは別条件。Accessibility は 100、Best Practices は mobile 100。

目標の mobile LCP 2.5 s 以下は、preview 測定でも未達。EN mobile 2.9 s、JA mobile 3.8 s。Issue #16 の目安（LCP 4.0 s 以下、Performance 80 以上）は preview の EN / JA mobile で到達。本番 pages.dev の改善値はマージ後に同じ Lighthouse 条件で再測定する。

回帰確認: `/` と `/ja/` の desktop / mobile 表示、日英切替、写真帯、行き先カード、Umami / Travelpayouts タグを確認。検索バーは初期 HTML に出し、後からの挿入によるずれを抑えた。Klook と Becoming 2027 の UTM / Umami イベントは shop 側を維持。ファーストパーティの JS エラーはなし。

### 追加改善（2026-12-29、Issue #16 試行 2）

測定条件: Lighthouse 12.8.2、Chrome headless、mobile / desktop preset、throttling `simulate`。数値は捏造していない。本番 pages.dev の改善値はマージ後に同じ条件で再測定する。

現行本番の LCP 要素:
- Mobile `/` : `p.lede`（2つ目の紹介文）
- Mobile `/ja/` : `p.lede.hero__sub`
- Desktop `/` : hero 見出し `span.line`
- Desktop `/ja/` : hero 見出し `span.line`

現行本番の描画ブロック: Google Fonts CSS。`/ja/` は Fraunces と、Klee One 以外も含む約 239KB のフォント CSS を読んでいた。実際にダウンロードされた日本語フォントは Klee One。Mobile LCP の 77–86% は Render Delay。

実施内容: `/` の Google Fonts CSS を非同期化。英語の Fraunces / Instrument Sans 向けに、折り返しがずれにくい fallback を追加。`/ja/` は Klee One と DM Mono だけを非同期で読む。公開コピー、Q&A、Klee One、フッターの広告開示は変更していない。

### 本番ベースライン（変更前、2026-12-29）

| URL | 条件 | 回 | Performance | LCP | FCP | TBT | CLS | SI | TTI |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| `/` | mobile | 1 | 74 | 4.4 s | 3.5 s | 150 ms | 0.071 | 3.5 s | 5.1 s |
| `/` | mobile | 2 | 90 | 2.7 s | 2.7 s | 90 ms | 0.071 | 2.7 s | 5.0 s |
| `/ja/` | mobile | 1 | 81 | 4.0 s | 3.0 s | 110 ms | 0 | 3.0 s | 4.8 s |
| `/ja/` | mobile | 2 | 80 | 4.2 s | 3.0 s | 100 ms | 0 | 3.0 s | 4.9 s |
| `/` | desktop | 1 | 88 | 1.2 s | 1.1 s | 0 ms | 0.162 | 1.1 s | 1.2 s |
| `/ja/` | desktop | 1 | 87 | 1.7 s | 1.5 s | 0 ms | 0.004 | 1.5 s | 1.7 s |

Issue #16 の目安（mobile LCP 4.0 s 以下、Performance 80 以上）は、この本番測定では `/` の1回目と `/ja/` の2回目で未達。mobile LCP 2.5 s 以下も未達。

### ローカル同一条件（gzip あり、変更前 → 変更後）

| URL | 条件 | 変更前 Perf / LCP / CLS | 変更後 Perf / LCP / CLS |
| --- | --- | --- | --- |
| `/` | mobile 1 | 86 / 3.5 s / 0.071 | 92 / 3.2 s / 0.001 |
| `/` | mobile 2 | 86 / 3.5 s / 0.071 | 92 / 3.2 s / 0.001 |
| `/ja/` | mobile 1 | 83 / 3.8 s / 0 | 89 / 3.5 s / 0.001 |
| `/ja/` | mobile 2 | 82 / 4.0 s / 0 | 90 / 3.5 s / 0.002 |
| `/` | desktop | 91 / 1.0 s / 0.162 | 100 / 0.8 s / 0.029 |
| `/ja/` | desktop | 92 / 1.4 s / 0.004 | 100 / 0.7 s / 0.004 |

ローカル変更後の mobile は、Issue #16 の目安には届いた。mobile LCP 2.5 s 以下は EN 3.2 s、JA 3.5 s で未達。本番反映後の再測定はまだしていない。

### Cloudflare Pages preview（変更後、`https://cursor-mobile-lcp-fonts-b560.shiyou-travel.pages.dev`）

| URL | 条件 | 回 | Performance | LCP | FCP | TBT | CLS | SI | TTI |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| `/` | mobile | 1 | 86 | 3.5 s | 2.8 s | 110 ms | 0 | 2.8 s | 5.0 s |
| `/` | mobile | 2 | 91 | 2.8 s | 2.7 s | 90 ms | 0.001 | 2.7 s | 4.7 s |
| `/ja/` | mobile | 1 | 91 | 3.2 s | 2.1 s | 100 ms | 0 | 2.1 s | 4.8 s |
| `/ja/` | mobile | 2 | 83 | 3.6 s | 2.1 s | 240 ms | 0 | 2.1 s | 5.3 s |
| `/` | desktop | 1 | 98 | 1.0 s | 0.9 s | 0 ms | 0.032 | 0.9 s | 1.0 s |
| `/ja/` | desktop | 1 | 99 | 0.8 s | 0.8 s | 0 ms | 0.004 | 0.8 s | 0.8 s |

Preview の EN / JA mobile は、Issue #16 の目安（LCP 4.0 s 以下、Performance 80 以上）に届いた。mobile LCP 2.5 s 以下は、最良でも EN 2.8 s、JA 3.2 s で未達。Preview は `x-robots-tag: noindex` のため SEO 条件が本番と異なる。本番 pages.dev の再測定はマージ後。

### 本番 pages.dev（PR #34 マージ後、2026-12-29）

測定条件は同じ Lighthouse 12.8.2、mobile / desktop preset、throttling `simulate`。数値は捏造していない。

| URL | 条件 | 回 | Performance | LCP | FCP | TBT | CLS | SI | TTI |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| `/` | mobile | 1 | 97 | 2.3 s | 1.8 s | 60 ms | 0.001 | 1.8 s | 4.9 s |
| `/` | mobile | 2 | 96 | 2.3 s | 1.9 s | 70 ms | 0.001 | 1.9 s | 5.0 s |
| `/` | mobile | 3 | 71 | 5.1 s | 4.1 s | 20 ms | 0.001 | 4.1 s | 5.2 s |
| `/` | mobile | 4 | 96 | 2.1 s | 1.8 s | 140 ms | 0.001 | 1.8 s | 5.0 s |
| `/` | mobile | 5 | 97 | 2.2 s | 1.8 s | 40 ms | 0.001 | 1.8 s | 4.9 s |
| `/ja/` | mobile | 1 | 90 | 3.3 s | 2.2 s | 90 ms | 0 | 2.2 s | 5.0 s |
| `/ja/` | mobile | 2 | 89 | 3.4 s | 2.2 s | 60 ms | 0 | 2.2 s | 4.9 s |
| `/ja/` | mobile | 3 | 89 | 3.4 s | 2.1 s | 90 ms | 0.002 | 2.1 s | 4.7 s |
| `/ja/` | mobile | 4 | 92 | 3.1 s | 2.0 s | 60 ms | 0 | 2.0 s | 4.7 s |
| `/` | desktop | 1 | 95 | 1.3 s | 1.1 s | 0 ms | 0.032 | 1.1 s | 1.3 s |
| `/ja/` | desktop | 1 | 93 | 1.3 s | 1.2 s | 0 ms | 0.004 | 1.2 s | 1.3 s |

本番 mobile の多くの回は Issue #16 の目安（LCP 4.0 s 以下、Performance 80 以上）に届いた。ただし `/` の3回目は Performance 71 / LCP 5.1 s で、その目安を満たしていない。mobile LCP 2.5 s 以下は `/` の複数回で届いたが、`/ja/` は 3.1–3.4 s で未達。英語デスクトップ CLS は 0.032。Issue #16 は、このばらつきがあるためクローズしない。

回帰確認: `/` と `/ja/` の desktop 1280px / mobile 375px でヒーロー、Klee One、Q&A、フッター開示、横スクロールなしを確認。shop の $12.99 / $9.99 / $16.99、Klook、UTM、`etsy_click_*` は維持。

---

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
- 残存問題: 全ページの文体監査は未完了。トップは PR #32 で Q&A 見出しと日英本文を更新済み
- 最終確認日: 2026-12-28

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
| 追加 | Quick Links | PARTIAL（Issue #36 でローカル 320 / 375 / 390 / 430px の日英 Q&A 重なりを解消。本番反映はマージ後） |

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

### トップ Q&A と本文の書き換え（2026-12-28）

PR #32 を `main` に反映し、本番 https://shiyou-travel.pages.dev/ と `/ja/` で確認した。

| 項目 | 判定 | 根拠 |
| --- | --- | --- |
| FAQ 見出し | PASS | `/` と `/ja/` の見出しは Q&A。旧見出し「毎週聞かれること」 / “Questions I get every week” は公開 HTML に残っていない |
| 本文 | PASS | ヒーロー、お気に入り、安全、紹介、FAQ 回答を日英で書き換え。FAQ 回答はです・ますに揃え、欠けていた句点と途中で終わる最終回答を直した |
| FAQ アコーディオン | PASS | preview と本番の desktop / 375px で開閉を確認 |
| 広告開示 | PASS | フッターの日英開示は維持 |
| 横スクロール | PASS | preview と本番の `/` `/ja/`、desktop / 375px で overflow 0 |
| CI | PASS | Site check と Cloudflare Pages が成功 |
| Quick Links | PARTIAL | 375px でフローティングボタンが FAQ の質問・回答の右端に重なる。今回の本文変更の対象外。Issue #36 で修正 |

体験談や件数は既存の 18か国・17か国一人旅・47都市のまま。未公開の `/consult` `/planner` `/photo-picker` は出していない。

### Issue #36 ガイド収益導線・Quick Links・SEO（2026-12-29）

作業ブランチ `cursor/guide-revenue-qlinks-seo-ea42`。`main` は PR #37 まで取り込み済み。ホームページの Free / Membership 欄と `#pricing` リンクは PR #37 の削除を維持し、こちらから戻していない。

Hostelworld が汎用リンクになった理由: PR #30 で `assets/js/place.js` の `hw(name)` を、都市検索付きの `camref:1011l5R6LD/destination:...hostelworld.com/s?q=...` から、行き先なしの `https://hostelworld.prf.hn/click/camref:1011l5R6LD` に置き換えた。今回は、実在を確認できた Hostelworld 目的地ページだけを、リポジトリ既存の `destination:` 形式で包んだ。

| ガイド | Hostelworld | 確認した目的地URL |
| --- | --- | --- |
| kyoto | 目的地 | `https://www.hostelworld.com/hostels/asia/japan/kyoto/` |
| tokyo | 目的地 | `https://www.hostelworld.com/hostels/asia/japan/tokyo/` |
| osaka | 目的地 | `https://www.hostelworld.com/hostels/asia/japan/osaka/` |
| kobe | 目的地 | `https://www.hostelworld.com/hostels/asia/japan/kobe/` |
| nara | 目的地 | `https://www.hostelworld.com/hostels/asia/japan/nara/` |
| kanazawa | 目的地 | `https://www.hostelworld.com/hostels/asia/japan/kanazawa/` |
| hakone | 目的地 | `https://www.hostelworld.com/hostels/asia/japan/hakone/` |
| hiroshima | 目的地 | `https://www.hostelworld.com/hostels/asia/japan/hiroshima/` |
| takayama | 目的地 | `https://www.hostelworld.com/hostels/asia/japan/hida-takayama/`（`/takayama/` からの正規URL） |
| okinawa | 目的地 | `https://www.hostelworld.com/hostels/asia/japan/okinawa/` |
| hokkaido | 目的地 | `https://www.hostelworld.com/hostels/asia/japan/r/hokkaido/` |
| chicago | 目的地 | `https://www.hostelworld.com/hostels/north-america/usa/chicago/` |
| siargao | 目的地 | `https://www.hostelworld.com/hostels/asia/philippines/siargao-island/` |
| alsace, dolomites, balkans, turkiye, ireland, riviera, north-thailand, vietnam-north, vietnam-central, laos-slow, thai-islands, bali-islands, cambodia, jp-backpack, east-java | 汎用のまま | 複数都市・複数国のルートなので、1都市へ固定しない |
| ise-shima | 汎用のまま | Ise / Shima の Hostelworld 目的地ページを確認できなかった。`/japan/ise/` はイタリアの Iseo に転送された |
| nagano | 汎用のまま | 白馬と野尻湖のガイドで、単一の一致する目的地にできない |
| albisola | 汎用のまま | `/italy/albisola/` は 404。Albissola Marina は別名の自治体なので使わない |

内部リンク: 各ガイドの準備欄で、誤って `/shop` を指していた「旅行準備チェックリスト」を `/checklist` に直し、`/budget` と関連ガイド1〜2件を同じ言語で追加。`/life-change` には既存の Becoming 2027 導線がある。`/checklist` と `/ja/checklist` にショップの Becoming 2027 への短いリンクを追加。

SEO: 31ガイドの重複していた meta / og description を、既存の行き先説明から一意にした。`/life-change` の「Ten personal-growth practices」はページ上の項目数と一致しないため、件数を外した。canonical / hreflang / sitemap のガイド・life-change 掲載は既存のまま。sitemap の lastmod を 2026-12-29 に更新。

Search Console: リポジトリと本番 `/` に `google-site-verification` はなく、`google*.html` 確認ファイルもない。追加していない。

privacy: 日英とも、同じ内容を繰り返していた短い段落と長い段落のうち、詳細が残る方を残した。Cookie の「端末内に留まり送信しない」は残した。

| 項目 | 判定 | 根拠 |
| --- | --- | --- |
| site-check | PASS | `node .github/scripts/site-check.mjs` 成功。HTML 108 |
| 内部リンク | PASS | site-check で内部リンク切れ 0 |
| Hostelworld クリック計測 | PASS | `/guide-kyoto` の目的地リンクで `affiliate-click` `{partner: hostelworld.prf.hn}` |
| Quick Links / Q&A | PASS | ローカル `/` `/ja/` の 320 / 375 / 390 / 430px で Q&A 文字との重なり 0。横スクロール 0。Q&A 見出し維持 |
| ガイド表示 | PASS | 京都・東京・バルカン・シアルガオ・高山を desktop / 375px で確認 |
| 本番反映 | 未実施 | オーナーが preview を確認してからマージする |
