import type { Locale, LocalizedValue } from "@/types";

export const getLocalizedValue = (
  value: LocalizedValue | string | undefined,
  locale: Locale,
): string => {
  if (!value) return "";
  return typeof value === "string"
    ? value
    : (value[locale] ?? value.ar ?? value.en);
};

export const ui = {
  ar: {
    offers: "إجابات مؤثرة", search: "بحث عن مؤثر ...", support: "ادعم الإجابة", supported: "تم دعم الإجابة",
    similar: "إعلانات مشابهة", retry: "إعادة المحاولة", error: "تعذر تحميل هذا القسم", empty: "لا توجد نتائج حالياً", loading: "جارِ التحميل...",
    views: "مشاهدة", likes: "إعجاب", published: "تاريخ النشر", budget: "الميزانية", share: "شارك الإعلان", shared: "تم نسخ رابط الإعلان",
    favorite: "حفظ", favoriteAdded: "تم حفظ الإعلان", favoriteRemoved: "تمت إزالة الإعلان من المحفوظات", liked: "تم تسجيل الإعجاب", unliked: "تم إلغاء الإعجاب",
    advertiser: "المعلن", visit: "اختر معلوماتك عن الإعلان", followers: "متابع", days: "أيام", price: "قيمة العرض", menu: "فتح القائمة", close: "إغلاق القائمة",
    previous: "السابق", next: "التالي", theme: "تغيير المظهر", language: "تغيير اللغة", sponsored: "إعلان ممول", noAuth: "سجّل الدخول لتنفيذ هذا الإجراء",
    actionFailed: "تعذر تنفيذ الإجراء. حاول مرة أخرى.", categories: "التصنيفات", login: "دخول", help: "المساعدة", start: "ابدأ الآن",
    advertiserHint: "يفضل مشاهدة الإعلان أولاً لتتمكن من اختيار معلوماتك", playVideo: "تشغيل الفيديو", pauseVideo: "إيقاف الفيديو مؤقتاً", fullscreen: "ملء الشاشة", mute: "كتم الصوت", unmute: "تشغيل الصوت", rewind: "الرجوع ١٠ ثوانٍ", forward: "التقدم ١٠ ثوانٍ",
    videoUnavailable: "الفيديو غير متاح حالياً. يمكنك مشاهدة صورة الإعلان والمحاولة لاحقاً.", retryVideo: "إعادة المحاولة",
  },
  en: {
    offers: "Influencer answers", search: "Search for a creator...", support: "Support answer", supported: "Answer supported",
    similar: "Similar ads", retry: "Retry", error: "This section could not be loaded", empty: "No results yet", loading: "Loading...",
    views: "views", likes: "likes", published: "Published", budget: "Budget", share: "Share ad", shared: "Ad link copied",
    favorite: "Save", favoriteAdded: "Ad saved", favoriteRemoved: "Ad removed from saved items", liked: "Like added", unliked: "Like removed",
    advertiser: "Advertiser", visit: "Choose your ad details", followers: "followers", days: "days", price: "Offer value", menu: "Open menu", close: "Close menu",
    previous: "Previous", next: "Next", theme: "Change theme", language: "Change language", sponsored: "Sponsored", noAuth: "Sign in to perform this action",
    actionFailed: "The action failed. Please try again.", categories: "Categories", login: "Login", help: "Help", start: "Start now",
    advertiserHint: "Watch the ad first so you can choose the right information", playVideo: "Play video", pauseVideo: "Pause video", fullscreen: "Enter fullscreen", mute: "Mute", unmute: "Unmute", rewind: "Rewind 10 seconds", forward: "Forward 10 seconds",
    videoUnavailable: "This video is currently unavailable. You can still view the ad poster and try again later.", retryVideo: "Retry video",
  },
} as const;
