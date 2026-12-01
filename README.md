# الموقع التذكاري لتطبيق «نور القرآن» (Noor Al-Quran)

موقع تعريفي وتحميل مباشر خالٍ تماماً من الإعلانات والتتبّع، أُنشئ كصدقة جارية على روح **الأستاذ محمد عبد اللطيف حسونة** و**الأستاذة مرفت عبد الفتاح** رحمهما الله.

## تحديث رابط ملف الـ APK أو رقم الإصدار
افتح ملف `config.js` وعدّل القيم التالية فقط:
- `apkDownloadUrl`: رابط التحميل المباشر لملف `.apk` من **GitHub Releases**.
- `version` و`versionCode` و`apkSizeLabel` و`sha256Fingerprint`: بيانات الإصدار وبصمة الشهادة.
- `siteUrl` (اختياري): رابط الموقع المنشور لاستخدامه في رسائل المشاركة.

## النشر المباشر على Cloudflare Pages
1. ادفع مجلد `noor-alquran-web` إلى مستودع GitHub (أو ارفعه مباشرة عبر Cloudflare Pages Direct Upload).
2. في إعدادات مشروع **Cloudflare Pages**:
   - **Framework preset:** `None`
   - **Build command:** اتركه فارغاً
   - **Build output directory:** `/`
3. سيتم تفعيل رؤوس الأمان والكاش تلقائياً عبر ملف `_headers`.

## المعاينة المحلية السريعة
```bash
cd /root/Quran/noor-alquran-web
python3 -m http.server 8080
```
ثم افتح `http://localhost:8080` في المتصفح.
