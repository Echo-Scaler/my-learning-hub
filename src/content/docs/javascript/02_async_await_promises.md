---
title: 02. Async/Await & Promises
description: JavaScript Asynchronous Programming၊ Event Loop၊ Promises နှင့် Async/Await Pattern များ
---

# Asynchronous JavaScript: Promises & Async/Await

JavaScript သည် Single-Threaded Language ဖြစ်သော်လည်း Event Loop နှင့် Asynchronous Operations များကြောင့် Non-blocking I/O ကို လုပ်ဆောင်နိုင်ပါသည်။

## ၁။ Understanding Promises

Promise တစ်ခုတွင် အဓိက States (၃) ခု ရှိပါသည်:
1. `pending`: Initial state
2. `fulfilled`: Operation အောင်မြင်စွာ ပြီးဆုံးပြီး `resolve()` ဖြစ်သွားသော state
3. `rejected`: Error ဖြစ်ပြီး `reject()` ဖြစ်သွားသော state

```javascript
function fetchUserData(userId) {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      if (userId > 0) {
        resolve({ id: userId, name: "Kyaw Wai Yan", status: "Active" });
      } else {
        reject(new Error("Invalid User ID"));
      }
    }, 1000);
  });
}

// Consuming with .then() / .catch()
fetchUserData(1)
  .then(user => console.log("User:", user.name))
  .catch(err => console.error("Error:", err.message));
```

## ၂။ Modern Async / Await Pattern

Async/Await သည် Promises များကို Synchronous-like readable code ပုံစံဖြင့် ရေးသားနိုင်စေပါသည်။

```javascript
async function loadDashboard() {
  try {
    const user = await fetchUserData(1);
    console.log("Logged in user:", user);
    return user;
  } catch (error) {
    console.error("Dashboard error:", error);
    throw error;
  } finally {
    console.log("Dashboard operation completed.");
  }
}
```

## ၃။ Parallel Execution with `Promise.all` & `Promise.allSettled`

API calls များကို အပြိုင် (parallel) ခေါ်ယူခြင်းဖြင့် latency ကို သိသိသာသာ လျှော့ချနိုင်သည်။

```javascript
async function fetchBatchData() {
  const [categoriesRes, productsRes] = await Promise.all([
    fetch("/api/categories"),
    fetch("/api/products")
  ]);

  const categories = await categoriesRes.json();
  const products = await productsRes.json();

  return { categories, products };
}
```
