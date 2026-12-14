# امتحاناتي الخاصة — نشر امتحان من ملفات سيف

القسم جاهز وفاضي. لما سيف يبعت صور/أسئلة امتحانه، الطريقة اللي تعيش بعد أي redeploy:

1. حط صور الأسئلة (لو فيه) تحت `public/custom-exams/<exam-id>/q1.webp` وهكذا،
   أو حط الصورة كـ data URL جوه السؤال (حد 1.5MB للصورة و6MB للامتحان كله).
2. ضيف الامتحان في `data/custom-exams.json` وارفع `version` اللي فوق بواحد.
3. انشر الملفات دي بس: `data/custom-exams.json` + أي صور جديدة تحت `public/custom-exams/`.

## صيغة الامتحان

```json
{
  "version": 2,
  "exams": [
    {
      "id": "phys-ch1-2026-12-20",
      "title": "امتحان فيزياء — الباب الأول",
      "subject": "فيزياء",
      "track": "amma",
      "description": "امتحان من إعداد سيف على الباب الأول كله.",
      "status": "scheduled",
      "startsAt": 1766250000000,
      "endsAt": 1766336400000,
      "durationMinutes": 60,
      "attemptsAllowed": 1,
      "shuffleQuestions": true,
      "shuffleOptions": true,
      "answerTiming": "after-close",
      "notifyOnPublish": true,
      "notifyReminder": true,
      "notifyBot": true,
      "questions": [
        {
          "id": "q1",
          "type": "mcq",
          "passage": "قطعة أو مقدمة اختيارية قبل السؤال",
          "text": "نص السؤال",
          "image": "/custom-exams/phys-ch1-2026-12-20/q1.webp",
          "options": ["أ", "ب", "ج", "د"],
          "correct": 2,
          "explanation": "شرح الإجابة واستبعاد الباقي",
          "points": 1
        },
        {
          "id": "q2",
          "type": "essay",
          "text": "سؤال مقالي",
          "modelAnswer": "الإجابة النموذجية (تظهر حسب إعداد إظهار الإجابات)",
          "points": 2
        }
      ]
    }
  ]
}
```

- `track`: `amma` عام، `azhar` أزهر، `all` الكل.
- `status`: `draft` مسودة (مش باينة للطلاب)، `scheduled` مجدول، `published` منشور، `closed` مقفول.
- `startsAt` / `endsAt`: epoch milliseconds. احسبهم بتوقيت Africa/Cairo.
  مثال: `Date.parse('2026-12-20T20:00:00+02:00')`.
  لو `endsAt` مش موجود، نافذة الدخول بتقفل بعد `startsAt + durationMinutes`.
- `answerTiming`: `after-submit` بعد التسليم، `after-close` بعد قفل الامتحان، `never` أبداً.
- `correct`: رقم الاختيار الصحيح بادئ من صفر.

## قواعد الدمج (seed)

- كل امتحان بيتدمج بـ `id` + `version` الملف.
- لو سيف عدّل امتحان مزروع من لوحة المطور، تعديله المحلي **مش بيتمسح** لما تنزل نسخة seed أحدث؛
  النسخة الأحدث بتتسجل كتعارض محتاج مراجعة بدل ما تكتب فوق تعديله.
- لو حذف امتحان مزروع للسلة، مش بيرجع لوحده إلا لو `version` الملف زادت.
- محاولات الطلاب ونتائجهم في runtime ومش بتتأثر بتحديث seed.
