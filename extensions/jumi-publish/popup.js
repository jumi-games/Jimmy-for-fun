// 焗米一鍵上架 — popup 邏輯
// 權限最小化：activeTab（點圖示才讀當前頁）+ scripting（注入抓碼）
// + storage（記暱稱/作者鑰匙，只存本機）+ host 只連焗米站。
// 不常駐、不讀其他分頁、不追蹤。
const API = 'https://jumi-games.pages.dev';
const $ = (id) => document.getElementById(id);

// 注入當前頁執行：抓選取文字 + 所有程式碼區塊裡像 HTML 遊戲的
function extractGames() {
  const clean = (s) => s.replace(/^```(?:html)?\s*/i, '').replace(/```\s*$/, '').trim();
  const looksGame = (s) => s.length >= 200
    && /<!doctype\s+html|<html[\s>]|<canvas[\s>]/i.test(s)
    && /<script[\s>]/i.test(s);
  const found = [];
  const sel = String(window.getSelection() || '');
  if (looksGame(clean(sel))) found.push({ from: '選取文字', html: clean(sel) });
  const blocks = document.querySelectorAll('pre code, pre, code');
  const seen = new Set();
  for (const el of blocks) {
    const text = clean(el.innerText || el.textContent || '');
    if (!looksGame(text) || seen.has(text)) continue;
    seen.add(text);
    found.push({ from: '程式碼區塊', html: text });
  }
  // 最大的通常是完整遊戲；同大小取最後出現（最新一版）
  found.sort((a, b) => b.html.length - a.html.length);
  return found.slice(0, 8);
}

function titleFromHtml(html) {
  const m = html.match(/<title[^>]*>([^<]{1,80})<\/title>/i);
  return m ? m[1].trim() : '';
}

function setStatus(msg, isErr = false) {
  $('status').textContent = msg;
  $('status').className = isErr ? 'err' : '';
}

function refreshSize() {
  const bytes = new TextEncoder().encode($('html').value).length;
  $('size').textContent = bytes ? `${(bytes / 1024).toFixed(1)} KB / 200 KB` : '';
  $('size').style.color = bytes > 200000 ? '#c0392b' : '';
}

let lastSubmission = null;

async function init() {
  const saved = await chrome.storage.local.get(['author', 'authorKey']);
  if (saved.author) $('author').value = saved.author;
  if (saved.authorKey) $('author-key').value = saved.authorKey;

  try {
    const [tab] = await chrome.tabs.query({ active: true, currentWindow: true });
    const [{ result }] = await chrome.scripting.executeScript({
      target: { tabId: tab.id }, func: extractGames,
    });
    const games = result || [];
    if (games.length === 0) {
      setStatus('這頁沒抓到 HTML 遊戲。先讓 AI 生成完整 HTML，或把碼貼進下面。');
    } else {
      const sel = $('candidates');
      games.forEach((g, i) => {
        const opt = document.createElement('option');
        opt.value = String(i);
        opt.textContent = `${g.from} · ${(g.html.length / 1024).toFixed(1)} KB · ${titleFromHtml(g.html) || '無標題'}`;
        sel.appendChild(opt);
      });
      $('cand-wrap').hidden = games.length < 2;
      const apply = () => {
        const g = games[Number(sel.value || 0)];
        $('html').value = g.html;
        if (!$('title').value) $('title').value = titleFromHtml(g.html);
        refreshSize();
      };
      sel.addEventListener('change', apply);
      apply();
      setStatus(`抓到 ${games.length} 份遊戲碼，確認後勾版權就能上架。`);
    }
  } catch (e) {
    // chrome:// 等受保護頁面注入不了
    setStatus('這頁不能抓碼（瀏覽器內建頁）。去 AI 對話頁再點我，或手動貼 HTML。', true);
  }
  refreshSize();
}

$('html').addEventListener('input', () => {
  if (!$('title').value) $('title').value = titleFromHtml($('html').value);
  refreshSize();
});

$('preview-btn').addEventListener('click', () => {
  const frame = $('preview');
  frame.hidden = !frame.hidden;
  if (!frame.hidden) frame.srcdoc = $('html').value;
});

$('publish').addEventListener('click', async () => {
  const title = $('title').value.trim();
  const author = $('author').value.trim();
  const html = $('html').value.trim();
  if (!title || !author || !html) return setStatus('遊戲名、暱稱、HTML 都要填，喵。', true);
  if (!$('rights').checked) return setStatus('先勾版權聲明，喵。', true);
  if (new TextEncoder().encode(html).length > 200000) {
    return setStatus('遊戲超過 200KB 上限，瘦身一下，喵。', true);
  }
  const authorKey = $('author-key').value.trim();
  await chrome.storage.local.set({ author, authorKey });

  $('publish').disabled = true;
  setStatus('送出中…');
  try {
    const payload = { title, author, source: 'chrome-extension', html, rights_declared: true };
    if (authorKey) payload.author_key = authorKey;
    const resp = await fetch(`${API}/api/ugc/submit`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload),
    });
    const body = await resp.json();
    if (!body.ok) throw new Error(body.message || `HTTP ${resp.status}`);
    lastSubmission = body;
    $('res-id').textContent = body.id;
    $('res-claim').textContent = body.claim_token;
    if (body.author_code) {
      $('res-author').hidden = false;
      const link = $('res-author-link');
      link.href = `${API}/factory/author/${body.author_code}/`;
      link.textContent = link.href;
    }
    $('result').hidden = false;
    setStatus('上架成功，待焗米審核。過審就出現在玩家工廠，喵！');
  } catch (e) {
    setStatus(`上架失敗：${e.message}`, true);
  } finally {
    $('publish').disabled = false;
  }
});

$('copy-claim').addEventListener('click', async () => {
  if (lastSubmission) await navigator.clipboard.writeText(lastSubmission.claim_token);
  setStatus('認領碼複製好了，收好它。');
});

$('check-status').addEventListener('click', async () => {
  if (!lastSubmission) return;
  try {
    const payload = { id: lastSubmission.id, claim_token: lastSubmission.claim_token };
    const key = $('author-key').value.trim();
    if (key) payload.author_key = key;
    const resp = await fetch(`${API}/api/ugc/status`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload),
    });
    const body = await resp.json();
    if (!body.ok) throw new Error(body.message || `HTTP ${resp.status}`);
    const label = { pending: '待審核', approved: '已上架！', rejected: '被退回' }[body.status] || body.status;
    setStatus(`審核狀態：${label}`);
  } catch (e) {
    setStatus(`查不到狀態：${e.message}`, true);
  }
});

init();
