interface Coffee {
  getDescription(): string;
  getCost(): number;
}

class BasicCoffee implements Coffee {
  getDescription(): string {
    return "Basic Coffee";
  }

  getCost(): number {
    return 100;
  }
}

abstract class CoffeeDecorator implements Coffee {
  protected coffee: Coffee;

  public constructor(coffee: Coffee) {
    this.coffee = coffee;
  }

  abstract getDescription(): string;

  abstract getCost(): number;
}

class MilkDecorator extends CoffeeDecorator {
  constructor(coffee: Coffee) {
    super(coffee);
  }

  getDescription(): string {
    return `${this.coffee.getDescription()}, Milk`;
  }

  getCost(): number {
    return this.coffee.getCost() + 20;
  }
}

class SugarDecorator extends CoffeeDecorator {
  constructor(coffee: Coffee) {
    super(coffee);
  }

  getDescription(): string {
    return `${this.coffee.getDescription()}, sugar`;
  }

  getCost(): number {
    return this.coffee.getCost() + 10;
  }
}

const basicCoffeeWithMilk = new MilkDecorator(new BasicCoffee());
console.log(basicCoffeeWithMilk.getDescription()); // Basic Coffee, Milk
console.log(basicCoffeeWithMilk.getCost()); // 120

const basicCoffeeWithMilkAndSugar = new SugarDecorator(
  new MilkDecorator(new BasicCoffee()),
);
console.log(basicCoffeeWithMilkAndSugar.getDescription()); // Basic Coffee, Milk, sugar
console.log(basicCoffeeWithMilkAndSugar.getCost()); // 130
