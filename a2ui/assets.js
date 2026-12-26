/* A2UI assetId -> real shared asset mapping (Phase 1).
   Single source for the renderer; catalog.json mirrors this table and
   tools/test-a2ui.mjs checks the two never drift and every image src
   exists on disk.
   Honest fallback: food/chili, vehicle/garbage-truck and ui/red-button
   have NO real sprite in assets/sprites/ yet (checked 2026-12-26), so
   they are drawn as labelled shapes. Do not claim they are finished
   art; when real sprites land, change kind to "image" here + catalog. */
(function (root) {
'use strict';
var ASSETS = {
  'jumi/catch':  { kind: 'image', src: '../assets/sprites/jumi3-catch.webp', name: '焗米接東西' },
  'jumi/run':    { kind: 'image', src: '../assets/sprites/jumi3-run.webp', name: '焗米跑' },
  'jumi/stare':  { kind: 'image', src: '../assets/sprites/jumi-motion-stare.webp', name: '焗米盯著看' },
  'jumi/flat':   { kind: 'image', src: '../assets/sprites/jumi4-flat.webp', name: '焗米餅' },
  'jumi/beg':    { kind: 'image', src: '../assets/sprites/jumi2-beg.webp', name: '焗米討飯' },
  'jumi/cheer':  { kind: 'image', src: '../assets/sprites/jumi2-cheer.webp', name: '焗米歡呼' },
  'jumi/dizzy':  { kind: 'image', src: '../assets/sprites/jumi2-dizzy.webp', name: '焗米暈' },
  'food/can':       { kind: 'image', src: '../assets/sprites/can.webp', name: '罐頭' },
  'food/can-gold':  { kind: 'image', src: '../assets/sprites/can-gold.webp', name: '金罐頭' },
  'food/fish-dried':{ kind: 'image', src: '../assets/sprites/fish-dried.webp', name: '魚乾' },
  'food/chili':  { kind: 'shape', shape: 'chili', name: '辣椒（形狀暫代，尚無真素材）', fallback: true },
  'vehicle/garbage-truck': { kind: 'shape', shape: 'garbage-truck', name: '垃圾車（形狀暫代，尚無真素材）', fallback: true },
  'ui/red-button': { kind: 'shape', shape: 'red-button', name: '紅按鈕（形狀）', fallback: true },
  'ui/heart': { kind: 'image', src: '../assets/sprites/ui2-heart.png', name: '愛心' },
  'ui/star':  { kind: 'image', src: '../assets/sprites/ui2-star.png', name: '星星' },
  'bg/night-market': { kind: 'image', src: '../assets/sprites/bg2-nightmarket.webp', name: '夜市背景' },
  'bg/alley':        { kind: 'image', src: '../assets/sprites/bg2-alley.webp', name: '巷子背景' },
  'bg/living-room':  { kind: 'image', src: '../assets/sprites/bg4-livingroom.webp', name: '客廳背景' },
};
if (typeof module !== 'undefined' && module.exports) module.exports = ASSETS;
root.JUMI_A2UI_ASSETS = ASSETS;
})(typeof window !== 'undefined' ? window : globalThis);
