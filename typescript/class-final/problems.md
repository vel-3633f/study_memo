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

- [ ] 在庫（stock）を外部から直接壊せない設計になっているか
- [ ] `sell()` の境界条件（ちょうど在庫と同じ数、在庫より多い数、0個）を考慮したか
- [ ] `PerishableProduct.sell()` は「丸ごと書き直し」ではなく、親の処理を再利用しているか
- [ ] クラス全体で共有するカウントの仕組みが、インスタンスごとの値と混同されていないか
- [ ] 型注釈（引数・戻り値）が適切に付いているか
