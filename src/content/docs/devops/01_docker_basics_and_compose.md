---
title: 01. Docker Basics & Compose
description: Containerization သဘောတရားများ၊ Dockerfile ရေးသားနည်းနှင့် Docker Compose ဖြင့် Multi-container Setup
---

# Docker Basics & Docker Compose

Docker သည် Application နှင့် ၎င်း၏ dependencies အားလုံးကို Container အဖြစ် ထုပ်ပိုးပေးပြီး environment အားလုံးတွင် တစ်သမတ်တည်း run နိုင်စေပါသည်။

## ၁။ Dockerfile for PHP / Laravel Application

Production-ready multi-stage Dockerfile ဥပမာ:

```dockerfile
FROM php:8.2-fpm-alpine as base

RUN apk add --no-cache \
    git \
    curl \
    libpng-dev \
    oniguruma-dev \
    libxml2-dev \
    zip \
    unzip

RUN docker-php-ext-install pdo pdo_mysql mbstring exif pcntl bcmath gd

COPY --from=composer:latest /usr/bin/composer /usr/bin/composer

WORKDIR /var/www

COPY . .

RUN composer install --no-dev --optimize-autoloader

EXPOSE 9000
CMD ["php-fpm"]
```

## ၂။ Docker Compose Setup (`docker-compose.yml`)

Nginx, PHP-FPM, MySQL နှင့် Redis multi-container stack:

```yaml
version: '3.8'

services:
  app:
    build:
      context: .
      dockerfile: Dockerfile
    volumes:
      - ./:/var/www
    networks:
      - app-network

  nginx:
    image: nginx:alpine
    ports:
      - "80:80"
    volumes:
      - ./:/var/www
      - ./nginx.conf:/etc/nginx/conf.d/default.conf
    depends_on:
      - app
    networks:
      - app-network

  db:
    image: mysql:8.0
    restart: always
    environment:
      MYSQL_DATABASE: learning_db
      MYSQL_ROOT_PASSWORD: secretpassword
    volumes:
      - dbdata:/var/lib/mysql
    networks:
      - app-network

volumes:
  dbdata:

networks:
  app-network:
    driver: bridge
```

## ၃။ အသုံးများသော Docker Commands

```bash
# Build and start all services in background
docker compose up -d --build

# View container logs
docker compose logs -f app

# Run artisan command inside container
docker compose exec app php artisan migrate

# Stop all services
docker compose down
```
