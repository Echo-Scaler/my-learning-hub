---
title: 02. AWS EC2 & S3 Setup
description: Amazon EC2 Linux Server Configuration၊ Security Groups၊ SSH Access နှင့် S3 Bucket Integration
---

# AWS EC2 & S3 Setup Guide

Amazon Web Services (AWS) တွင် Web Application Hosting အတွက် မရှိမဖြစ်လိုအပ်သော Virtual Server (EC2) နှင့် Object Storage (S3) ပြင်ဆင်ပုံ လမ်းညွှန်။

## ၁။ Amazon EC2 Instance Launch ပြုလုပ်ခြင်း

1. **AMI ရွေးချယ်ခြင်း**: Ubuntu Server 22.04 LTS (HVM) သို့မဟုတ် Amazon Linux 2023
2. **Instance Type**: General Purpose `t3.small` သို့မဟုတ် `t4g.small`
3. **Key Pair**: `.pem` format ဖြင့် Download ပြုလုပ်ထားပါ
4. **Security Group Rules**:
   - Inbound Rule 1: SSH (Port 22) - Source: My IP (Security အတွက် မိမိ IP သာ ဖွင့်ပါ)
   - Inbound Rule 2: HTTP (Port 80) - Source: 0.0.0.0/0
   - Inbound Rule 3: HTTPS (Port 443) - Source: 0.0.0.0/0

## ၂။ SSH Connection & Initial Server Setup

```bash
# Set key permission
chmod 400 your-key.pem

# SSH Login
ssh -i your-key.pem ubuntu@<EC2-PUBLIC-IP>

# System Update & Essential Packages
sudo apt update && sudo apt upgrade -y
sudo apt install -y curl git ufw fail2ban
```

## ၃။ AWS S3 Bucket Setup for Media & File Uploads

File uploads, assets နှင့် backups များကို Local Disk ပေါ်တွင် မသိမ်းဆည်းဘဲ Scalable ဖြစ်သော AWS S3 တွင် သိမ်းဆည်းသင့်သည်။

1. S3 Bucket အသစ်တစ်ခု ပြုလုပ်ပါ (ဥပမာ `learning-hub-assets-prod`).
2. IAM User ပြုလုပ်ပြီး S3 Policy (`AmazonS3FullAccess` သို့မဟုတ် Specific Bucket Policy) ပေးပါ။
3. Access Key ID နှင့် Secret Access Key ကို `.env` တွင် ထည့်သွင်းပါ:

```ini
AWS_ACCESS_KEY_ID=AKIAIOSFODNN7EXAMPLE
AWS_SECRET_ACCESS_KEY=wJalrXUtnFEMI/K7MDENG/bPxRfiCYEXAMPLEKEY
AWS_DEFAULT_REGION=ap-northeast-1
AWS_BUCKET=learning-hub-assets-prod
AWS_USE_PATH_STYLE_ENDPOINT=false
```
