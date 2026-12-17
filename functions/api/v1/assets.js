// GET /api/v1/assets — 公開素材包 manifest（免 key）
// ?category=jumi|prop|enemy|background|ui|audio &license=jumi-limited|cc-by-4.0 &q=關鍵字
import {
  v1Json, v1Error, v1Options, rateLimit, rateHeaders, rateLimitedResponse, RATE_GET,
} from '../../_lib/public-v1.js';
import { ASSETS, ASSET_CATEGORIES, ASSET_LICENSES, assetPackManifest } from '../../_lib/asset-pack.js';

export async function onRequestGet({ request }) {
  const rl = await rateLimit(request, RATE_GET);
  if (!rl.ok) return rateLimitedResponse(rl);
  const url = new URL(request.url);
  const category = url.searchParams.get('category');
  const license = url.searchParams.get('license');
  const q = (url.searchParams.get('q') || '').slice(0, 40).toLowerCase();
  if (category !== null && !ASSET_CATEGORIES.includes(category)) {
    return v1Error(400, 'invalid_category', `category 只能是 ${ASSET_CATEGORIES.join('/')}，喵。`, rateHeaders(rl));
  }
  if (license !== null && !Object.hasOwn(ASSET_LICENSES, license)) {
    return v1Error(400, 'invalid_license', `license 只能是 ${Object.keys(ASSET_LICENSES).join('/')}，喵。`, rateHeaders(rl));
  }
  const manifest = assetPackManifest();
  manifest.assets = ASSETS.filter(a =>
    (!category || a.category === category) &&
    (!license || a.license === license) &&
    (!q || `${a.id} ${a.name} ${a.tags.join(' ')}`.toLowerCase().includes(q)));
  manifest.total = manifest.assets.length;
  manifest.filters = { category, license, q: q || null };
  return v1Json(manifest, { cache: 'public, max-age=300', extra: rateHeaders(rl) });
}

export function onRequestOptions() { return v1Options('GET, OPTIONS'); }
