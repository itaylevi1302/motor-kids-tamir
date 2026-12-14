/*
 * ============================================================
 *  CARD CONFIGURATION - the only file you need to edit
 * ============================================================
 *  - Empty string ""  = field not set. Any button that depends on
 *    an empty field is hidden automatically.
 *  - Phone numbers: international format without "+" or dashes,
 *    e.g. "9725XXXXXXXX".
 *  - Images: either a full URL or a local path such as
 *    "assets/img/hero.jpg" (recommended after you get approval
 *    to use the company's images - local files load faster).
 *  - NOTE: Open Graph tags (the WhatsApp link preview) live in
 *    index.html <head>, because WhatsApp does not run JavaScript.
 *    Update them there as well when you change the name/image.
 * ============================================================
 */
window.CARD_CONFIG = {
  person: {
    nameHe: "תמיר נעים",
    nameEn: "TAMIR NAIM",
    // Official title was not provided - fill in to show it under the name.
    title: "",
    // Professional description shown in the hero.
    tagline: "רכבים חשמליים וכלי שטח",
    // Tamir's direct numbers - NOT provided yet. Fill in.
    phone: "",
    whatsapp: "",
    email: "",
    // Profile photo (optional). Leave "" to hide.
    photo: ""
  },

  company: {
    name: "Motor Kids",
    nameHe: "מוטור קידס",
    subline: "MOTOR KIDS | ELECTRIC MOBILITY",
    website: "https://motor-kids.co.il/",
    catalog: "https://motor-kids.co.il/products/",
    logo: "https://motor-kids.co.il/logo.png",
    // Public store line from motor-kids.co.il. Used for Call/WhatsApp
    // ONLY while person.phone / person.whatsapp are empty.
    // Set useAsFallback to false to hide those buttons instead.
    phone: "972533007881",
    phoneDisplay: "053-300-7881",
    useAsFallback: true,
    // Pre-filled WhatsApp message. Leave "" for an empty chat.
    whatsappMessage: "היי, דיברתי עם תמיר ואשמח לקבל פרטים נוספים",
    address: "קהילת ציון 36, עפולה",
    hours: "א'-ה' 9:00-21:00 · ו' 9:00-15:00"
  },

  slogan: "POWER. PERFORMANCE. ELECTRIC.",

  about: {
    title: "תמיר נעים | Motor Kids",
    text: "מגוון פתרונות בתחום הרכבים החשמליים וכלי השטח, עם דגש על התאמת הכלי לצורכי הלקוח, איכות ושירות אישי."
  },

  // Cinematic hero background (electric off-road vehicle).
  heroImage: "https://motor-kids.co.il/api/media/file/WhatsApp-Image-2026-01-01-at-14.04.18-768x576.jpg",

  // Brand colors (taken from motor-kids.co.il).
  colors: {
    accent: "#F5C200",      // Motor Kids yellow
    accentDeep: "#C99A00",
    base: "#0B0B0C"
  },

  // Fields of activity. Image paths are from the company site.
  categories: [
    {
      title: "טרקטורונים חשמליים",
      code: "ATV",
      image: "https://motor-kids.co.il/api/media/file/product-2-768x576.jpg",
      url: "https://motor-kids.co.il/product-category/atv/"
    },
    {
      title: "רכבי שטח חשמליים",
      code: "UTV / RZR",
      image: "https://motor-kids.co.il/api/media/file/WhatsApp-Image-2026-01-01-at-14.04.18-768x576.jpg",
      url: "https://motor-kids.co.il/product-category/rzr/"
    },
    {
      title: "רכבים תפעוליים",
      code: "UTILITY",
      image: "https://motor-kids.co.il/api/media/file/01-48.jpg",
      url: "https://motor-kids.co.il/product-category/%D7%9E%D7%99%D7%95%D7%97%D7%93%D7%99%D7%9D/"
    },
    {
      title: "קלאב קאר",
      code: "CLUB CAR",
      image: "https://motor-kids.co.il/api/media/file/limo-01-768x576.jpg",
      url: "https://motor-kids.co.il/product-category/%D7%A7%D7%9C%D7%90%D7%91%D7%A7%D7%90%D7%A8/"
    },
    {
      title: "אופנועים חשמליים",
      code: "MOTO",
      image: "https://motor-kids.co.il/api/media/file/product-9-768x576.jpg",
      url: "https://motor-kids.co.il/product-category/%D7%90%D7%95%D7%A4%D7%A0%D7%95%D7%A2%D7%99%D7%9D/"
    },
    {
      title: "כלים חשמליים נוספים",
      code: "MORE",
      image: "https://motor-kids.co.il/api/media/file/01-768x576.jpg",
      url: "https://motor-kids.co.il/products/"
    }
  ],

  // Leave "" to use the current page address (recommended).
  shareUrl: "",
  shareText: "כרטיס הביקור הדיגיטלי של תמיר נעים | Motor Kids"
};
