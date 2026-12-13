// ===============================
// تنظیمات آدرس API و لایه‌های پایه
// ===============================
// اولویت: فایل public/config.js (قابل تغییر روی سرور بدون بیلد مجدد)
//        → متغیرهای VITE_* هنگام بیلد
//        → مسیر نسبی /api (پروکسی توسعه)

export const API_BASE = (
  window.APP_CONFIG?.API_BASE ||
  import.meta.env.VITE_API_BASE ||
  '/api'
).replace(/\/$/, '')

// شناسه و کلید نقشه پایه داخلی — در صورت نیاز از config.js قابل بازنویسی است
const BASEMAP_ID = '73561acd-f50c-4bf5-bf59-fc2d0d14f5a7'
const BASEMAP_KEY = '2h1yA6noJOgFkQzy3PVKFb8QZMBt9sUNzHdYEhtqAnw'

function tileUrl(id, key) {
  return `${API_BASE}/maps/${id}/tiles/{z}/{x}/{y}.png?apikey=${key}`
}

const DEFAULT_TILES = tileUrl(BASEMAP_ID, BASEMAP_KEY)
const configTiles = window.APP_CONFIG?.BASEMAP_TILES

// تم تاریک فعلاً همان نقشه روشن است تا در صورت نبود نقشه تیره، پس‌زمینه خالی نماند
export const BASEMAP_TILES = {
  light: configTiles?.light || configTiles || DEFAULT_TILES,
  dark: configTiles?.dark || configTiles?.light || configTiles || DEFAULT_TILES,
}
