# رفع المشروع على GitHub

تم تنفيذ التالي:
- ✅ إضافة جميع الملفات (مع استثناء `.env` و `node_modules` عبر `.gitignore`)
- ✅ عمل commit: "Initial commit: ecommerce API + Mobile Store frontend"

---

## الخطوة الوحيدة المتبقية (أنت تسويها)

### 1. إنشاء ريبو جديد على GitHub

1. ادخل على: **https://github.com/new**
2. **Repository name:** اكتب مثلاً `ecommerce-api`
3. اختر **Public**
4. **لا تضف** README أو .gitignore (موجودة عندك)
5. اضغط **Create repository**

---

### 2. ربط المشروع ورفعه

افتح **Terminal** في مجلد المشروع ونسّخ الأوامر التالية (غيّر `YOUR_USERNAME` باسم حسابك في GitHub):

```bash
git branch -M main
git remote add origin https://github.com/YOUR_USERNAME/ecommerce-api.git
git push -u origin main
```

**مثال:** إذا اسم حسابك `ahmed-dev`:

```bash
git branch -M main
git remote add origin https://github.com/ahmed-dev/ecommerce-api.git
git push -u origin main
```

سيطلب منك GitHub اسم المستخدم وكلمة المرور (أو Personal Access Token). بعدها يتم الرفع.

---

انتهى. المشروع سيكون على GitHub.
