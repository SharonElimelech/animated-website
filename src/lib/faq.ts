/** FAQ content — shared by the FAQ section (UI) and the home page FAQPage JSON-LD. */
export type QA = { qHe: string; qEn: string; aHe: string; aEn: string };

export const FAQ: QA[] = [
  {
    qHe: "מה המשמעות של הליך חדלות פירעון הלכה למעשה?",
    qEn: "What does an insolvency proceeding actually mean?",
    aHe: "מדובר בהליך מסודר בליווי בית המשפט או הממונה על חדלות פירעון, שמטרתו לאזן בין החזר חלקי לנושים לבין מתן הזדמנות אמיתית לפתיחת דף חדש. בסיומו ניתן צו הפטר שמוחק את יתרת החובות, למעט חובות שהחוק מחריג, כמו תשלום עונשי או מזונות לפי פסק דין (סעיף 175).",
    aEn: "It is an orderly process supervised by the court or the Insolvency Commissioner, balancing partial repayment to creditors with a genuine chance for a fresh start. It ends with a discharge order that erases the remaining debts, except debts the law excludes, such as criminal payments or court-ordered alimony (section 175).",
  },
  {
    qHe: "האם הדירה שלי בסכנה במהלך התהליך?",
    qEn: "Is my home at risk during the process?",
    aHe: "לא בהכרח. לפי סעיף 229 לחוק, דירת מגורים נמכרת רק באישור בית המשפט, ורק אם מתקיימים תנאים מצטברים, ובהם מקום מגורים סביר או סידור חלופי. נבחן עבורכם את כל החלופות לפני כל מהלך.",
    aEn: "Not necessarily. Under section 229 of the law, a residence is sold only with court approval and only if cumulative conditions are met, including reasonable housing or an alternative arrangement. We examine every option before any step.",
  },
  {
    qHe: "כמה זמן באמת לוקח עד למחיקת החובות?",
    qEn: "How long does it really take until the debts are erased?",
    aHe: "לפי סעיף 163, תקופת התשלומים לפי הצו לשיקום כלכלי היא ככלל שלוש שנים, ולפניה יש תקופת ביניים שמשכה משתנה. כבר עם הצו לפתיחת הליכים ההליכים נגדכם מוקפאים (סעיף 121).",
    aEn: "Under section 163, the payment period under the economic rehabilitation order is generally three years, preceded by an interim period of varying length. Proceedings against you are frozen from the opening order (section 121).",
  },
  {
    qHe: "האם ייקחו לי את רישיון הנהיגה?",
    qEn: "Will my driver's license be taken away?",
    aHe: "רישיון נהיגה אינו בין ההגבלות שהחוק מטיל בתקופת הביניים (סעיף 142). עם הצו לפתיחת הליכים, ההגבלות שהוטלו בהליכי גבייה, כולל בהוצאה לפועל, בטלות (סעיף 121).",
    aEn: "A driver's license is not among the restrictions the law imposes during the interim period (section 142). With the opening order, restrictions imposed in collection proceedings, including at the Execution Office, are cancelled (section 121).",
  },
  {
    qHe: "האם חובות למס הכנסה וביטוח לאומי נכללים?",
    qEn: "Are debts to the Tax Authority and National Insurance included?",
    aHe: "ככלל, גם חובות לרשויות המדינה נכללים בהליך. נבחן את תיק החובות המלא שלכם ונסביר מה כלול ומה לא, כולל החובות שההפטר אינו חל עליהם (סעיף 175).",
    aEn: "As a rule, debts to state authorities are also included in the process. We review your full debt file and explain what is and isn't covered, including debts the discharge does not apply to (section 175).",
  },
  {
    qHe: "האם אפשר לצאת לחו״ל?",
    qEn: "Can I travel abroad?",
    aHe: "ניתן לבקש אישור יציאה מהארץ במהלך ההליך. בכפוף לעמידה בתנאים ולאישור הגורם המוסמך, יציאה לחו״ל אפשרית גם בתקופת ההליך.",
    aEn: "You can request approval to leave the country during the process. Subject to the conditions and approval of the authorized body, travel abroad is possible even during the proceeding.",
  },
  {
    qHe: "האם ההליך פוגע בבן/בת הזוג?",
    qEn: "Does the process affect my spouse?",
    aHe: "ההליך הוא אישי ומתנהל על שמכם בלבד. עם זאת, כאשר קיימים חובות או נכסים משותפים נבחן זאת בקפידה כדי להגן על האינטרסים של כל המשפחה.",
    aEn: "The process is personal and conducted in your name only. Where joint debts or assets exist, we examine this carefully to protect the whole family's interests.",
  },
  {
    qHe: "האם מותר לי לעבוד בזמן ההליך?",
    qEn: "Am I allowed to work during the process?",
    aHe: "בהחלט. אתם ממשיכים לעבוד ולהשתכר. צו התשלומים נקבע באופן המותאם ליכולת הכלכלית שלכם, כך שתוכלו לקיים את עצמכם בכבוד לאורך כל הדרך.",
    aEn: "Absolutely. You keep working and earning. The payment order is set to match your financial ability, so you can support yourself with dignity throughout.",
  },
];
