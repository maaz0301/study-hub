# More interview questions

## What are the SOLID principles? Give a one-line example of each.

SOLID is five design guidelines for code that is easy to change:

- **S: Single Responsibility.** A class should have **one reason to change**. An `InvoicePrinter` should not also calculate tax and send emails.
- **O: Open/Closed.** Open for **extension**, closed for **modification**. Add a new payment type by adding a new class, not by editing a growing `if/else` chain.
- **L: Liskov Substitution.** A subclass must work anywhere its parent is expected, without surprises. A `Square` that breaks a `Rectangle`'s width and height rules violates it.
- **I: Interface Segregation.** Prefer **small, focused interfaces**. Do not force a class to implement methods it does not use (a read-only report should not have to implement `Save()`).
- **D: Dependency Inversion.** Depend on **abstractions**, not concrete classes. A service takes an `IEmailSender`, and the real sender is **injected**, which makes testing easy.

They are guidelines, not laws: following them blindly can produce too many tiny classes, so use them where change actually happens.

## What is the Singleton pattern, and why is it often criticised?

A **Singleton** ensures a class has **exactly one instance** and gives a global way to reach it (for example configuration, a logger or a connection pool).

```python
class Config:
    _inst = None
    def __new__(cls):
        if cls._inst is None:
            cls._inst = super().__new__(cls)
        return cls._inst

print(Config() is Config())   # True: the same object every time
```

Why people criticise it: it is **global state in disguise**, so code that uses it is **hard to test** (tests share state), it hides dependencies, and it can cause problems with **threads** unless creation is made thread-safe. Better alternative: create **one instance at startup** and pass it in through **dependency injection**; most DI containers can register a service with a "singleton lifetime" without writing the pattern by hand.

## What is the Factory pattern, and when do you use it?

A **factory** is code whose job is to **create objects**, so callers do not need to know which concrete class they get.

- **Simple factory:** one function that returns the right class based on input (`make_notifier("sms")`).
- **Factory method:** a base class defines `create()`, and subclasses decide which class to create.
- **Abstract factory:** creates **families** of related objects (a UI toolkit that makes matching buttons and menus for each platform).

Use it when creation logic is **complex or changes**, when the exact type is only known at runtime (config, user choice), or when you want callers to depend on an **interface** instead of a concrete class. It supports the Open/Closed and Dependency Inversion principles. Do not add one for a class that is simply created with `new`.

## What is the Observer pattern? Where do you see it in real code?

The **Observer** pattern lets one object (the **subject** or publisher) notify many others (**observers** or subscribers) when something happens, **without knowing who they are**. It gives loose coupling.

```python
class Bus:
    def __init__(self): self.subs = []
    def subscribe(self, fn): self.subs.append(fn)
    def publish(self, event): [fn(event) for fn in self.subs]

bus, seen = Bus(), []
bus.subscribe(lambda e: seen.append("email:" + e))
bus.subscribe(lambda e: seen.append("log:" + e))
bus.publish("order-1")
print(seen)    # ['email:order-1', 'log:order-1']
```

You see it everywhere: **events** and delegates in C#, `addEventListener` in the browser, `EventEmitter` in Node, React state updates re-rendering components, and message brokers (pub/sub) at larger scale. Watch for **memory leaks** (forgetting to unsubscribe), unpredictable **order** of notifications, and errors in one observer affecting the others.

## What is the Strategy pattern?

**Strategy** lets you **swap an algorithm at runtime** by putting each variation behind the same interface and passing it in, instead of using a big `if/else` or `switch`.

```python
class Shipping:
    def __init__(self, strategy): self.strategy = strategy
    def cost(self, kg): return self.strategy(kg)

print(Shipping(lambda kg: 5 + 2 * kg).cost(3))   # 11  per-kg rate
print(Shipping(lambda kg: 12).cost(3))           # 12  flat rate
```

Examples: payment methods, sorting rules, discount calculations, compression types. New behaviour means a **new strategy class**, not edits to existing code (Open/Closed), and each strategy is easy to test alone. In languages with first-class functions, a function or lambda often replaces the whole class hierarchy.

## What do coupling and cohesion mean, and which should be high?

- **Cohesion** is how closely the parts **inside** a module belong together. Aim for **high cohesion**: a class does one clear job and its methods work on the same data.
- **Coupling** is how much modules **depend on each other**. Aim for **low coupling**: you can change or replace one module without breaking others.

Low coupling comes from depending on **interfaces**, hiding internal details (encapsulation), using **dependency injection** and events, and avoiding shared global state. High cohesion comes from the **Single Responsibility** principle. Together they make code easier to test, understand and change. A quick smell test: if a small change forces edits in many classes, coupling is too high; if a class's name needs "And" or "Manager", cohesion is probably too low.
