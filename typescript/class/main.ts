// 問題は problems.md を参照

class Person {
  static count = 0;

  name: string;
  #age: number;

  constructor(name: string, age: number) {
    this.name = name;
    this.#age = age;
    Person.count++;
  }

  isAdult(): boolean {
    return this.#age >= 18;
  }

  get age(): number {
    return this.#age;
  }

  set age(value: number) {
    if (value < 0) {
      console.warn("年齢は0以上にしてください");
    } else {
      this.#age = value;
    }
  }

  static getCount(): number {
    return this.count;
  }

  greet(): void {
    if (this.isAdult()) {
      console.log(
        `こんにちは、私は${this.name}です。${this.#age}歳です。（大人です）`,
      );
    } else {
      console.log(
        `こんにちは、私は${this.name}です。${this.#age}歳です。（未成年です）`,
      );
    }
  }
}

const taro = new Person("太郎", 25);
const etu = new Person("太郎", 25);
taro.greet();
console.log(Person.getCount());

// console.log(taro.age); // 25
// taro.age = 30;
// console.log(taro.age); // 30
// taro.age = -5; // 警告が出て、ageは変わらない（30のまま）
// console.log(taro.age); // 30

// class Student extends Person {
//   school: string;
//
//   constructor(name: string, age: number, school: string) {
//     super(name, age);
//     this.school = school;
//   }
//
//   introduce(): void {
//     console.log(`${this.name}です。${this.school}に通っています。`);
//   }
//
//   greet(): void {
//     super.greet();
//     console.log(`（${this.school}の生徒です）`);
//   }
// }

// const hanako = new Student("花子", 16, "隅田川高校");
// hanako.greet();
