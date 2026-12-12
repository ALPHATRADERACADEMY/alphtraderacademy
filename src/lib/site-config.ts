/*
 * Everything the academy may want to change later lives in this one file:
 * WhatsApp number and messages, course price and discount, instructor photo and text,
 * videos, student media, chapter titles and the info blocks of the Alpha VIP path.
 * A value of `null` means "not provided yet": the page shows a clear placeholder.
 */
import instructorPhoto from "@/assets/instructor.jpg.asset.json";
import studentFeedback1 from "@/assets/student-feedback-1.jpg.asset.json";
import studentFeedback2 from "@/assets/student-feedback-2.jpg.asset.json";
import studentVideo1Poster from "@/assets/student-video-1-poster.jpg";
import studentVideo1 from "@/assets/student-video-1.mp4.asset.json";
import studentVoice1 from "@/assets/student-voice-1.mp3.asset.json";

import { discountedPrice } from "./site-rules";

export type VideoItem = { src: string; poster: string | null; width: number; height: number };
export type ImageItem = { src: string; width: number; height: number; alt: string };
export type VoiceItem = { src: string };
export type InfoSlot = { title: string; body: string | null };

const CHAPTER_COUNT = 21;

/** Add a chapter title here by its number, e.g. `1: "عنوان فصل اول"`. */
const chapterTitles: Record<number, string> = {};

const course = {
  name: "دوره پولسازی با ترید VIP",
  currencyLabel: "دلار",
  originalPrice: 100,
  discountPercent: 30,
  chapterCount: CHAPTER_COUNT,
  certificate: "INPT",
};

/** Video shown on the welcome page. Replace `null` with a video item when it is ready. */
const welcomeVideo = null as VideoItem | null;

const studentVideos: VideoItem[] = [
  { src: studentVideo1.url, poster: studentVideo1Poster, width: 360, height: 640 },
];

const studentVoices: VoiceItem[] = [{ src: studentVoice1.url }];

const studentScreenshots: ImageItem[] = [
  {
    src: studentFeedback1.url,
    width: 576,
    height: 995,
    alt: "اسکرین‌شات پیام یکی از شاگردان درباره تجربه‌اش از دوره",
  },
  {
    src: studentFeedback2.url,
    width: 576,
    height: 847,
    alt: "اسکرین‌شات پیام یکی از شاگردان در گروه درسی آکادمی",
  },
];

/** Info blocks of the Alpha VIP path page. `body: null` shows a placeholder. */
const alphaVipSlots: InfoSlot[] = [
  {
    title: "معرفی دوره",
    body: "دوره پولسازی با ترید VIP بدون هیچ‌گونه پیش‌نیاز آغاز می‌شود و آموزش را گام‌به‌گام از صفر پیش می‌برد.",
  },
  { title: "ساختار آموزشی", body: null },
  {
    title: "فصل‌ها و سرفصل‌ها",
    body: "این دوره ۲۱ فصل دارد. عنوان و محتوای هر فصل به‌زودی در صفحه دستاوردهای دوره اضافه می‌شود.",
  },
  { title: "روش پشتیبانی", body: null },
  { title: "اطلاعات مربوط به به‌روزرسانی‌ها", body: null },
  { title: "اطلاعات مدرک", body: "در این دوره مدرک INPT اعطا می‌شود." },
  {
    title: "قیمت و شرایط ثبت‌نام",
    body: "قیمت اصلی دوره ۱۰۰ دلار است و با ۳۰ درصد تخفیف، ۷۰ دلار می‌شود. ثبت‌نام از طریق واتساپ انجام می‌گیرد.",
  },
];

export const siteConfig = {
  brand: { nameFa: "آلفا تریدر آکادمی", nameEn: "Alpha Trader Academy" },
  whatsapp: {
    /** Number exactly as the academy gave it; a leading 00 is handled automatically. */
    number: "0093778529102",
    messages: {
      contact: "سلام، از طریق وب‌سایت Alpha Trader Academy پیام می‌دهم و می‌خواهم معلومات بیشتری بگیرم.",
      signup: "سلام، می‌خواهم در «دوره پولسازی با ترید VIP» ثبت‌نام کنم. لطفاً مرا راهنمایی کنید.",
    },
  },
  course: {
    ...course,
    finalPrice: discountedPrice(course.originalPrice, course.discountPercent),
  },
  instructor: {
    photo: {
      src: instructorPhoto.url,
      width: 1280,
      height: 720,
      alt: "نعمت‌الله رضویزاده، مدرس ارزهای دیجیتال در Alpha Trader Academy",
    } satisfies ImageItem,
    intro:
      "من نعمت‌الله رضویزاده هستم؛ مدرس ارزهای دیجیتال در Alpha Trader Academy. با شش سال تجربه در بازارهای مالی، هدف من کمک به شما برای یادگیری اصولی ترید و حرکت به سمت استقلال در این بازار است.",
  },
  welcomeVideo,
  chapters: Array.from({ length: CHAPTER_COUNT }, (_, index) => ({
    number: index + 1,
    title: chapterTitles[index + 1] ?? null,
  })),
  students: { videos: studentVideos, voices: studentVoices, screenshots: studentScreenshots },
  alphaVipSlots,
};
