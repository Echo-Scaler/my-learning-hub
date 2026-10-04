---
title: 01. Routing and Controllers
description: Laravel Routing စနစ်၊ Middleware၊ Controller အမျိုးအစားများနှင့် Request Validation
---

# Laravel Routing & Controllers

Laravel သည် PHP ၏ အထင်ရှားဆုံး Framework တစ်ခုဖြစ်ပြီး သပ်ရပ်သော Architecture နှင့် သန့်ရှင်းသော Code syntax ကို ပေးစွမ်းပါသည်။

## ၁။ Routes Definition (`routes/web.php` & `routes/api.php`)

```php
use App\Http\Controllers\CourseController;
use Illuminate\Support\Facades\Route;

// Basic GET route
Route::get('/', function () {
    return view('welcome');
});

// Route with Parameter & Controller Method
Route::get('/courses/{id}', [CourseController::class, 'show'])->whereNumber('id');

// Resource Route (CRUD operations)
Route::resource('courses', CourseController::class);
```

## ၂။ Controllers & Dependency Injection

Controller များကို Artisan command ဖြင့် အလွယ်တကူ တည်ဆောက်နိုင်ပါသည်:

```bash
php artisan make:controller CourseController --resource
```

Controller implementation ဥပမာ:

```php
<?php

namespace App\Http\Controllers;

use App\Models\Course;
use Illuminate\Http\Request;

class CourseController extends Controller
{
    public function index()
    {
        $courses = Course::latest()->paginate(10);
        return view('courses.index', compact('courses'));
    }

    public function show(Course $course) // Route Model Binding
    {
        return view('courses.show', compact('course'));
    }
}
```

## ၃။ Form Request Validation

Business logic နှင့် validation ကို ခွဲထုတ်ရန် Form Request ကို အသုံးပြုသည်။

```bash
php artisan make:request StoreCourseRequest
```

```php
<?php

namespace App\Http\Requests;

use Illuminate\Foundation\Http\FormRequest;

class StoreCourseRequest extends FormRequest
{
    public function authorize(): bool
    {
        return true;
    }

    public function rules(): array
    {
        return [
            'title' => ['required', 'string', 'max:255'],
            'price' => ['required', 'numeric', 'min:0'],
            'category_id' => ['required', 'exists:categories,id'],
        ];
    }
}
```
