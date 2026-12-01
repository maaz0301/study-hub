// OOP in simple words. Each idea is shown in C# and then in JavaScript (the JavaScript runs in the browser).
const cs = (code, text) => [code, text, 'csharp'];
const js = (code, text) => [code, text, 'javascript', 'js'];
const L = (n, title, sub, big, steps, mistakes) => ({ n, title, sub, big, steps, mistakes, lang: 'csharp' });

export const groups = [
  { id: 'oop-1-the-four-pillars', title: 'Tutorial 1: Classes and the four pillars (lessons 1–5)', from: 1, to: 5 },
  { id: 'oop-2-design', title: 'Tutorial 2: Using OOP well (lessons 6–8)', from: 6, to: 8 },
];

export const lessons = [
  L(1, 'Class and object', 'A class is the plan, an object is the thing built from it.',
    'Think of a **class** as the drawing of a car and an **object** as a real car made from that drawing. One drawing, many cars. A class holds **data** (colour, speed) and **actions** (drive, brake).',
    [
      cs('class Car\n{\n    public string Color;\n    public int Speed;\n\n    public void Drive() => Console.WriteLine($"{Color} car at {Speed} km/h");\n}\n\nvar a = new Car { Color = "Red", Speed = 60 };\nvar b = new Car { Color = "Blue", Speed = 90 };\na.Drive();\nb.Drive();', '`Car` is the plan. `a` and `b` are two separate objects with their own data.'),
      js('class Car {\n  constructor(color, speed) {\n    this.color = color;\n    this.speed = speed;\n  }\n  drive() {\n    console.log(`${this.color} car at ${this.speed} km/h`);\n  }\n}\n\nnew Car("Red", 60).drive();\nnew Car("Blue", 90).drive();', 'The same idea in JavaScript. Press **Try it Yourself** and add a third car.'),
    ],
    ['Calling a method on the class instead of an object.', 'Forgetting `new`.']),

  L(2, 'Encapsulation: protect your data', 'Keep data private and allow changes only through methods.',
    'Like an **ATM**: you cannot reach into the machine and take money. You use buttons, and the machine checks the rules. Hide the data, expose safe actions.',
    [
      cs('class BankAccount\n{\n    private decimal balance;                 // hidden\n    public decimal Balance => balance;       // read only\n\n    public void Deposit(decimal amount)\n    {\n        if (amount <= 0) throw new ArgumentException("Amount must be positive");\n        balance += amount;\n    }\n}', '`balance` is `private`: the only way in is `Deposit`, which checks the rule.'),
      js('class BankAccount {\n  #balance = 0;                       // private\n  get balance() { return this.#balance; }\n  deposit(amount) {\n    if (amount <= 0) throw new Error("Amount must be positive");\n    this.#balance += amount;\n  }\n}\n\nconst acc = new BankAccount();\nacc.deposit(100);\nconsole.log(acc.balance);\ntry { acc.deposit(-5); } catch (e) { console.log(e.message); }', '`#balance` cannot be touched from outside. The bad deposit is rejected.'),
    ],
    ['Making every field public: any code can put the object in a broken state.', 'Writing a setter for everything: that is just a public field with extra steps.']),

  L(3, 'Inheritance: reuse from a parent', 'A child class gets everything its parent has.',
    'A **dog is an animal**. The `Dog` class reuses what `Animal` already does and adds its own behaviour. Use inheritance only for a true "is a" relationship.',
    [
      cs('class Animal\n{\n    public string Name = "";\n    public void Eat() => Console.WriteLine($"{Name} is eating");\n}\n\nclass Dog : Animal            // Dog inherits Animal\n{\n    public void Bark() => Console.WriteLine("Woof");\n}\n\nvar d = new Dog { Name = "Rex" };\nd.Eat();    // from Animal\nd.Bark();   // its own', 'The `:` means "inherits from".'),
      js('class Animal {\n  constructor(name) { this.name = name; }\n  eat() { console.log(`${this.name} is eating`); }\n}\nclass Dog extends Animal {\n  bark() { console.log("Woof"); }\n}\n\nconst d = new Dog("Rex");\nd.eat();\nd.bark();', '`extends` is the JavaScript word for inheritance.'),
    ],
    ['Deep chains (A → B → C → D) that are hard to follow.', 'Inheriting only to reuse code when there is no "is a" relationship.']),

  L(4, 'Polymorphism: same call, different behaviour', 'One method name, each type does it its own way.',
    'Press **play** on a music app, a video app or a game: the same button does the right thing for each. In code you call `Speak()` and each animal answers differently.',
    [
      cs('class Animal\n{\n    public virtual string Speak() => "...";\n}\nclass Dog : Animal { public override string Speak() => "Woof"; }\nclass Cat : Animal { public override string Speak() => "Meow"; }\n\nAnimal[] pets = { new Dog(), new Cat() };\nforeach (var p in pets) Console.WriteLine(p.Speak());   // Woof, Meow', '`virtual` allows a child to replace the method, `override` replaces it. This is **runtime** polymorphism.'),
      cs('int Add(int a, int b) => a + b;\ndouble Add(double a, double b) => a + b;   // same name, different types', '**Overloading** (same name, different parameters) is compile-time polymorphism. (Shown as class methods in real code.)'),
      js('class Animal { speak() { return "..."; } }\nclass Dog extends Animal { speak() { return "Woof"; } }\nclass Cat extends Animal { speak() { return "Meow"; } }\n\nfor (const pet of [new Dog(), new Cat()]) {\n  console.log(pet.speak());\n}', 'The loop does not care which animal it has.'),
    ],
    ['Confusing **override** (replace a parent method) with **overload** (same name, other parameters).', 'Writing `if (type == "dog")` chains instead of letting the object decide.']),

  L(5, 'Abstraction: show what, hide how', 'Expose a simple action and hide the details.',
    'You press the accelerator and the car moves. You do not need to know about pistons. An **abstract class** or **interface** says *what* can be done; each class decides *how*.',
    [
      cs('abstract class Shape\n{\n    public abstract double Area();                       // what: no body\n    public void Print() => Console.WriteLine($"Area: {Area():F2}");\n}\nclass Circle : Shape\n{\n    public double R;\n    public override double Area() => Math.PI * R * R;    // how\n}\n\nShape s = new Circle { R = 2 };\ns.Print();        // Area: 12.57\n// new Shape();   // error: abstract classes cannot be created', 'Every shape must provide `Area`, but shared code like `Print` is written once.'),
      js('class Shape {\n  area() { throw new Error("area() not implemented"); }\n  print() { console.log("Area:", this.area().toFixed(2)); }\n}\nclass Circle extends Shape {\n  constructor(r) { super(); this.r = r; }\n  area() { return Math.PI * this.r ** 2; }\n}\n\nnew Circle(2).print();', 'JavaScript has no `abstract` keyword, so we throw an error if a child forgets.'),
    ],
    ['Thinking abstraction and encapsulation are the same: abstraction hides **complexity**, encapsulation protects **data**.']),

  L(6, 'Interface vs abstract class', 'A promise of methods, or a half-built parent.',
    'An **interface** is a contract: "I can do these things". A class can sign many contracts. An **abstract class** is a partly built parent with shared code and fields; a class can have only **one**.',
    [
      cs('interface IFlyer  { void Fly(); }\ninterface ISwimmer { void Swim(); }\n\nclass Duck : IFlyer, ISwimmer        // many interfaces are fine\n{\n    public void Fly()  => Console.WriteLine("Flap");\n    public void Swim() => Console.WriteLine("Splash");\n}', 'Use an interface for a **capability** that unrelated classes can share.'),
      js('const canFly = { fly() { console.log("Flap"); } };\nconst canSwim = { swim() { console.log("Splash"); } };\n\nclass Duck {}\nObject.assign(Duck.prototype, canFly, canSwim);\n\nconst d = new Duck();\nd.fly();\nd.swim();', 'JavaScript has no interfaces; small "mixins" give the same effect. TypeScript adds real interfaces.'),
    ],
    ['Using an abstract class when classes share no code: an interface is enough.']),

  L(7, 'Composition over inheritance', 'Build objects out of parts.',
    'A car **has an** engine; it is not a kind of engine. Give a class the parts it needs and swap them easily. This is often more flexible than inheritance.',
    [
      cs('interface IEngine { string Start(); }\nclass PetrolEngine : IEngine { public string Start() => "Vroom"; }\nclass ElectricEngine : IEngine { public string Start() => "Hummm"; }\n\nclass Car\n{\n    private readonly IEngine engine;\n    public Car(IEngine engine) => this.engine = engine;   // given from outside\n    public string Start() => engine.Start();\n}\n\nConsole.WriteLine(new Car(new ElectricEngine()).Start());', 'Passing the engine in is **dependency injection**: easy to change and to test.'),
      js('const petrol = { start: () => "Vroom" };\nconst electric = { start: () => "Hummm" };\n\nclass Car {\n  constructor(engine) { this.engine = engine; }\n  start() { return this.engine.start(); }\n}\n\nconsole.log(new Car(petrol).start());\nconsole.log(new Car(electric).start());', 'Same car class, different behaviour, no new subclass.'),
    ],
    ['Creating the part inside the class (`new PetrolEngine()`), which locks you to one type.']),

  L(8, 'SOLID in simple words', 'Five habits for classes that are easy to change.',
    '**S**: one class, one job. **O**: add new behaviour without editing old code. **L**: a child must work wherever the parent works. **I**: small interfaces. **D**: depend on interfaces, not concrete classes.',
    [
      cs('// S: one job each\nclass Invoice      { public decimal Total; }\nclass InvoiceSaver { public void Save(Invoice i) { /* database */ } }\nclass InvoicePdf   { public void Print(Invoice i) { /* printing */ } }', 'Changing the PDF layout cannot break saving.'),
      js('// O: add a new discount without editing checkout()\nconst discounts = {\n  none: (t) => t,\n  student: (t) => t * 0.9,\n  vip: (t) => t * 0.8,\n};\nconst checkout = (total, kind) => discounts[kind](total);\n\ndiscounts.eid = (t) => t - 50;   // new rule, old code untouched\nconsole.log(checkout(1000, "student"), checkout(1000, "eid"));', 'Open for extension, closed for modification.'),
    ],
    ['Treating SOLID as strict law: apply it when it makes change easier, not to create endless tiny classes.']),
];
