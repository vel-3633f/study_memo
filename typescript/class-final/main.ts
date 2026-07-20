// 最終試験: problems.md を参照。ヒントなしでゼロから書くこと。

class Product {
  name: string;
  price: number;
  #stock: number;
  static count = 0;

  constructor(name: string, price: number, stock: number) {
    this.name = name;
    this.price = price;
    this.#stock = stock;
    Product.count++;
  }

  sell(quantity: number): boolean {
    if (this.#stock >= quantity) {
      this.#stock = this.#stock - quantity;
      return true;
    } else {
      return false;
    }
  }

  restock(quantity: number) {
    if (quantity > 0) {
      this.#stock = this.#stock + quantity;
    }
  }
  getStockValue() {
    return this.price * this.#stock;
  }

  static getCount(): number {
    return this.count;
  }
}

class PerishableProduct extends Product {
  expiryDays: number;
  constructor(name: string, price: number, stock: number, expiryDays: number) {
    super(name, price, stock);
    this.expiryDays = expiryDays;
  }

  sell(quantity: number): boolean {
    const result = super.sell(quantity);

    if (result && this.expiryDays <= 7) {
      console.warn(`（賞味期限まで残り${this.expiryDays}日）`);
    }
    return result;
  }
}

const apple = new Product("りんご", 150, 10);
console.log(apple.sell(3)); // true、在庫は7になる
console.log(apple.sell(100)); // false、在庫は7のまま
console.log(apple.getStockValue()); // 150 * 7 = 1050

const milk = new PerishableProduct("牛乳", 200, 5, 3);
milk.sell(1); // 売れた上に、賞味期限の警告も出るはず

// これまで作った商品の総数を表示する
console.log(Product.getCount());
