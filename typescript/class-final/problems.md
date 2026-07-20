# クラス最終試験：在庫管理システム

これまで学んだクラスの要素（コンストラクタ、メソッド、継承、`super`、オーバーライド、
privateフィールド、getter/setter、static）を、ヒントなしで自分で組み合わせて設計する。

問題文だけを頼りに、`main.ts` にゼロからコードを書くこと。

---

## 要件

### 1. `Product` クラス

- `name`（商品名: string）、`price`（価格: number）、`stock`（在庫数: number）を持つ
- 在庫数は外部から直接書き換えられないようにすること（他の要件を満たすために必要な設計を自分で考える）
- `sell(quantity: number)` メソッド
  - 在庫が足りていれば在庫を減らし、`true` を返す
  - 在庫が足りなければ何もせず、`false` を返す（マイナス在庫を作らない）
- `restock(quantity: number)` メソッド
  - 在庫を増やす（`quantity` が0以下の場合は何もしない）
- `getStockValue()` メソッド
  - 「価格 × 在庫数」（在庫の金額換算）を返す

### 2. `PerishableProduct` クラス（`Product` を継承）

- 追加で `expiryDays`（賞味期限までの日数: number）を持つ
- `sell(quantity: number)` をオーバーライドする。戻り値は親と同じく `boolean`
  - 中身を丸ごと書き直すのではなく、`super.sell(quantity)` を呼び出して親の在庫チェック・在庫減少の処理をそのまま使う
  - `super.sell(quantity)` の戻り値が `true`（＝実際に売れた）だった場合のみ、追加で
    `"（賞味期限まで残り◯日）"` という文字列をコンソールに出す。ただしこの警告を出すのは `expiryDays` が7以下の場合だけ
    （8日以上残っている場合は警告を出さない。在庫不足で売れなかった場合＝`false`の場合も何も出さない）
  - 最終的な `sell()` の戻り値も、`super.sell(quantity)` の結果（`true`/`false`）をそのまま返す

**イメージ（穴埋めではなく、考え方のヒントとして）:**
`sell()`の中で「まず親のsellを呼ぶ→結果を変数に入れる→resultがtrueかつexpiryDaysが7以下なら警告→最後にresultを返す」という流れになる。

### 3. 商品数のカウント

- これまでに作成された `Product`（`PerishableProduct` も含む）の総数を、
  クラス全体で共有される仕組みでカウントできるようにする
- 現在の総数を取得する手段を用意する（インスタンスを経由せずに呼び出せること）

---

## 動作確認の例

以下のようなコードで一通り試せるように、自分でテストコードも書くこと。

```ts
const apple = new Product("りんご", 150, 10);
console.log(apple.sell(3));   // true、在庫は7になる
console.log(apple.sell(100)); // false、在庫は7のまま
console.log(apple.getStockValue()); // 150 * 7 = 1050

const milk = new PerishableProduct("牛乳", 200, 5, 3);
milk.sell(1); // 売れた上に、賞味期限の警告も出るはず

// これまで作った商品の総数を表示する
```

---

## 評価ポイント（自己チェック用）

- [x] 在庫（stock）を外部から直接壊せない設計になっているか
      → `#stock` でprivate化。外部からは `sell()`/`restock()` を経由しないと変更できない設計になっている。
- [x] `sell()` の境界条件（ちょうど在庫と同じ数、在庫より多い数、0個）を考慮したか
      → 当初 `>` だったが `>=` に修正済み。在庫ちょうど分を売る（例: 在庫5に5個売る→true、在庫0に）、超過（false）を実際に確認し、両方とも意図通りだった。
- [x] `PerishableProduct.sell()` は「丸ごと書き直し」ではなく、親の処理を再利用しているか
      → `super.sell(quantity)` を呼び、その戻り値を使って警告判定・最終的な戻り値を組み立てている。親の在庫チェック・減算ロジックの二重実装がない。
- [x] クラス全体で共有するカウントの仕組みが、インスタンスごとの値と混同されていないか
      → `static count` + `Product.count++`（コンストラクタ内）+ `static getCount()`。呼び出し側は `Product.getCount()` とクラス名から呼んでおり、`this.count` のような取り違えもない。
- [x] 型注釈（引数・戻り値）が適切に付いているか
      → 引数・戻り値ともにおおむね適切。`restock`/`getStockValue` は戻り値の型注釈が省略されているが、TypeScriptの型推論により実害はない（`restock`は`void`、`getStockValue`は`number`と正しく推論される）。

**総評:** 継承・`super`・private・static・getter/setter的な設計判断まで、ヒントなしで一通り正しく組み上げられた。特に「境界値を自分で疑って実際に試す」姿勢ができていたのが良かった（賞味期限が長い商品や在庫ぴったりのケースを追加検証し、条件漏れがないことを確認済み）。
