/* Hinweis „als App installieren“: Android mit Knopf, iPhone mit kurzer Anleitung. Erscheint nicht in der installierten App. */
(() => {
  const app = matchMedia('(display-mode: fullscreen), (display-mode: standalone)').matches || navigator.standalone, touch = matchMedia('(pointer:coarse)').matches, KEY = 'pokertisch.hinweis';
  if (app || !touch) return;
  let seen = 0; try { seen = +localStorage.getItem(KEY) || 0; } catch (e) {}
  if (Date.now() - seen < 2 * 864e5) return; // nach „Später“ zwei Tage Ruhe
  const ios = /iPhone|iPad|iPod/.test(navigator.userAgent) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);
  let ask = null, box = null;
  const share = '<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="#5fb3ff" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" style="display:inline-block;vertical-align:-5px"><path d="M12 15V3M8 6.500L12 3l4 3.500M7 10H5v11h14V10h-2"/></svg>', plus = '<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="#fff" stroke-width="2" stroke-linecap="round" style="display:inline-block;vertical-align:-5px"><rect x="3" y="3" width="18" height="18" rx="4"/><path d="M12 8v8M8 12h8"/></svg>';
  function show() {
    if (box) return; box = document.createElement('div'); box.id = 'install';
    box.style.cssText = 'position:fixed;inset:0;z-index:99;display:flex;align-items:center;justify-content:center;padding:16px;background:#000c;font:500 18px/1.45 "Barlow Condensed","Roboto Condensed",sans-serif;color:#f4f1ea';
    const text = ios ? `<p style="margin:8px 0">So spielst du ohne Browserleisten:</p><ol style="margin:0 0 4px;padding-left:22px"><li>Öffne diese Seite in <b>Safari</b></li><li>Tippe auf Teilen ${share}</li><li>Wähle <b>Zum Home-Bildschirm</b> ${plus}</li><li>Starte das Spiel über das neue Symbol</li></ol>`
      : `<p style="margin:8px 0">Installiere das Spiel, dann läuft es im Vollbild und ohne Browserleiste.</p>${ask ? '' : '<p style="margin:0 0 4px">Tippe im Browser-Menü ⋮ auf <b>Zum Startbildschirm hinzufügen</b>.</p>'}`;
    const btn = (id, t, gold) => `<button id="${id}" style="flex:1;min-height:48px;border-radius:12px;font-weight:700;font-size:19px;${gold ? 'background:linear-gradient(#ffd76a,#d9942a);color:#241603' : 'background:#ffffff1f'}">${t}</button>`;
    box.innerHTML = `<div style="max-width:420px;width:100%;background:#181c24;border:1px solid #f2c14e66;border-radius:18px;padding:18px 20px;max-height:100%;overflow:auto"><div style="display:flex;gap:12px;align-items:center"><img src="icon-192.png" width="52" height="52" alt="" style="border-radius:12px"><b style="font-size:24px">Als App spielen</b></div>${text}<div style="display:flex;gap:10px;margin-top:12px">${btn('later', ask ? 'Später' : 'Im Browser spielen')}${ask ? btn('now', 'Installieren', true) : ''}</div></div>`;
    document.body.append(box);
    const close = () => { try { localStorage.setItem(KEY, Date.now()); } catch (e) {} box.remove(); };
    box.querySelector('#later').onclick = close; const now = box.querySelector('#now'); if (now) now.onclick = async () => { ask.prompt(); await ask.userChoice; close(); };
  }
  addEventListener('beforeinstallprompt', e => { e.preventDefault(); ask = e; if (box && box.isConnected) { box.remove(); box = null; } show(); });
  setTimeout(show, ios ? 600 : 2500);
})();
