---
title: 01. EC-CUBE 4 Architecture
description: EC-CUBE 4 အခြေခံ ဖွဲ့စည်းပုံ၊ Symfony Framework Integration၊ Twig Template Engine နှင့် Doctrine ORM
---

# EC-CUBE 4 Architecture Overview

EC-CUBE သည် ဂျပန်နိုင်ငံတွင် အသုံးအများဆုံး No.1 Open Source E-Commerce CMS ဖြစ်ပါသည်။ EC-CUBE 4 သည် **Symfony Framework** နှင့် **Doctrine ORM** အပေါ်တွင် အပြည့်အဝ အခြေခံ တည်ဆောက်ထားပါသည်။

## ၁။ System Architecture & Tech Stack

- **Core Framework**: Symfony 4/5 (PHP 7.4 ~ 8.2)
- **Database ORM**: Doctrine 2 ORM
- **Template Engine**: Twig Template Engine
- **Asset Management**: Webpack Encore
- **Container / DI**: Symfony Dependency Injection Component

```text
eccube/
├── app/
│   ├── Plugin/            <-- Third-party & Custom Plugins
│   └── template/          <-- Custom Twig Templates & Themes
├── bin/console            <-- CLI Console Commands
├── src/Eccube/
│   ├── Controller/        <-- Web & Admin Controllers
│   ├── Entity/            <-- Doctrine Database Entities
│   ├── Repository/        <-- Database Query Repositories
│   ├── Service/           <-- Core Business Logic & Cart Services
│   └── Form/Type/         <-- Symfony Form Types
└── var/cache/             <-- Symfony Runtime Cache
```

## ၂။ Event-Driven Architecture (Hook System)

EC-CUBE သည် Core code ကို မထိခိုက်စေဘဲ Event Listener / Subscriber များမှတစ်ဆင့် Custom logic များ ချိတ်ဆက်နိုင်စေပါသည်။

- **Lifecycle Events**: `eccube.event.controller.front.*`
- **Twig Template Events**: Template hook points (`eccube.event.render.*`)
- **Doctrine Entity Events**: PrePersist, PostPersist, PreUpdate
