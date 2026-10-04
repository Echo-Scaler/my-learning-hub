---
title: 01. PHP Syntax and Basics
description: PHP အခြေခံ သဘောတရားများ၊ Data Types၊ Control Structures နှင့် Functions များ
---

# PHP Syntax & Basics

PHP (Hypertext Preprocessor) သည် Backend Web Development အတွက် ကျယ်ကျယ်ပြန့်ပြန့် အသုံးပြုသော Server-side Scripting Language ဖြစ်ပါသည်။

## ၁။ PHP Basic Syntax

PHP code များကို `<?php ... ?>` tag အတွင်း ရေးသားရပါသည်။

```php
<?php
// Single-line comment
# Single-line comment
/* Multi-line comment */

$greeting = "မင်္ဂလာပါ";
$year = 2026;

echo "$greeting - $year";
?>
```

## ၂။ Data Types & Variables

PHP တွင် Dynamic Typing ကို အသုံးပြုသော်လည်း PHP 7/8 မှစ၍ Type Declarations များကို ထောက်ပံ့ပေးထားသည်။

- **Scalar Types**: `string`, `int`, `float`, `bool`
- **Compound Types**: `array`, `object`, `callable`, `iterable`
- **Special Types**: `resource`, `null`

```php
<?php
$price = 1500.50; // float
$isAvailable = true; // boolean
$tags = ["php", "backend", "web"]; // array
```

## ၃။ Control Structures

### If-Else Statements
```php
<?php
$score = 85;

if ($score >= 80) {
    echo "Grade: A";
} elseif ($score >= 60) {
    echo "Grade: B";
} else {
    echo "Grade: C";
}
```

### Match Expression (PHP 8.0+)
```php
<?php
$status = 200;

$message = match ($status) {
    200, 201 => 'Success',
    400 => 'Bad Request',
    404 => 'Not Found',
    500 => 'Server Error',
    default => 'Unknown Status',
};

echo $message;
```

## ၄။ Functions & Type Hinting

```php
<?php
declare(strict_types=1);

function calculateTotal(float $price, int $quantity, float $taxRate = 0.05): float {
    $subtotal = $price * $quantity;
    return $subtotal + ($subtotal * $taxRate);
}

echo calculateTotal(100.0, 2); // Output: 210.0
```
