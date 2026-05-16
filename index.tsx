export type Category =
  | "babysitter"
  | "recommendations"
  | "secondhand"
  | "events"
  | "help"
  | "services"
  | "lostfound"
  | "general";

export const CATEGORIES: { id: Category; label: string; emoji: string; color: string }[] = [
  { id: "general", label: "כללי", emoji: "💬", color: "bg-secondary text-secondary-foreground" },
  { id: "babysitter", label: "בייביסיטר", emoji: "👶", color: "bg-pink-100 text-pink-800" },
  { id: "recommendations", label: "המלצות", emoji: "⭐", color: "bg-amber-100 text-amber-800" },
  { id: "secondhand", label: "יד שניה", emoji: "🛍️", color: "bg-blue-100 text-blue-800" },
  { id: "events", label: "אירועים", emoji: "🎉", color: "bg-purple-100 text-purple-800" },
  { id: "help", label: "בקשות עזרה", emoji: "🤝", color: "bg-emerald-100 text-emerald-800" },
  { id: "services", label: "שירותים", emoji: "🛠️", color: "bg-orange-100 text-orange-800" },
  { id: "lostfound", label: "אבידות ומציאות", emoji: "🔍", color: "bg-yellow-100 text-yellow-800" },
];

export type User = {
  id: string;
  name: string;
  street?: string;
  bio?: string;
  avatar: string;
  trusted: number;
  verified: boolean;
};

export const USERS: User[] = [
  { id: "u1", name: "נועה לוי", street: "רחוב הרצל", bio: "אמא לשניים, אוהבת קהילה", avatar: "👩🏻", trusted: 42, verified: true },
  { id: "u2", name: "יואב כהן", street: "רחוב הזית", bio: "מתנדב בוועד השכונה", avatar: "👨🏽", trusted: 28, verified: true },
  { id: "u3", name: "מיכל ברק", street: "רחוב התמר", avatar: "👩🏼‍🦰", trusted: 15, verified: true },
  { id: "u4", name: "דני אברהמי", street: "שדרות בן גוריון", avatar: "🧔🏻", trusted: 67, verified: true },
  { id: "u5", name: "שרה מזרחי", street: "רחוב הדקל", avatar: "👵🏻", trusted: 89, verified: true },
  { id: "u6", name: "רון פרץ", avatar: "👨🏻‍🦱", trusted: 8, verified: false },
  { id: "u7", name: "טליה שמש", street: "רחוב האלון", avatar: "👩🏽‍🦱", trusted: 23, verified: true },
];

export type Post = {
  id: string;
  userId: string;
  category: Category;
  text: string;
  image?: string;
  likes: number;
  comments: number;
  timeAgo: string;
  pinned?: boolean;
};

export const POSTS: Post[] = [
  {
    id: "p1",
    userId: "u1",
    category: "babysitter",
    text: "מישהי מכירה בייביסיטר אחראית לערב שבת? ילד בן 4, רגוע 🙏",
    likes: 12,
    comments: 8,
    timeAgo: "לפני 12 דקות",
  },
  {
    id: "p2",
    userId: "u4",
    category: "recommendations",
    text: "ממליץ בחום על המוסכניק החדש ברחוב הזית — מקצועי, הוגן במחיר ועם חיוך. שווה לדעת!",
    likes: 47,
    comments: 14,
    timeAgo: "לפני שעה",
    pinned: true,
  },
  {
    id: "p3",
    userId: "u3",
    category: "secondhand",
    text: "ספה תלת מושבית במצב מצוין למסירה — צבע אפור בהיר. צריך לפנות עד יום ה'.",
    image: "🛋️",
    likes: 23,
    comments: 19,
    timeAgo: "לפני 3 שעות",
  },
  {
    id: "p4",
    userId: "u2",
    category: "events",
    text: "מחר ב-17:00 — פיקניק קהילתי בפארק! מביאים כל אחד משהו קטן 🍉🥗 כולם מוזמנים!",
    image: "🌳",
    likes: 89,
    comments: 32,
    timeAgo: "לפני 5 שעות",
  },
  {
    id: "p5",
    userId: "u5",
    category: "help",
    text: "מישהו יכול לעזור לי להוריד מזגן ישן מהמרפסת? אשמח גם לשלם.",
    likes: 6,
    comments: 11,
    timeAgo: "לפני 6 שעות",
  },
  {
    id: "p6",
    userId: "u7",
    category: "lostfound",
    text: "נמצא צרור מפתחות עם מחזיק כחול ליד בית הספר. נמצא אצלי — שלחו הודעה 🔑",
    likes: 18,
    comments: 4,
    timeAgo: "אתמול",
  },
  {
    id: "p7",
    userId: "u6",
    category: "general",
    text: "מי שם לב שפותחים מאפייה חדשה ברחוב הראשי? נראה ממש מבטיח 🥐",
    likes: 34,
    comments: 22,
    timeAgo: "אתמול",
  },
  {
    id: "p8",
    userId: "u1",
    category: "services",
    text: "מחפשת מורה פרטית למתמטיקה לכיתה ז׳, פעמיים בשבוע. המלצות?",
    likes: 9,
    comments: 7,
    timeAgo: "לפני יומיים",
  },
];

export type MarketItem = {
  id: string;
  userId: string;
  title: string;
  price: number;
  condition: "חדש" | "כמו חדש" | "טוב" | "סביר";
  emoji: string;
  description: string;
};

export const MARKET: MarketItem[] = [
  { id: "m1", userId: "u3", title: "ספה תלת מושבית", price: 0, condition: "טוב", emoji: "🛋️", description: "למסירה, אפור בהיר" },
  { id: "m2", userId: "u4", title: "אופני הרים מידה L", price: 850, condition: "כמו חדש", emoji: "🚲", description: "כמעט לא בשימוש" },
  { id: "m3", userId: "u1", title: "עגלת תינוק", price: 400, condition: "טוב", emoji: "👶", description: "כיוונית עם רשת" },
  { id: "m4", userId: "u7", title: "מיקרוגל", price: 120, condition: "סביר", emoji: "📺", description: "עובד מצוין" },
  { id: "m5", userId: "u2", title: "כסא משרדי ארגונומי", price: 250, condition: "כמו חדש", emoji: "🪑", description: "שחור, גובה מתכוונן" },
  { id: "m6", userId: "u5", title: "סט סירים נירוסטה", price: 180, condition: "טוב", emoji: "🍳", description: "5 חלקים" },
];

export type ServiceProvider = {
  id: string;
  userId: string;
  type: string;
  emoji: string;
  rating: number;
  reviews: number;
  description: string;
  phone: string;
};

export const PROVIDERS: ServiceProvider[] = [
  { id: "s1", userId: "u3", type: "בייביסיטר", emoji: "👶", rating: 4.9, reviews: 23, description: "סטודנטית לחינוך, אחראית ומנוסה", phone: "050-1234567" },
  { id: "s2", userId: "u7", type: "מורה פרטית", emoji: "📚", rating: 5.0, reviews: 17, description: "מתמטיקה ופיזיקה, חט״ב ותיכון", phone: "052-7654321" },
  { id: "s3", userId: "u4", type: "הנדימן", emoji: "🔧", rating: 4.8, reviews: 41, description: "חשמל, אינסטלציה, תליות", phone: "054-9988776" },
  { id: "s4", userId: "u6", type: "מטיילן כלבים", emoji: "🐕", rating: 4.7, reviews: 12, description: "טיולים יומיים, אוהב חיות", phone: "053-1112233" },
  { id: "s5", userId: "u1", type: "ניקיון בית", emoji: "🧹", rating: 4.9, reviews: 35, description: "ניקיון יסודי, גמיש בשעות", phone: "058-4445566" },
  { id: "s6", userId: "u2", type: "מורה פרטי", emoji: "📖", rating: 4.8, reviews: 19, description: "אנגלית, כל הגילאים", phone: "050-7778899" },
];

export type EventItem = {
  id: string;
  title: string;
  date: string;
  time: string;
  location: string;
  emoji: string;
  going: number;
};

export const EVENTS: EventItem[] = [
  { id: "e1", title: "פיקניק קהילתי בפארק", date: "מחר", time: "17:00", location: "פארק השכונה", emoji: "🌳", going: 47 },
  { id: "e2", title: "שוק קח-תן", date: "יום שישי", time: "10:00", location: "כיכר המרכז", emoji: "♻️", going: 28 },
  { id: "e3", title: "ערב הרצאה — קיימות בבית", date: "יום ראשון", time: "20:00", location: "מתנ״ס השכונה", emoji: "🌱", going: 15 },
  { id: "e4", title: "ריצה קהילתית", date: "שבת", time: "07:30", location: "מפגש בכיכר", emoji: "🏃", going: 22 },
];

export type Notification = {
  id: string;
  type: "like" | "comment" | "post" | "digest";
  text: string;
  timeAgo: string;
  read: boolean;
};

export const NOTIFICATIONS: Notification[] = [
  { id: "n1", type: "comment", text: "מיכל ברק הגיבה לפוסט שלך", timeAgo: "לפני 5 דק׳", read: false },
  { id: "n2", type: "like", text: "12 שכנים אהבו את הפוסט שלך", timeAgo: "לפני שעה", read: false },
  { id: "n3", type: "post", text: "פוסט חדש בקטגוריית בייביסיטר", timeAgo: "לפני 3 שעות", read: false },
  { id: "n4", type: "digest", text: "סיכום שבועי: 47 פוסטים חדשים השבוע ✨", timeAgo: "אתמול", read: true },
  { id: "n5", type: "comment", text: "יואב כהן הגיב על פוסט שעקבת אחריו", timeAgo: "לפני יומיים", read: true },
];

export const userById = (id: string) => USERS.find((u) => u.id === id)!;
export const categoryInfo = (id: Category) => CATEGORIES.find((c) => c.id === id)!;
