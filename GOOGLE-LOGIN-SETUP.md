# تفعيل الدخول بجوجل في QBank (اختياري)

الدخول بجوجل اختياري جنب كود البوت. الكود جاهز، وبيشتغل أول ما يتحط
`GOOGLE_CLIENT_ID` في متغيرات بيئة Altare. من غيره زر جوجل مش بيظهر
وكود البوت شغال زي ما هو. مفيش Client Secret مطلوب في الطريقة دي.

## 1) اعمل مشروع وOAuth Client في Google Cloud

1. افتح https://console.cloud.google.com/ وسجل بحساب جوجل بتاعك.
2. اعمل مشروع جديد اسمه `QBank`.
3. من القائمة: **APIs & Services ← OAuth consent screen**.
   - User Type: **External** ثم Create.
   - App name: `QBank`
   - User support email: إيميلك.
   - Developer contact information: إيميلك.
   - Save and Continue، والـScopes سيبها الافتراضية
     (`openid`, `email`, `profile`)، وبعدين Save.
   - لو الحالة **Testing**، ضيف إيميلك في Test users للتجربة،
     وبعد ما تتأكد دوس **Publish app** عشان أي طالب يقدر يدخل.
4. من القائمة: **APIs & Services ← Credentials ← Create Credentials
   ← OAuth client ID**.
   - Application type: **Web application**
   - Name: `QBank Web`
   - **Authorized JavaScript origins** ضيف بالظبط:
     - `https://al-amaliqa-platform.go.altare.global`
     - للتجربة المحلية بس (اختياري): `http://localhost:3000`
   - **Authorized redirect URIs**: سيبها فاضية، مش مطلوبة هنا.
   - Create، وانسخ **Client ID** اللي شكله
     `xxxx.apps.googleusercontent.com`.
   - الـClient Secret مش هنستخدمه، ومتبعتهوش لأي حد.

## 2) حط الـClient ID في Altare

1. افتح https://console.altare.gg/ وادخل تطبيق المنصة.
2. **Deployments ← Settings ← Environment variables**.
3. ضيف متغير جديد:
   - الاسم: `GOOGLE_CLIENT_ID`
   - القيمة: الـClient ID اللي نسخته.
4. احفظ، وبعدين **Deploy latest** (أو Redeploy) عشان السيرفر يقرأه.

## 3) اتأكد إنه اشتغل

1. افتح المنصة برا تيليجرام:
   https://al-amaliqa-platform.go.altare.global/
2. في شاشة الدخول هيظهر قسم «أو اختياريًا» وزر الدخول بجوجل،
   وكود البوت موجود تحته زي ما هو.
3. أول مرة بحساب جوجل مش مربوط: المنصة هتسأل الطالب يربطه بحسابه
   اللي في البوت (يوزر + كود من البوت) عشان نقاطه وتقدمه ما يضيعوش،
   أو يعمل حساب QBank جديد بجوجل باختياره. مفيش حساب مكرر بيتنشأ
   لوحده.
4. بعد الربط، الدخول بجوجل بيفتح نفس الحساب على طول. والطالب يقدر
   يربط أو يفصل جوجل من حسابه في المنصة في أي وقت.

## ملحوظات مهمة

- لو ظهر خطأ `origin_mismatch` أو الزر ما اشتغلش: راجع إن الـOrigin
  مكتوب بالظبط زي فوق، من غير `/` في الآخر ومن غير أي مسار بعده.
- جوجل ممكن يمنع تسجيل الدخول جوه WebView التطبيق (APK) برسالة
  `disallowed_useragent`. في الحالة دي الطالب يدخل بكود البوت عادي،
  أو يفتح المنصة في المتصفح ويدخل بجوجل. كود البوت هو الطريق الأساسي
  في التطبيق.
- لو جبت دومين خاص للمنصة بعدين، ضيف الـOrigin بتاعه في نفس
  الـOAuth Client قبل ما تستخدمه.
- السيرفر بيتحقق من كل دخول جوجل عند جوجل نفسه (الجمهور والمصدر
  والانتهاء والإيميل المتأكد)، ومبيخزنش أي باسورد.
