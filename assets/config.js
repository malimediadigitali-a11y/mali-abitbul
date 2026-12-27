/* קובץ ההגדרות היחיד של האתר: ממלאים כאן פעם אחת, וזה חל על כל הדפים. */
window.MALI = {
  tracking: {
    metaPixel: "266880391916578", // מזהה פיקסל של מטא, ספרות בלבד
    ga4: "",              // Google Analytics 4, מתחיל ב-G-
    googleAds: "",        // Google Ads, מתחיל ב-AW-
    googleAdsLead: "",    // תווית ההמרה של ליד: AW-XXXX/YYYY
    gtm: "",              // Google Tag Manager, מתחיל ב-GTM-
    askConsent: true      // true: הפיקסלים נטענים רק אחרי אישור הגולש
  },
  leads: {
    endpoint: "",         // כתובת ה-Web App של Apps Script. ריק: הליד נשלח לוואטסאפ
    whatsapp: "972532320777"
  },
  contactEmail: "",       // כתובת המייל שתוצג באתר. ממלאים בין הגרשיים
  links: {
    course: "https://pay.grow.link/NTkyNDE~4e0f7e413c96c212998a628110dbd6bb-MzkzMzE3OQ",   // סליקה לקורס הדיגיטלי
    training: "https://lp.vp4.me/x6fc",   // קבלת ההדרכה בחינם. כשמחברים לידים: מרוקנים, והטופס בדף יעבוד
    trainingVideo: "",                    // קישור להקלטה, יופיע בדף התודה של ההדרכה
    courseGroup: "https://chat.whatsapp.com/F2fxdgieADlJTqWUpt3Pzo?s=cl&p=i&iam=2"                       // קבוצת הוואטסאפ של בוגרי הקורס, יופיע בדף התודה של הקורס
  },
  next: {                                 // המועד הבא. מועד שעבר נעלם לבד. ריק: הדף מזמין להשאיר פרטים. לדוגמה: "15.2.27, 10:00 עד 14:00"
    reels: "4.2.27",
    instagram: "21.1.27",
    event: ""
  }
};
