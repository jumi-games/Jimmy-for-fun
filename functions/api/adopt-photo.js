// 舊路徑相容：實作搬到 /cdn/adopt-photo（避開 _headers 的 /api/* no-store，快取才生效）
export { onRequestGet } from '../cdn/adopt-photo.js';
