---
title: 03. Authentication and REST API
description: Laravel Sanctum Authentication၊ API Resource Transformers နှင့် RESTful API Development
---

# Laravel Authentication & REST APIs

ခေတ်မီ Web & Mobile App များအတွက် Secure ဖြစ်သော RESTful API များနှင့် Authentication စနစ်များ တည်ဆောက်ခြင်း။

## ၁။ Laravel Sanctum ဖြင့် Token Authentication

Laravel Sanctum သည် Single Page Applications (SPA) နှင့် Mobile/Third-party Token-based Authentication အတွက် အသင့်တော်ဆုံး ပေါ့ပါးသော Package ဖြစ်သည်။

```bash
composer require laravel/sanctum
php artisan vendor:publish --provider="Laravel\Sanctum\SanctumServiceProvider"
php artisan migrate
```

User Model တွင် `HasApiTokens` trait ထည့်သွင်းခြင်း:

```php
use Laravel\Sanctum\HasApiTokens;

class User extends Authenticatable
{
    use HasApiTokens, HasFactory, Notifiable;
}
```

## ၂။ Login Controller & Token ထုတ်ပေးခြင်း

```php
public function login(Request $request)
{
    $request->validate([
        'email' => 'required|email',
        'password' => 'required',
    ]);

    if (!Auth::attempt($request->only('email', 'password'))) {
        return response()->json(['message' => 'Invalid credentials'], 401);
    }

    $user = Auth::user();
    $token = $user->createToken('auth-token')->plainTextToken;

    return response()->json([
        'user' => $user,
        'access_token' => $token,
        'token_type' => 'Bearer'
    ]);
}
```

## ၃။ API Resources (Response Formatting)

```bash
php artisan make:resource CourseResource
```

```php
public function toArray(Request $request): array
{
    return [
        'id' => $this->id,
        'title' => $this->title,
        'price' => (float) $this->price,
        'instructor' => new UserResource($this->whenLoaded('instructor')),
        'created_at' => $this->created_at->toISOString(),
    ];
}
```
