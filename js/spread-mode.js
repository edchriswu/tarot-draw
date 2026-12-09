// 用自訂牌陣抽牌：網址帶 ?spread=分享碼 或 ?spread=std:celtic（常用牌陣）
// 牌陣模組放在 spread.jbtarot.com（repo edchriswu/tarot-spread），這裡用 <script> 載入。
(function () {
    'use strict';
    const SPREAD_HOME = 'https://spread.jbtarot.com/';
    const param = new URLSearchParams(location.search).get('spread');

    window.currentSpread = null;

    function load(src, css) {
        return new Promise((ok, bad) => {
            if (css) { const l = document.createElement('link'); l.rel = 'stylesheet'; l.href = src; l.onload = ok; l.onerror = bad; document.head.appendChild(l); return; }
            const s = document.createElement('script'); s.src = src; s.onload = ok; s.onerror = bad; document.head.appendChild(s);
        });
    }

    function banner(html) {
        let b = document.getElementById('spreadBanner');
        if (!b) {
            b = document.createElement('div');
            b.id = 'spreadBanner';
            b.className = 'spread-banner';
            const anchor = document.getElementById('drawBtn');
            anchor.parentNode.insertBefore(b, anchor);
        }
        b.innerHTML = html;
        return b;
    }

    window.renderSpreadLayout = function (cards) {
        if (!window.currentSpread || !window.TarotSpread) return;
        let box = document.getElementById('spreadLayout');
        if (!box) {
            box = document.createElement('div');
            box.id = 'spreadLayout';
            box.className = 'spread-layout';
            const display = document.getElementById('cardsDisplay');
            display.parentNode.insertBefore(box, display);
        }
        TarotSpread.renderLayout(box, window.currentSpread, cards, { showMeaning: false, cardImage: (c) => './78張牌圖檔/' + c.file + '.jpg' });
    };
    window.clearSpreadLayout = function () {
        const box = document.getElementById('spreadLayout');
        if (box) box.remove();
    };

    function escapeText(t) { const d = document.createElement('div'); d.textContent = t; return d.innerHTML; }

    async function init() {
        if (!param) return;
        banner('<span>載入牌陣中…</span>');
        try {
            await Promise.all([load(SPREAD_HOME + 'tarot-spread.js'), load(SPREAD_HOME + 'tarot-spread.css', true)])
                .catch(() => { throw new Error('牌陣模組暫時連不上，請稍後再試'); });
            let spread = null;
            if (param.startsWith('std:')) spread = TarotSpread.STANDARD.find((s) => s.key === param.slice(4)) || null;
            else if (typeof sb !== 'undefined') {
                const { data, error } = await sb.rpc('get_spread_by_code', { p_code: param });
                if (error) throw error;
                spread = data && data[0] ? data[0] : null;
            }
            if (!spread) throw new Error('找不到這個牌陣');
            spread = Object.assign(TarotSpread.normalize(spread), { id: spread.id || null });
            if (spread.card_count > 78) throw new Error('牌陣張數太多');
            window.currentSpread = spread;
            selectedCount = spread.card_count; // app.js 的全域變數
            const countSel = document.getElementById('countSelector');
            if (countSel) countSel.hidden = true;
            const entry = document.getElementById('spreadEntry');
            if (entry) entry.hidden = true;
            banner(`<span>使用牌陣：<b>${escapeText(spread.name)}</b>（${spread.card_count} 張）</span>
                <a href="${SPREAD_HOME}">換牌陣</a><a href="${location.pathname}">改回自由抽牌</a>`);
        } catch (e) {
            window.currentSpread = null;
            banner(`<span>牌陣載入失敗：${escapeText(e.message || String(e))}</span><a href="${location.pathname}">改回自由抽牌</a>`);
        }
    }

    document.addEventListener('DOMContentLoaded', init);
})();
