---
slug: oop
title: OOP in Simple Words
subtitle: Classes, the four pillars, interfaces and SOLID with C# and JavaScript, plus interview Q&A
emoji: 🧱
accent: #f59e0b
category: Coding Interviews
---

# Start here

## OOP in one minute

**Object-Oriented Programming** means building a program from **objects**: little units that keep their own data and know what they can do. Four ideas hold it together.

| Pillar | In simple words | Everyday example |
|---|---|---|
| Encapsulation | Hide the data, allow safe actions | An ATM: you use buttons, not the cash box |
| Abstraction | Show *what*, hide *how* | A car pedal: you press it, you do not see the engine |
| Inheritance | A child reuses the parent | A dog is an animal |
| Polymorphism | Same call, different behaviour | "Play" works for music and video |

Memory trick: **A PIE** = Abstraction, Polymorphism, Inheritance, Encapsulation.

# Interview questions

## What is OOP?

A way of organising code around **objects** that combine data and behaviour. It makes large programs easier to understand, reuse and change.

## What is the difference between a class and an object?

A **class** is the blueprint. An **object** is one real instance built from it. `class Car` is the plan; `new Car()` is an actual car in memory.

## What are the four pillars of OOP?

**Encapsulation** (protect data), **abstraction** (hide complexity), **inheritance** (reuse a parent) and **polymorphism** (one call, many behaviours).

## What is the difference between abstraction and encapsulation?

**Abstraction** hides *complexity*: you see only what you can do. **Encapsulation** hides and protects *data*: it can change only through the methods you allow.

## What is the difference between overloading and overriding?

**Overloading**: same method name, different parameters, chosen at compile time. **Overriding**: a child replaces the parent's method with the same signature, chosen at run time.

## What is the difference between an abstract class and an interface?

An abstract class can have fields, constructors and shared code, and a class can inherit only **one**. An interface is a contract; a class can implement **many**. Pick an interface for a capability, an abstract class for a shared base.

## What do virtual, override and new mean in C#?

`virtual` allows a child to replace a method. `override` replaces it, so the child's version runs even through a parent reference. `new` only **hides** the parent method: through a parent reference the parent's version still runs.

## What is a constructor?

A special method that runs when an object is created, used to put it in a valid starting state. It has the class's name and no return type.

## What is the difference between public, private and protected?

`public`: anyone. `private`: only this class. `protected`: this class and its children. C# also has `internal`: anywhere in the same assembly.

## What is a static member?

It belongs to the **class itself**, not to each object. There is one copy, used as `Math.Sqrt(4)` without creating anything.

## Why is composition often preferred over inheritance?

Inheritance ties a child tightly to its parent. Composition gives a class the parts it needs ("has a"), which can be swapped and tested separately.

## What is the Liskov Substitution Principle, in simple words?

A child must work anywhere the parent is expected, without surprises. A `Square` that breaks code written for `Rectangle` violates it.

## What is dependency injection?

Instead of a class creating what it needs, you **pass it in**, usually through the constructor. This makes code flexible and testable.

## Can you create an object of an abstract class or an interface?

No. You create an object of a class that completes it, and may hold it in a variable of the abstract or interface type.
