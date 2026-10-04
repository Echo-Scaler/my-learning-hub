---
title: 02. OOP Advanced in PHP
description: PHP Object-Oriented Programming၊ Classes၊ Interfaces၊ Traits နှင့် Dependency Injection
---

# Object-Oriented Programming (OOP) in PHP

ခေတ်မီ PHP application များနှင့် Framework များ (ဥပမာ Laravel, Symfony) သည် OOP ဒီဇိုင်းပေါ်တွင် အခြေခံထားပါသည်။

## ၁။ Class & Constructor Property Promotion (PHP 8+)

PHP 8 တွင် Constructor Property Promotion ကို အသုံးပြု၍ boilerplate code များကို လျှော့ချနိုင်သည်။

```php
<?php
declare(strict_types=1);

namespace App\Models;

class User {
    public function __construct(
        public readonly int $id,
        public string $name,
        public string $email,
        private string $passwordHash
    ) {}

    public function verifyPassword(string $password): bool {
        return password_verify($password, $this->passwordHash);
    }
}
```

## ၂။ Inheritance & Abstract Classes

```php
<?php
abstract class PaymentGateway {
    public function __construct(protected string $apiKey) {}

    abstract public function charge(float $amount): bool;
}

class StripeGateway extends PaymentGateway {
    public function charge(float $amount): bool {
        // Stripe API integration logic
        return true;
    }
}
```

## ၃။ Interfaces & Polymorphism

Interface များသည် Loose Coupling ဖြစ်စေပြီး Unit Testing ပြုလုပ်ရာတွင် လွန်စွာ အသုံးဝင်ပါသည်။

```php
<?php
interface NotifierInterface {
    public function send(string $recipient, string $message): void;
}

class EmailNotifier implements NotifierInterface {
    public function send(string $recipient, string $message): void {
        mail($recipient, "Notice", $message);
    }
}

class OrderService {
    public function __construct(private NotifierInterface $notifier) {}

    public function completeOrder(string $userEmail): void {
        // order completion logic...
        $this->notifier->send($userEmail, "Your order is confirmed!");
    }
}
```

## ၄။ Traits

Code reuse ပြုလုပ်ရန် Traits ကို အသုံးပြုနိုင်သည်။

```php
<?php
trait HasTimestamps {
    public \DateTimeImmutable $createdAt;
    public ?\DateTimeImmutable $updatedAt = null;

    public function initializeTimestamps(): void {
        $this->createdAt = new \DateTimeImmutable();
    }
}
```
