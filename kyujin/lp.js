/* HR Compass 採用ページ（LP）の見本を、入力の内容だけから組み立てる。
   HRLP.render(data, el)  data = {company,title,trade,employment,pref,city,unit,min,max,hours,holidays,desc,flags[],quals,apply}
   入力にないことは書かない（数字・待遇・社員の声を作らない）。 */
(function () {
  const THEME = {
    '建設・土木・設備': ['#E8731A', '#7A3604', '#FFF3E8', 'helmet'], '介護・福祉': ['#22A06B', '#0D5C3D', '#E9F7F0', 'heart'],
    '医療・看護': ['#2C7BD6', '#0F4687', '#EAF2FC', 'cross'], '保育・教育': ['#E8577F', '#8E2246', '#FDEDF2', 'star'],
    '運送・ドライバー': ['#1E6FB8', '#0B3A66', '#E8F1FA', 'truck'], '倉庫・軽作業': ['#3F7FAE', '#1D4664', '#EAF2F8', 'box'],
    '製造・工場': ['#52677A', '#1F2D3A', '#EEF2F5', 'gear'], '飲食': ['#DD5A1F', '#842D08', '#FDEEE6', 'cup'],
    '販売・接客': ['#C4427E', '#6F1A45', '#FAEAF2', 'bag'], 'IT・エンジニア': ['#4F5FD6', '#222C82', '#EEF0FC', 'code'],
    '営業': ['#1559C7', '#0B3275', '#E8F0FC', 'chart'], '事務': ['#2F8C9F', '#134F5B', '#E6F3F5', 'doc'],
    '清掃・警備': ['#3B7D52', '#183F27', '#E8F3EC', 'shield'], '美容・理容': ['#B24F9B', '#61204F', '#F8EBF5', 'spark'], 'その他': ['#1559C7', '#0B3275', '#E8F0FC', 'star']
  };
  const ICON = {
    helmet: '<path d="M10 38h44v6H10z"/><path d="M14 38c0-11 8-19 18-19s18 8 18 19z"/><path d="M29 15h6v8h-6z"/>',
    heart: '<path d="M32 52S10 39 10 24c0-7 5-12 11-12 5 0 9 3 11 7 2-4 6-7 11-7 6 0 11 5 11 12 0 15-22 28-22 28z"/>',
    cross: '<path d="M25 10h14v15h15v14H39v15H25V39H10V25h15z"/>',
    star: '<path d="M32 8l7 15 16 2-12 11 3 16-14-8-14 8 3-16L9 25l16-2z"/>',
    truck: '<path d="M6 18h32v24H6z"/><path d="M38 26h11l9 9v7H38z"/><circle cx="17" cy="46" r="6"/><circle cx="47" cy="46" r="6"/>',
    box: '<path d="M32 8l22 10v28L32 56 10 46V18z" opacity=".9"/><path d="M10 18l22 10 22-10" fill="none" stroke="#fff" stroke-width="3"/><path d="M32 28v28" stroke="#fff" stroke-width="3"/>',
    gear: '<path d="M28 6h8l2 7 6 3 7-3 5 6-4 6 2 6 7 2v8l-7 2-2 6 4 6-5 6-7-3-6 3-2 7h-8l-2-7-6-3-7 3-5-6 4-6-2-6-7-2v-8l7-2 2-6-4-6 5-6 7 3 6-3z"/><circle cx="32" cy="32" r="9" fill="#fff"/>',
    cup: '<path d="M12 20h34v14c0 10-7 18-17 18S12 44 12 34z"/><path d="M46 24h4a7 7 0 010 14h-5" fill="none" stroke="currentColor" stroke-width="5"/><path d="M18 8c0 4 4 4 4 8M28 8c0 4 4 4 4 8" fill="none" stroke="currentColor" stroke-width="3"/>',
    bag: '<path d="M12 22h40l-4 32H16z"/><path d="M23 24v-6a9 9 0 0118 0v6" fill="none" stroke="currentColor" stroke-width="4"/>',
    code: '<path d="M8 12h48v34H8z"/><path d="M24 22l-7 7 7 7M40 22l7 7-7 7" fill="none" stroke="#fff" stroke-width="4"/><path d="M22 52h20" stroke="currentColor" stroke-width="5"/>',
    chart: '<path d="M10 50h44v4H10z"/><path d="M14 36h8v14h-8zM28 26h8v24h-8zM42 14h8v36h-8z"/>',
    doc: '<path d="M16 6h24l12 12v40H16z"/><path d="M22 28h22M22 36h22M22 44h14" stroke="#fff" stroke-width="3"/>',
    shield: '<path d="M32 6l22 8v16c0 14-10 23-22 28C20 53 10 44 10 30V14z"/><path d="M22 31l7 7 13-14" fill="none" stroke="#fff" stroke-width="4"/>',
    spark: '<path d="M32 6l5 21 21 5-21 5-5 21-5-21-21-5 21-5z"/>'
  };
  // 特長ごとの短い説明（その特長があるという事実だけを言い換える）
  const POINT = {
    '未経験OK': ['未経験から始められる', 'この仕事の経験がなくても応募できます。'],
    '寮・社宅': ['寮・社宅あり', '住まいの心配を減らして働き始められます。'],
    '日払い・週払い': ['日払い・週払い', '働いた分を早めに受け取れる仕組みがあります。'],
    '土日休み': ['土日はお休み', '週末の予定を立てやすい働き方です。'],
    '在宅・リモート': ['在宅・リモート', '自宅などで働ける日があります。'],
    '週1日から': ['週1日からOK', '少ない日数から始められます。'],
    '交通費支給': ['交通費の支給', '通勤にかかる費用が支給されます。'],
    '社会保険': ['社会保険あり', '社会保険に加入できます。'],
    '資格取得の支援': ['資格の取得を支援', '働きながら資格を目指せます。'],
    '直行直帰': ['直行直帰OK', '現場や訪問先へ、家から直接向かえます。'],
    '道具の支給・貸与': ['道具は会社が用意', '仕事の道具を支給・貸与します。']
  };
  // 職種ごとのバナー写真（Canva で作ったイメージ。ある職種だけ）
  const SLUG = { '建設・土木・設備': 'kensetsu', '介護・福祉': 'kaigo', '医療・看護': 'iryo', '保育・教育': 'kyoiku', '運送・ドライバー': 'driver', '倉庫・軽作業': 'butsuryu', '製造・工場': 'seizo', '飲食': 'inshoku', '販売・接客': 'hanbai', 'IT・エンジニア': 'it', '営業': 'eigyo', '事務': 'jimu', '清掃・警備': 'seiso', '美容・理容': 'biyo', 'その他': 'other' };
  const PHOTO = Object.fromEntries(Object.entries(SLUG).map(([k, v]) => [k, 'img/lp/' + v + '.webp']));
  const yen = n => Number(n).toLocaleString('ja-JP');
  const esc = s => String(s == null ? '' : s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const svg = (k, cls) => '<svg class="' + (cls || '') + '" viewBox="0 0 64 64" aria-hidden="true" fill="currentColor">' + (ICON[k] || ICON.star) + '</svg>';
  const short = t => (t || '').split('・')[0];

  function catchCopy(d) {
    const f = d.flags || [], area = d.city || d.pref, job = short(d.trade);
    if (f.includes('未経験OK')) return ['はじめての' + job + 'を、', 'ここから。'];
    if (f.includes('土日休み')) return ['土日は休んで、', area + 'で' + job + 'の仕事。'];
    if (f.includes('寮・社宅')) return ['住まいも一緒に、', '新しい仕事をはじめる。'];
    if (f.includes('週1日から')) return ['自分のペースで、', '週1日から働ける。'];
    if (f.includes('在宅・リモート')) return ['働く場所を、', 'えらべる仕事。'];
    return [area + 'で、', d.title + 'として働く。'];
  }

  // 今ある入力だけから、魅力を言い換える（計算は入力の数字だけ。足りない情報は足さない）
  // 返す形：[枠の見出し, 枠の中身, 写真の札]
  function appeal(d, man) {
    const out = [], h = d.holidays || '', hrs = d.hours || '', txt = (d.desc || '') + ' ' + (d.title || '');
    const min = +d.min || 0, max = +d.max || 0;
    if (d.unit === '月給' && min) out.push(['月給×12か月', '約' + man(min * 12) + '円〜', '月給×12で約' + man(min * 12) + '円〜']);
    if (max > min && min) out.push(['給与の幅', '最大 ' + (d.unit || '') + man(max) + '円', '最大' + man(max) + '円']);
    if (/土日祝/.test(h)) out.push(['休日', '土日祝はお休み', '土日祝休み']);
    else if (/土日/.test(h)) out.push(['休日', '土日はお休み', '土日休み']);
    else if (/日曜/.test(h) && /祝/.test(h)) out.push(['休日', '日曜・祝日はお休み', '日祝休み']);
    else if (/日曜/.test(h)) out.push(['休日', '日曜はお休み', '日曜休み']);
    if (/年末年始|夏季|GW|ゴールデン/.test(h)) out.push(['長いお休み', h.match(/年末年始|夏季|GW|ゴールデンウィーク/g).join('・'), '長期休みあり']);
    const end = hrs.match(/[〜~\-]\s*(\d{1,2})[:：](\d{2})/);
    if (end && +end[1] <= 18 && +end[1] >= 12) out.push(['終わる時間', end[1] + '時' + (end[2] !== '00' ? end[2] + '分' : '') + 'に終わる', end[1] + '時' + (end[2] !== '00' ? end[2] + '分' : '') + 'あがり']);
    if (/先輩|教え|研修|同行/.test(txt)) out.push(['はじめての人へ', '先輩について覚えられる', '先輩が教えます']);
    if (d.unit === '時給' && min) out.push(['1日4時間なら', yen(min * 4) + '円', '']);
    if (!out.length && hrs) out.push(['勤務時間', hrs, '']);
    return out;
  }

  function render(d, el) {
    const [c1, c2, soft, icon] = THEME[d.trade] || THEME['その他'];
    const pay = d.min ? (d.unit || '') + ' <b>' + yen(d.min) + '</b>' + (d.max && +d.max !== +d.min ? '〜<b>' + yen(d.max) + '</b>' : '') + '円' : '';
    const place = (d.pref || '') + (d.city ? ' ' + d.city : '');
    const [l1, l2] = catchCopy(d);
    const flags = (d.flags || []).filter(x => POINT[x]);
    const lines = (d.desc || '').split(/\n+/).map(s => s.trim()).filter(Boolean);
    const flow = lines.filter(s => /^\d{1,2}[:：]\d{2}/.test(s));
    const text = lines.filter(s => !/^\d{1,2}[:：]\d{2}/.test(s));
    const man = n => (n >= 10000 && n % 1000 === 0) ? (n / 10000).toLocaleString('ja-JP') + '万' : yen(n);
    const payShort = d.min ? (d.unit || '') + man(+d.min) + '円〜' : '';
    const ap = appeal(d, man);
    const isPay = a => /月給×|給与の幅|1日4時間/.test(a[0]);
    const life = ap.filter(a => !isPay(a)), money = ap.filter(isPay);
    const pick = life.slice(0, 2).concat(money).slice(0, 2);
    const stats = [['給与', payShort]].concat(pick.map(a => [a[0], a[1]])).filter(s => s[1]);
    const badges = [payShort].concat((life[0] || money[0] || [])[2] || []).filter(Boolean);
    const rows = [['職種', d.title + (d.trade ? '（' + d.trade + '）' : '')], ['雇用形態', d.employment], ['給与', d.min ? (d.unit || '') + ' ' + yen(d.min) + (d.max && +d.max !== +d.min ? '〜' + yen(d.max) : '') + '円' : ''], ['勤務地', place], ['勤務時間', d.hours], ['休日', d.holidays], ['資格', d.quals], ['待遇・特長', (d.flags || []).join('、')]].filter(r => r[1]);
    const apply = d.apply ? (/^https?:/.test(d.apply) ? '採用ページから応募' : '電話で応募 ' + esc(d.apply)) : 'この求人に応募する';
    el.className = 'hlp';
    el.style.cssText = '--c1:' + c1 + ';--c2:' + c2 + ';--soft:' + soft;
    el.innerHTML =
      '<div class="hlp-bar"><span>' + esc(d.company) + '</span><em>採用情報</em></div>' +
      (PHOTO[d.trade] ? '<figure class="hlp-ph"><img src="' + PHOTO[d.trade] + '" alt="" loading="lazy"><figcaption>※画像はイメージです</figcaption>' + (badges.length ? '<div class="hlp-bd">' + badges.map(b => '<span>' + esc(b) + '</span>').join('') + '</div>' : '') + '</figure>' : '') +
      '<section class="hlp-hero' + (PHOTO[d.trade] ? ' hlp-hasph' : '') + '">' + (PHOTO[d.trade] ? '' : svg(icon, 'hlp-bg')) +
        '<p class="hlp-co">' + esc(d.company) + ' ｜ ' + esc(d.employment) + '募集</p>' +
        '<h1><span>' + esc(l1) + '</span><span><mark>' + esc(l2) + '</mark></span></h1>' +
        '<p class="hlp-title">' + esc(d.title) + '</p>' +
        (pay ? '<p class="hlp-pay">' + pay + '</p>' : '') +
        '<ul class="hlp-tags"><li>' + esc(place) + '</li>' + (d.flags || []).slice(0, 3).map(x => '<li>' + esc(x) + '</li>').join('') + '</ul>' +
        '<a class="hlp-cta">応募する</a></section>' +
      (stats.length ? '<section class="hlp-stats">' + stats.map(s => '<div><small>' + esc(s[0]) + '</small><b>' + esc(s[1]) + '</b></div>').join('') + '</section>' : '') +
      (flags.length ? '<section class="hlp-sec"><p class="hlp-en">POINT</p><h2>この仕事のポイント</h2><ol class="hlp-pts">' + flags.slice(0, 4).map((x, i) => '<li><span class="n">0' + (i + 1) + '</span><b>' + esc(POINT[x][0]) + '</b><p>' + esc(POINT[x][1]) + '</p></li>').join('') + '</ol></section>' : '') +
      '<section class="hlp-sec hlp-soft"><p class="hlp-en">JOB</p><h2>仕事の内容</h2>' + svg(icon, 'hlp-ic') + text.map(s => '<p>' + esc(s) + '</p>').join('') +
        (flow.length ? '<h3>1日の流れ</h3><ul class="hlp-flow">' + flow.map(s => { const m = s.match(/^(\d{1,2}[:：]\d{2})\s*(.*)$/); return '<li><time>' + esc(m[1]) + '</time><span>' + esc(m[2]) + '</span></li>'; }).join('') + '</ul>' : '') + '</section>' +
      '<section class="hlp-sec"><p class="hlp-en">REQUIREMENTS</p><h2>募集の条件</h2><dl class="hlp-dl">' + rows.map(r => '<dt>' + esc(r[0]) + '</dt><dd>' + esc(r[1]) + '</dd>').join('') + '</dl></section>' +
      '<section class="hlp-end"><p>' + esc(d.company) + 'で、いっしょに働きませんか。</p><a class="hlp-cta">' + apply + '</a></section>' +
      '<p class="hlp-foot">' + esc(d.company) + '</p>';
  }

  const css = `
  .hlp{font-family:"Noto Sans JP","Hiragino Sans",sans-serif;color:#1C2430;background:#fff;line-height:1.75;font-size:14px;overflow:hidden}
  .hlp *{box-sizing:border-box}
  .hlp-bar{display:flex;justify-content:space-between;align-items:center;padding:10px 16px;font-weight:900;font-size:13px;border-bottom:1px solid #eee}
  .hlp-bar em{font-style:normal;font-size:11px;color:var(--c1);border:1.5px solid var(--c1);border-radius:999px;padding:0 8px}
  .hlp-hero{position:relative;padding:30px 20px 26px;color:#fff;background:radial-gradient(120% 90% at 100% 0%,var(--c1) 0%,var(--c2) 75%);overflow:hidden}
  .hlp-bg{position:absolute;right:-30px;bottom:-30px;width:190px;height:190px;color:#fff;opacity:.13}
  .hlp-hero::before{content:"";position:absolute;left:-40px;top:-60px;width:180px;height:180px;border-radius:50%;border:26px solid rgba(255,255,255,.08)}
  .hlp-ph{position:relative;margin:0;aspect-ratio:16/10;overflow:hidden;background:var(--c2)}
  .hlp-ph img{width:100%;height:100%;object-fit:cover;object-position:70% 50%;display:block}
  .hlp-ph::after{content:"";position:absolute;inset:0;background:linear-gradient(180deg,rgba(0,0,0,0) 55%,var(--c2) 100%)}
  .hlp-ph figcaption{position:absolute;left:10px;top:8px;z-index:1;font-size:10px;color:#fff;background:rgba(0,0,0,.45);border-radius:3px;padding:0 6px}
  .hlp-bd{position:absolute;left:10px;bottom:12px;z-index:1;display:flex;gap:6px;flex-wrap:wrap}
  .hlp-bd span{background:#FFE24A;color:#1C2430;font-weight:900;font-size:13px;border-radius:6px;padding:3px 9px;box-shadow:0 2px 6px rgba(0,0,0,.25)}
  .hlp-hasph{background:var(--c2);padding-top:6px}
  .hlp-hasph::before{display:none}
  .hlp-co{position:relative;margin:0 0 10px;font-size:11.5px;font-weight:700;opacity:.92;letter-spacing:.03em}
  .hlp-hero h1{position:relative;margin:0 0 12px;font-size:27px;line-height:1.38;font-weight:900;letter-spacing:.01em}
  .hlp-hero h1 span{display:block}
  .hlp-hero mark{background:linear-gradient(transparent 64%,rgba(255,226,74,.85) 64%);color:#fff;padding:0 .04em}
  .hlp-title{position:relative;margin:0 0 12px;font-weight:700;font-size:14px;background:rgba(255,255,255,.16);display:inline-block;border-radius:6px;padding:2px 10px}
  .hlp-pay{position:relative;margin:0 0 12px;font-size:14px;font-weight:700}
  .hlp-pay b{font-size:26px;font-weight:900;letter-spacing:-.01em}
  .hlp-tags{position:relative;list-style:none;margin:0 0 16px;padding:0;display:flex;flex-wrap:wrap;gap:6px}
  .hlp-tags li{background:#fff;color:var(--c2);font-weight:900;font-size:11.5px;border-radius:999px;padding:2px 10px}
  .hlp-cta{position:relative;display:flex;align-items:center;justify-content:center;min-height:50px;background:#FFE24A;color:#1C2430;font-weight:900;border-radius:999px;box-shadow:0 3px 0 #D9B800;text-decoration:none;font-size:15px}
  .hlp-stats{display:grid;grid-template-columns:repeat(auto-fit,minmax(0,1fr));margin:-1px 0 0;background:var(--c2)}
  .hlp-stats div{background:#fff;margin:12px 6px;border-radius:10px;padding:10px 8px;text-align:center;box-shadow:0 4px 14px rgba(0,0,0,.12)}
  .hlp-stats small{display:block;color:var(--c1);font-weight:900;font-size:11px}
  .hlp-stats b{display:block;font-size:12.5px;line-height:1.45}
  .hlp-sec{padding:28px 20px 24px;position:relative}
  .hlp-soft{background:var(--soft)}
  .hlp-en{margin:0;color:var(--c1);font-weight:900;font-size:11px;letter-spacing:.2em}
  .hlp .hlp-sec h2{margin:0 0 14px;font-size:20px;font-weight:900;border-left:4px solid var(--c1);padding-left:10px}
  .hlp-sec h3{font-size:15px;margin:16px 0 8px}
  .hlp-sec p{margin:0 0 10px}
  .hlp-ic{position:absolute;right:18px;top:22px;width:44px;height:44px;color:var(--c1);opacity:.25}
  .hlp-pts{list-style:none;margin:0;padding:0;display:grid;gap:10px}
  .hlp-pts li{border:1.5px solid #E6E9EE;border-radius:12px;padding:12px 14px 10px 56px;position:relative}
  .hlp-pts .n{position:absolute;left:14px;top:12px;font-weight:900;font-size:20px;color:var(--c1);font-style:italic}
  .hlp-pts b{display:block;font-size:15px}
  .hlp-pts p{margin:0;font-size:12.5px;color:#5A6472}
  .hlp-flow{list-style:none;margin:0;padding:0;border-left:3px solid var(--c1);margin-left:6px}
  .hlp-flow li{position:relative;padding:0 0 10px 18px;display:flex;gap:10px}
  .hlp-flow li::before{content:"";position:absolute;left:-8px;top:6px;width:13px;height:13px;border-radius:50%;background:#fff;border:3px solid var(--c1)}
  .hlp-flow time{font-weight:900;color:var(--c2);min-width:42px}
  .hlp-dl{display:grid;grid-template-columns:86px 1fr;margin:0;border-top:1px solid #E6E9EE}
  .hlp-dl dt,.hlp-dl dd{margin:0;padding:10px 4px;border-bottom:1px solid #E6E9EE}
  .hlp-dl dt{font-weight:900;color:var(--c2);font-size:12.5px}
  .hlp-end{padding:28px 20px;text-align:center;background:linear-gradient(160deg,var(--c1),var(--c2));color:#fff;font-weight:900;font-size:17px}
  .hlp-end p{margin:0 0 14px}
  .hlp-foot{margin:0;padding:14px;text-align:center;font-size:11px;color:#8A93A0}`;
  const st = document.createElement('style'); st.textContent = css; document.head.append(st);
  window.HRLP = { render };
})();
