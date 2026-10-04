---
title: 03. Docker Deploy to AWS
description: Dockerized Application များကို AWS EC2 သို့ Deploy ပြုလုပ်ခြင်း၊ Nginx Reverse Proxy နှင့် Let's Encrypt SSL
---

# Deploying Docker Applications to AWS EC2

Dockerized Web Application တစ်ခုကို Production AWS EC2 Server ပေါ်သို့ Deploy ပြုလုပ်ပြီး HTTPS / SSL Certificate တပ်ဆင်ပုံ အဆင့်ဆင့်။

## ၁။ EC2 Server တွင် Docker & Docker Compose တပ်ဆင်ခြင်း

```bash
# Docker official repository setup
sudo apt install -y ca-certificates curl gnupg lsb-release
sudo mkdir -p /etc/apt/keyrings
curl -fsSL https://download.docker.com/linux/ubuntu/gpg | sudo gpg --dearmor -o /etc/apt/keyrings/docker.gpg

echo \
  "deb [arch=$(dpkg --print-architecture) signed-by=/etc/apt/keyrings/docker.gpg] https://download.docker.com/linux/ubuntu \
  $(lsb_release -cs) stable" | sudo tee /etc/apt/sources.list.d/docker.list > /dev/null

sudo apt update
sudo apt install -y docker-ce docker-ce-cli containerd.io docker-compose-plugin

# Allow non-root docker execution
sudo usermod -aG docker $USER
newgrp docker
```

## ၂။ Git Clone & Environment Variables Configuration

```bash
git clone https://github.com/your-username/your-app.git /var/www/app
cd /var/www/app
cp .env.example .env
nano .env # Production variables (DB credentials, APP_KEY, etc.)
```

## ၃။ Deploying Containers

```bash
docker compose -f docker-compose.prod.yml up -d --build
```

## ၄။ Let's Encrypt Free SSL (Certbot) တပ်ဆင်ခြင်း

```bash
sudo apt install -y certbot python3-certbot-nginx
sudo certbot --nginx -d yourdomain.com -d www.yourdomain.com
```

Certbot သည် Nginx configuration ကို အလိုအလျောက် update ပြုလုပ်ပေးပြီး 90-day renewal crontab ကိုလည်း auto-setup ပြုလုပ်ပေးပါသည်။
