# Tamir Naim | Motor Kids - Digital Business Card

כרטיס ביקור דיגיטלי סטטי (HTML/CSS/JS בלבד, ללא Build וללא שרת). מוכן להעלאה ל-GitHub Pages.

## מבנה

```
index.html            מבנה העמוד + תגיות Open Graph
assets/css/style.css  עיצוב ואנימציות
assets/js/config.js   <- הקובץ היחיד שצריך לערוך
assets/js/app.js      לוגיקה (vCard, שיתוף, QR, אנימציות)
assets/js/icons.js    אייקוני Lucide (רק אלה שבשימוש)
assets/js/qrcode.js   ספריית QR (MIT, ללא חיבור לרשת)
assets/img/           מקום לתמונות מקומיות
.nojekyll
```

## מה להשלים לפני פרסום

1. `assets/js/config.js`:
   - `person.phone`, `person.whatsapp`, `person.email` - פורמט `9725XXXXXXXX`.
     כל עוד הם ריקים, כפתורי החיוג וה-WhatsApp משתמשים במספר החנות מהאתר (053-300-7881).
     כדי להסתיר אותם במקום זאת: `company.useAsFallback: false`.
   - `person.title` - תפקיד רשמי (לא סופק, ולכן לא מוצג).
   - `person.photo` - תמונת פרופיל (לא חובה; בלעדיה מוצגים ראשי התיבות TN).
2. `index.html`: להחליף את `https://YOUR-SITE-URL/` בכתובת הסופית ב-`og:url`.

כל כפתור שהשדה שלו ריק מוסתר אוטומטית.

## תמונות

התמונות והלוגו נטענים כרגע ישירות מ-motor-kids.co.il. אחרי קבלת אישור שימוש מומלץ לשמור אותן מקומית
(טעינה מהירה יותר ואין תלות באתר החברה):
1. לשמור את התמונות בתיקייה `assets/img/`.
2. לעדכן את הנתיבים ב-`config.js`, למשל `"assets/img/atv.jpg"`.
3. לעדכן גם את `og:image` ב-`index.html` (חייב להיות כתובת מלאה, למשל `https://YOUR-SITE-URL/assets/img/og.jpg`, רצוי 1200x630).

אם תמונה לא נטענת, מוצג רקע גרפיט מעוצב במקומה, והעמוד לא נשבר.

## פריסה ל-GitHub Pages

1. ליצור Repository חדש ולהעלות את כל תוכן התיקייה (כולל `.nojekyll`).
2. Settings > Pages > Source: `Deploy from a branch`, Branch: `main`, Folder: `/ (root)`.
3. אחרי דקה-שתיים האתר זמין ב-`https://USERNAME.github.io/REPO/`.
4. לעדכן את `og:url` בכתובת הזו.

## הערות

- WhatsApp שומר את התצוגה המקדימה בזיכרון. אם שינית תמונת OG, שתף פעם אחת קישור עם `?v=2` בסוף.
- אנימציית הפתיחה מוצגת פעם אחת בכל ביקור (sessionStorage), ונכבית לגמרי כש-prefers-reduced-motion פעיל.
- שיתוף: Web Share API בנייד; במחשב או בדפדפן שלא תומך - העתקת הקישור.
