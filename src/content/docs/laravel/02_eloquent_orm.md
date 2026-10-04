---
title: 02. Eloquent ORM & Relationships
description: Laravel Eloquent ORM၊ Database Migrations၊ One-to-Many၊ Many-to-Many Relationships
---

# Laravel Eloquent ORM & Relationships

Eloquent ORM သည် Database Tables များကို PHP Model Object များအဖြစ် အလွယ်တကူ ဆက်သွယ်အလုပ်လုပ်နိုင်စေပါသည်။

## ၁။ Model & Database Migration ဖန်တီးခြင်း

```bash
php artisan make:model Course -m
```

Migration File ဥပမာ:
```php
public function up(): void
{
    Schema::create('courses', function (Blueprint $table) {
        $table->id();
        $table->foreignId('user_id')->constrained()->cascadeOnDelete();
        $table->string('title');
        $table->text('description');
        $table->decimal('price', 10, 2);
        $table->timestamps();
    });
}
```

## ၂။ Relationships သတ်မှတ်ခြင်း

### One-to-Many Relationship
User တစ်ယောက်တွင် Courses များစွာ ပိုင်ဆိုင်နိုင်သည် (`hasMany` / `belongsTo`):

```php
// app/Models/User.php
public function courses(): HasMany
{
    return $this->hasMany(Course::class);
}

// app/Models/Course.php
public function instructor(): BelongsTo
{
    return $this->belongsTo(User::class, 'user_id');
}
```

### Many-to-Many Relationship
Course နှင့် Category ဆက်သွယ်ချက်:

```php
// app/Models/Course.php
public function categories(): BelongsToMany
{
    return $this->belongsToMany(Category::class, 'course_categories');
}
```

## ၃။ Eloquent Queries & Eager Loading (N+1 Problem ရှောင်ရှားနည်း)

```php
// Bad: N+1 queries ဖြစ်စေနိုင်သည်
$courses = Course::all();
foreach ($courses as $course) {
    echo $course->instructor->name;
}

// Good: Eager loading ဖြင့် query (၂) ခုတည်းဖြင့် ဆွဲထုတ်ယူနိုင်သည်
$courses = Course::with('instructor', 'categories')->get();
```
