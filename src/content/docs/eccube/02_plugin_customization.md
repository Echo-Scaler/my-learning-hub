---
title: 02. EC-CUBE Plugin Customization
description: Custom EC-CUBE 4 Plugin ရေးသားနည်း၊ Event Subscriber နှင့် Entity Extension ပြုလုပ်ခြင်း
---

# EC-CUBE 4 Plugin Development & Customization

EC-CUBE တွင် Features အသစ်ထည့်သွင်းခြင်းနှင့် E-commerce workflow များကို ပြင်ဆင်ရန် Plugin စနစ်ကို အသုံးပြုရပါသည်။

## ၁။ Plugin Configuration (`composer.json`)

Plugin အသစ်တစ်ခုအတွက် `app/Plugin/<PluginCode>/composer.json` တည်ဆောက်ရပါသည်:

```json
{
  "name": "ec-cube/custom-discount-plugin",
  "type": "eccube-plugin",
  "version": "1.0.0",
  "description": "Custom Discount Rule for EC-CUBE 4",
  "extra": {
    "code": "CustomDiscount"
  },
  "autoload": {
    "psr-4": {
      "Plugin\\CustomDiscount\\": ""
    }
  }
}
```

## ၂။ Event Subscriber ဖြင့် Functionality ချိတ်ဆက်ခြင်း

Checkout process သို့မဟုတ် Product Detail page များတွင် Custom logic များကို Event Subscriber ဖြင့် ထည့်သွင်းနိုင်သည်:

```php
<?php

namespace Plugin\CustomDiscount\EventSubscriber;

use Eccube\Event\TemplateEvent;
use Symfony\Component\EventDispatcher\EventSubscriberInterface;

class ProductDetailSubscriber implements EventSubscriberInterface
{
    public static function getSubscribedEvents(): array
    {
        return [
            'Product/detail.twig' => 'onProductDetailRender',
        ];
    }

    public function onProductDetailRender(TemplateEvent $event): void
    {
        // Custom banner သို့မဟုတ် data ထည့်သွင်းခြင်း
        $event->addSnippet('@CustomDiscount/default/discount_banner.twig');
    }
}
```

## ၃။ Plugin CLI Commands

Plugin ကို install, enable, disable ပြုလုပ်ရန် `bin/console` commands များကို အသုံးပြုနိုင်သည်:

```bash
# Plugin Install & Enable
php bin/console eccube:plugin:install --code=CustomDiscount
php bin/console eccube:plugin:enable --code=CustomDiscount

# Cache clear
php bin/console cache:clear --no-warmup
```
