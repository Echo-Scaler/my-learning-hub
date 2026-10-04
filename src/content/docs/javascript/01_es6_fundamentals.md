---
title: 01. ES6+ Fundamentals
description: Modern JavaScript ES6+ Features - Destructuring, Spread, Arrow Functions and Modules
---

# Modern JavaScript (ES6+) Fundamentals

ခေတ်သစ် Web Development နှင့် Frontend Framework များ (React, Vue, Astro) တွင် ES6+ syntax သည် မဖြစ်မနေ သိရှိထားရမည့် အခြေခံဖြစ်ပါသည်။

## ၁။ `let`, `const` and Block Scope

- `const`: Reassignment မလုပ်နိုင်သော identifier များအတွက် သုံးသည်။ Default အနေဖြင့် အမြဲ `const` သုံးသင့်သည်။
- `let`: Value ပြောင်းလဲနိုင်သော variable များအတွက် သုံးသည်။
- `var`: Function-scoped ဖြစ်ပြီး hoisting ပြဿနာများရှိ၍ ခေတ်သစ် JS တွင် မသုံးတော့ပါ။

```javascript
const appName = "Learning Hub";
let activeUsers = 42;
activeUsers += 1;
```

## ၂။ Arrow Functions

Lexical `this` binding ရှိပြီး ပိုမိုကျစ်လစ်စွာ ရေးသားနိုင်သည်။

```javascript
// Traditional Function
function add(a, b) {
  return a + b;
}

// Arrow Function
const add = (a, b) => a + b;

const numbers = [1, 2, 3, 4, 5];
const doubled = numbers.map(n => n * 2);
```

## ၃။ Destructuring & Spread Operator

### Object & Array Destructuring
```javascript
const user = {
  id: 101,
  name: "Aung Aung",
  role: "Fullstack Developer",
  skills: ["PHP", "JavaScript", "Docker"]
};

// Object Destructuring with default value
const { name, role, country = "Myanmar" } = user;

// Array Destructuring
const [primarySkill, secondarySkill] = user.skills;
```

### Spread & Rest Operator (`...`)
```javascript
// Clone and merge objects
const baseConfig = { timeout: 5000, retries: 3 };
const devConfig = { ...baseConfig, debug: true, timeout: 10000 };

// Rest parameter in function
function sumAll(...numbers) {
  return numbers.reduce((acc, curr) => acc + curr, 0);
}
```

## ၄။ Array Methods: `map`, `filter`, `reduce`

```javascript
const products = [
  { id: 1, name: "Laptop", price: 1200, inStock: true },
  { id: 2, name: "Mouse", price: 25, inStock: true },
  { id: 3, name: "Keyboard", price: 75, inStock: false },
];

// In-stock items only
const availableProducts = products.filter(p => p.inStock);

// Total inventory value
const totalValue = products
  .filter(p => p.inStock)
  .reduce((sum, p) => sum + p.price, 0);
```
