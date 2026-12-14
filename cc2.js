/* CIS Community Card pages, redesign prototype (cc2).
   One IIFE, no dependencies. Mount points:
     <div class="cc2" data-cc2-page="offers"></div>
     <div class="cc2" data-cc2-page="card"></div>
   Optional attributes: data-cc2-lang (en | ar), data-cc2-offers-url, data-cc2-card-url, data-cc2-assets.
   Data: window.CC_PARTNERS (array, see partners.json). */
(function () {
  'use strict';

  var W = window, D = document;
  var roots = [].slice.call(D.querySelectorAll('.cc2[data-cc2-page]'));
  if (!roots.length) return;

  var REDUCE = !!(W.matchMedia && W.matchMedia('(prefers-reduced-motion: reduce)').matches);
  var uid = 0;

  var URLS = {
    en: {
      apply: 'https://ciscollege.edu.lb/community-card-apply/',
      terms: 'https://ciscollege.edu.lb/community-card-terms/',
      register: 'https://ciscollege.edu.lb/apply/'
    },
    ar: {
      apply: 'https://ciscollege.edu.lb/ar/community-card-apply/',
      terms: 'https://ciscollege.edu.lb/ar/community-card-terms/',
      register: 'https://ciscollege.edu.lb/apply/'
    }
  };

  /* The six category buttons, same grouping as the Card Partners records */
  var GROUPS = [
    { id: 'food', cats: ['Restaurants and Cafes'] },
    { id: 'shopping', cats: ['Retail and Shopping', 'Libraries'] },
    { id: 'beauty', cats: ['Beauty and Skincare'] },
    { id: 'health', cats: ['Health and Labs', 'Sports and Fitness'] },
    { id: 'travel', cats: ['Parks and Activities', 'Travel and Hotels'] },
    { id: 'services', cats: ['Services and Automotive'] }
  ];
  var GROUP_OF = {};
  GROUPS.forEach(function (g) { g.cats.forEach(function (c) { GROUP_OF[c] = g.id; }); });
  var CIS_CAT = 'CIS College';

  var CAT_AR = {
    'Restaurants and Cafes': 'المطاعم والمقاهي',
    'Retail and Shopping': 'التسوق والتجزئة',
    'Libraries': 'المكتبات',
    'Beauty and Skincare': 'الجمال والعناية بالبشرة',
    'Health and Labs': 'الصحة والمختبرات',
    'Sports and Fitness': 'الرياضة واللياقة البدنية',
    'Parks and Activities': 'المنتزهات والأنشطة',
    'Travel and Hotels': 'السفر والفنادق',
    'Services and Automotive': 'الخدمات والسيارات'
  };
  var DISC_AR = { 'special rates': 'أسعار خاصة', 'corporate rate': 'سعر خاص للشركات' };

  function arCount(n, one, two, few, acc, gen) {
    var m = n % 100;
    if (n === 1) return one;
    if (n === 2) return two;
    if (m >= 3 && m <= 10) return n + ' ' + few;
    if (m >= 11 && m <= 99) return n + ' ' + acc;
    return n + ' ' + gen;
  }

  var T = {
    en: {
      eyebrow: 'CIS Community Card',
      o_h1: 'Community Card offers',
      o_lead: 'Show your card at any partner to get the offer.',
      search_ph: 'Search a partner or an offer',
      search_clear: 'Clear search',
      saved_btn: 'Saved offers',
      cats_label: 'Categories',
      g_all: 'All', g_food: 'Food', g_shopping: 'Shopping', g_beauty: 'Beauty', g_health: 'Health', g_travel: 'Travel', g_services: 'Services', g_cis: 'CIS College', g_other: 'More',
      top_title: 'Top deals',
      prev: 'Previous', next: 'Next',
      all_title: 'All offers', saved_title: 'Saved offers', results_title: 'Search results',
      n_offers: function (n) { return n === 1 ? '1 offer' : n + ' offers'; },
      n_partners: function (n) { return n === 1 ? '1 partner' : n + ' partners'; },
      soon: 'Offer details coming soon',
      save: 'Save', saved: 'Saved', save_x: 'Save {name}', unsave_x: 'Remove {name} from saved offers',
      toast_saved: 'Saved on this device', toast_copied: 'Code copied',
      cis_tag: 'From CIS College', cis_title: '<b>{pct}</b> off your next registration',
      cis_sub: 'On the original price, with your Community Card.', cis_go: 'See the offer',
      sh_what: 'What you get', sh_how: 'How to use it',
      sh_with: 'With your CIS Community Card',
      sh_show: 'Show your Community Card before you pay.',
      sh_code: 'Use this promo code when you order.', copy: 'Copy', copied: 'Copied',
      sh_until: 'Valid until {date}.',
      sh_online_how: 'Order online and mention your Community Card.',
      wh_title: 'Where it works',
      wh_all: 'All branches', wh_all_sub: 'The offer is valid at every branch.',
      wh_online: 'Online', wh_online_sub: 'The offer is valid for online orders only.',
      n_places: function (n) { return n === 1 ? '1 place' : n + ' places'; },
      u_km: '{n} km', u_m: '{n} m',
      near: 'Near me', near_title: 'Near you',
      near_denied: 'Location is blocked. Allow it in your browser, then try again.',
      near_fail: 'Could not find your location. Try again.',
      near_none: 'Location is not available in this browser.',
      grp_wide: 'All branches or online', grp_rest: 'Other offers',
      sh_soon: 'This partner has joined the network. The offer will be listed here soon.',
      map: 'Map', call: 'Call', instagram: 'Instagram', facebook: 'Facebook', website: 'Website',
      sh_foot: 'Offers are provided by the partner and may change.',
      close: 'Close',
      empty_q_title: 'No offer matches “{q}”', empty_q_text: 'Check the spelling, or try a category.', empty_q_btn: 'Clear search',
      empty_s_title: 'No saved offers yet', empty_s_text: 'Tap the heart on an offer to keep it here, on this device.', empty_s_btn: 'Browse all offers',
      empty_c_title: 'No offers here yet', empty_c_text: 'New partners join regularly.',
      end_note: 'Offers are provided by our partners and may change over time.',
      terms: 'Terms and conditions', end_card: 'About the Community Card',
      c_h1: 'More value in being part of CIS.',
      c_lead: 'One card, exclusive offers at {partners} across Lebanon. Because you are always part of CIS.',
      c_card_aria: 'CIS Community Card. Press to flip it.',
      c_hint: 'Drag to tilt, tap to flip',
      c_name_label: 'See your name on the card', c_name_ph: 'Type your name',
      c_role_aria: 'You are',
      r_student: 'Student', r_alumni: 'Alumni', r_staff: 'Staff', r_trainer: 'Trainer',
      c_note: 'A preview only. Your name stays on this device.',
      apply: 'Apply for your card', see_offers: 'See all offers',
      p_title: '{partners}, and growing',
      p_sub: 'Dining, shopping, beauty, health, travel and services, across Lebanon.',
      b_title: 'Top offers right now', b_sub: 'Tap an offer to see what you get and how to use it.',
      b_all: function (n) { return 'See all ' + n + ' offers'; },
      w_title: 'Who can get the card', w_sub: 'Every member of the CIS community.',
      w: [['Students', 'Exclusive benefits while you study.'], ['Alumni', 'Stay connected and keep benefiting.'], ['Staff', 'Special benefits as part of the CIS team.'], ['Trainers', 'Exclusive offers for CIS trainers.']],
      h_title: 'How it works', h_sub: 'Get your card in four simple steps.',
      h: [['Apply', 'Submit your application online.'], ['Get verified', 'We confirm your CIS status and eligibility.'], ['Get your card', 'Collect it from the location you selected.'], ['Enjoy your benefits', 'Show your card and use the offers.']],
      n_title: 'Not part of the CIS Career Community yet?',
      n_body: 'The card is for members of the CIS Career Community: people currently enrolled in an eligible CIS program, or who took part in one before. Ready to join us? Register in one of our programs today.',
      n_btn: 'Register in a program',
      f_eyebrow: 'One community. More opportunities.', f_title: 'Get your CIS Community Card'
    },
    ar: {
      eyebrow: 'بطاقة مجتمع CIS',
      o_h1: 'عروض بطاقة مجتمع CIS',
      o_lead: 'أبرز بطاقتك لدى أي شريك للاستفادة من العرض.',
      search_ph: 'ابحث عن شريك أو عرض',
      search_clear: 'مسح البحث',
      saved_btn: 'العروض المحفوظة',
      cats_label: 'الفئات',
      g_all: 'الكل', g_food: 'مطاعم', g_shopping: 'تسوق', g_beauty: 'جمال', g_health: 'صحة', g_travel: 'سفر وترفيه', g_services: 'خدمات', g_cis: 'CIS College', g_other: 'أخرى',
      top_title: 'أقوى العروض',
      prev: 'السابق', next: 'التالي',
      all_title: 'كل العروض', saved_title: 'العروض المحفوظة', results_title: 'نتائج البحث',
      n_offers: function (n) { return arCount(n, 'عرض واحد', 'عرضان', 'عروض', 'عرضاً', 'عرض'); },
      n_partners: function (n) { return arCount(n, 'شريك واحد', 'شريكين', 'شركاء', 'شريكاً', 'شريك'); },
      soon: 'تفاصيل العرض قريباً',
      save: 'حفظ', saved: 'محفوظ', save_x: 'حفظ عرض {name}', unsave_x: 'إزالة {name} من العروض المحفوظة',
      toast_saved: 'تم الحفظ على هذا الجهاز', toast_copied: 'تم نسخ الرمز',
      cis_tag: 'من CIS College', cis_title: 'خصم <b>{pct}</b> على تسجيلك القادم',
      cis_sub: 'على السعر الأصلي، مع بطاقة مجتمع CIS.', cis_go: 'تفاصيل العرض',
      sh_what: 'ما الذي تحصل عليه', sh_how: 'كيف تستفيد من العرض',
      sh_with: 'مع بطاقة مجتمع CIS',
      sh_show: 'أبرز بطاقة مجتمع CIS قبل الدفع.',
      sh_code: 'استخدم رمز الخصم هذا عند الطلب.', copy: 'نسخ', copied: 'تم النسخ',
      sh_until: 'صالح حتى {date}.',
      sh_online_how: 'اطلب عبر الإنترنت واذكر بطاقة مجتمع CIS.',
      wh_title: 'أين يسري العرض',
      wh_all: 'جميع الفروع', wh_all_sub: 'العرض صالح في جميع الفروع.',
      wh_online: 'عبر الإنترنت', wh_online_sub: 'العرض صالح للطلبات عبر الإنترنت فقط.',
      n_places: function (n) { return arCount(n, 'موقع واحد', 'موقعان', 'مواقع', 'موقعاً', 'موقع'); },
      u_km: '{n} كم', u_m: '{n} م',
      near: 'بالقرب مني', near_title: 'بالقرب منك',
      near_denied: 'خدمة الموقع محظورة. اسمح بها في المتصفح ثم حاول مجدداً.',
      near_fail: 'تعذّر تحديد موقعك. حاول مجدداً.',
      near_none: 'خدمة الموقع غير متاحة في هذا المتصفح.',
      grp_wide: 'جميع الفروع أو عبر الإنترنت', grp_rest: 'عروض أخرى',
      sh_soon: 'انضم هذا الشريك إلى شبكتنا، وستُنشر تفاصيل العرض هنا قريباً.',
      map: 'الخريطة', call: 'اتصال', instagram: 'إنستغرام', facebook: 'فيسبوك', website: 'الموقع',
      sh_foot: 'العروض مقدمة من الشريك وقد تتغير.',
      close: 'إغلاق',
      empty_q_title: 'لا يوجد عرض مطابق لـ «{q}»', empty_q_text: 'تحقق من الكتابة أو جرّب إحدى الفئات.', empty_q_btn: 'مسح البحث',
      empty_s_title: 'لا توجد عروض محفوظة بعد', empty_s_text: 'اضغط على القلب في أي عرض لحفظه هنا على هذا الجهاز.', empty_s_btn: 'تصفّح كل العروض',
      empty_c_title: 'لا توجد عروض هنا بعد', empty_c_text: 'ينضم شركاء جدد باستمرار.',
      end_note: 'العروض مقدمة من شركائنا وقد تتغير مع الوقت.',
      terms: 'الشروط والأحكام', end_card: 'عن بطاقة مجتمع CIS',
      c_h1: 'قيمة إضافية لكونك جزءاً من CIS.',
      c_lead: 'بطاقة واحدة وعروض حصرية لدى {partners} في مختلف المناطق اللبنانية، لأنك دائماً جزء من CIS.',
      c_card_aria: 'بطاقة مجتمع CIS. اضغط لقلبها.',
      c_hint: 'اسحب البطاقة لإمالتها واضغط لقلبها',
      c_name_label: 'شاهد اسمك على البطاقة', c_name_ph: 'اكتب اسمك',
      c_role_aria: 'أنت',
      r_student: 'طالب', r_alumni: 'خريج', r_staff: 'موظف', r_trainer: 'مدرب',
      c_note: 'للمعاينة فقط. يبقى اسمك على هذا الجهاز.',
      apply: 'قدّم طلب بطاقتك', see_offers: 'تصفّح كل العروض',
      p_title: '{partners}، وينضم المزيد باستمرار',
      p_sub: 'مطاعم وتسوق وجمال وصحة وسفر وخدمات في مختلف المناطق اللبنانية.',
      b_title: 'أفضل العروض حالياً', b_sub: 'اضغط على أي عرض لمعرفة ما تحصل عليه وكيف تستفيد منه.',
      b_all: function (n) { return 'تصفّح كل العروض (' + n + ')'; },
      w_title: 'من يمكنه الحصول على البطاقة؟', w_sub: 'بطاقة مجتمع CIS متاحة لجميع أعضاء مجتمع CIS.',
      w: [['الطلاب', 'استمتع بمزايا حصرية خلال دراستك.'], ['الخريجون', 'ابقَ على تواصل وواصل الاستفادة من المزايا.'], ['الموظفون', 'استفد من مزايا خاصة كونك جزءاً من فريق CIS.'], ['المدربون', 'استمتع بعروض حصرية مخصصة لمدربي CIS.']],
      h_title: 'كيف تحصل على بطاقتك؟', h_sub: 'احصل على بطاقتك بأربع خطوات بسيطة.',
      h: [['قدّم الطلب', 'أرسل طلبك عبر الإنترنت.'], ['التحقق من الأهلية', 'سيتم التأكد من وضعك في CIS ومن أهليتك.'], ['استلم بطاقتك', 'استلم بطاقتك من الموقع الذي اخترته.'], ['استمتع بمزاياك', 'أبرز بطاقتك واستفد من عروضنا الحصرية.']],
      n_title: 'لست جزءاً من Career Community بعد؟',
      n_body: 'بطاقة مجتمع CIS متاحة لأعضاء CIS Career Community. للاستفادة من الخصومات والعروض والمزايا الحصرية لدى شبكة شركائنا، يجب أن تكون جزءاً من Career Community. هل أنت مستعد للانضمام إلينا؟ سجّل اليوم في أحد برامجنا وكن جزءاً من CIS Career Community.',
      n_btn: 'سجّل في أحد البرامج',
      f_eyebrow: 'مجتمع واحد. فرص أكثر.', f_title: 'احصل على بطاقة مجتمع CIS'
    }
  };

  /* ------------------------------------------------------------------ utilities */
  function esc(s) {
    return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  }
  function fill(str, vars) {
    return String(str).replace(/\{(\w+)\}/g, function (m, k) { return vars && vars[k] != null ? vars[k] : m; });
  }
  function clamp(v, a, b) { return v < a ? a : v > b ? b : v; }
  function now() { return W.performance && W.performance.now ? W.performance.now() : Date.now(); }
  function qs(el, sel) { return el.querySelector(sel); }
  function qsa(el, sel) { return [].slice.call(el.querySelectorAll(sel)); }
  function closest(el, sel, stop) {
    while (el && el !== stop && el.nodeType === 1) {
      if ((el.matches || el.msMatchesSelector).call(el, sel)) return el;
      el = el.parentNode;
    }
    return null;
  }

  /* Lower case, no accents, no Arabic marks, unified Arabic letter forms.
     The character classes are built from code points, so this file holds no invisible combining characters. */
  function chars() {
    var s = '', i;
    for (i = 0; i < arguments.length; i++) s += String.fromCharCode(arguments[i]);
    return s;
  }
  var ARABIC = chars(0x600) + '-' + chars(0x6FF);
  var RE_MARKS = new RegExp('[' + chars(0x300) + '-' + chars(0x36F) + chars(0x64B) + '-' + chars(0x65F) + chars(0x670, 0x640) + ']', 'g');
  var RE_ALEF = new RegExp('[' + chars(0x622, 0x623, 0x625, 0x671) + ']', 'g');
  var RE_YEH = new RegExp(chars(0x649), 'g');
  var RE_TEH = new RegExp(chars(0x629), 'g');
  var RE_APOS = new RegExp("['`" + chars(0x2019, 0x2018) + ']', 'g');
  var RE_NOT_WORD = new RegExp('[^a-z0-9' + ARABIC + '%]+', 'g');
  var RE_NOT_NAME = new RegExp('[^A-Za-z0-9' + chars(0xC0) + '-' + chars(0x24F) + ARABIC + ' ]+', 'g');
  function fold(s) {
    s = String(s == null ? '' : s).toLowerCase();
    if (s.normalize) s = s.normalize('NFD');
    return s.replace(RE_MARKS, '').replace(RE_ALEF, chars(0x627)).replace(RE_YEH, chars(0x64A)).replace(RE_TEH, chars(0x647));
  }
  function norm(s) {
    return fold(s).replace(RE_APOS, '').replace(/&/g, ' and ').replace(RE_NOT_WORD, ' ').replace(/\s+/g, ' ').trim();
  }
  function slugify(s) {
    return fold(s).replace(RE_APOS, '').replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '');
  }
  function safeUrl(u) {
    u = String(u == null ? '' : u).trim();
    return /^https?:\/\//i.test(u) ? u : '';
  }
  function monogram(name) {
    var words = String(name).replace(RE_NOT_NAME, ' ').trim().split(/\s+/);
    var a = words[0] ? words[0].charAt(0) : '', b = words[1] ? words[1].charAt(0) : (words[0] || '').charAt(1);
    return (a + b).toUpperCase();
  }

  /* ------------------------------------------------------------------ places */
  function num(v) {
    var n = typeof v === 'number' ? v : parseFloat(v);
    return isFinite(n) ? n : null;
  }
  function okCoords(lat, lng) {
    return lat != null && lng != null && Math.abs(lat) <= 90 && Math.abs(lng) <= 180 && !(lat === 0 && lng === 0);
  }
  /* Coordinates written inside a long Google Maps link. Short maps.app.goo.gl links carry none: the live build resolves those on the server when the partner is saved. */
  function coordsFromLink(u) {
    var m = /!3d(-?\d+(?:\.\d+)?)!4d(-?\d+(?:\.\d+)?)/.exec(u) ||
      /@(-?\d+(?:\.\d+)?),(-?\d+(?:\.\d+)?)/.exec(u) ||
      /[?&](?:q|query|ll|sll|center|destination|daddr)=(?:loc:)?(-?\d+(?:\.\d+)?)(?:,|%2C)(?:\+|%20)?(-?\d+(?:\.\d+)?)/i.exec(u);
    if (!m) return null;
    var lat = parseFloat(m[1]), lng = parseFloat(m[2]);
    return okCoords(lat, lng) ? [lat, lng] : null;
  }
  function kmBetween(aLat, aLng, bLat, bLng) {
    var rad = Math.PI / 180, dLat = (bLat - aLat) * rad, dLng = (bLng - aLng) * rad;
    var h = Math.sin(dLat / 2) * Math.sin(dLat / 2) + Math.cos(aLat * rad) * Math.cos(bLat * rad) * Math.sin(dLng / 2) * Math.sin(dLng / 2);
    return 2 * 6371 * Math.asin(Math.min(1, Math.sqrt(h)));
  }
  /* The nearest place of a partner that has coordinates, or null */
  function nearest(p, pos) {
    var best = null;
    if (!pos || p.locKind !== 'places') return null;
    p.locs.forEach(function (l) {
      if (l.lat == null) return;
      var km = kmBetween(pos.lat, pos.lng, l.lat, l.lng);
      if (!best || km < best.km) best = { km: km, loc: l };
    });
    return best;
  }

  /* Details may hold a little HTML (links). Keep text and safe links only. */
  function cleanDetails(raw) {
    raw = String(raw == null ? '' : raw).trim();
    if (!raw) return { html: '', text: '' };
    if (raw.indexOf('<') < 0 && raw.indexOf('&') < 0) return { html: esc(raw), text: raw };
    var tpl = D.createElement('template');
    tpl.innerHTML = raw;
    var src = tpl.content || tpl;
    function walk(node) {
      var out = '', i, c;
      for (i = 0; i < node.childNodes.length; i++) {
        c = node.childNodes[i];
        if (c.nodeType === 3) out += esc(c.nodeValue);
        else if (c.nodeType === 1) {
          var tag = c.tagName.toLowerCase(), href = tag === 'a' ? safeUrl(c.getAttribute('href')) : '';
          if (tag === 'script' || tag === 'style') continue;
          if (tag === 'br') out += '<br>';
          else if (href) out += '<a href="' + esc(href) + '" target="_blank" rel="noopener noreferrer">' + walk(c) + '</a>';
          else out += walk(c);
        }
      }
      return out;
    }
    return { html: walk(src), text: (src.textContent || '').replace(/\s+/g, ' ').trim() };
  }

  function topPct(discount) {
    var re = /(\d+(?:\.\d+)?)\s*%/g, m, max = 0;
    while ((m = re.exec(discount))) max = Math.max(max, parseFloat(m[1]));
    return max;
  }

  function linkKind(u) {
    var h = '';
    try { h = new URL(u).hostname.toLowerCase(); } catch (e) { return 'website'; }
    if (/(^|\.)instagram\.com$/.test(h)) return 'instagram';
    if (/(^|\.)facebook\.com$/.test(h) || h === 'fb.com' || h === 'fb.me') return 'facebook';
    if (h === 'maps.app.goo.gl' || (/(^|\.)google\.[a-z.]+$/.test(h) && /\/maps/.test(u)) || (h === 'goo.gl' && /\/maps/.test(u))) return 'map';
    return 'website';
  }

  function prepare(raw) {
    var seen = {}, out = [];
    (Array.isArray(raw) ? raw : []).forEach(function (r) {
      if (!r || !r.name) return;
      var d = cleanDetails(r.details);
      var p = {
        name: String(r.name).trim(),
        cat: String(r.cat || ''),
        discount: String(r.discount || '').trim(),
        detailsHtml: d.html,
        details: d.text,
        code: String(r.code || '').trim(),
        until: String(r.until || '').trim(),
        link: safeUrl(r.link),
        where: r.where || 'all',
        tile: safeUrl(r.tile),
        scope: String(r.scope || '').trim().toLowerCase(),
        /* places: {n: name, m: Google Maps link, lat, lng}. Without lat and lng the coordinates are read from the link when it holds them */
        locs: (Array.isArray(r.locs) ? r.locs : []).filter(function (l) { return l && l.n; }).map(function (l) {
          var m = safeUrl(l.m), lat = num(l.lat), lng = num(l.lng), c;
          if (!okCoords(lat, lng)) {
            c = coordsFromLink(m);
            lat = c ? c[0] : null;
            lng = c ? c[1] : null;
          }
          return { n: String(l.n).trim(), m: m, lat: lat, lng: lng };
        }),
        phone: String(r.phone || r.tel || '').trim()
      };
      /* where the offer works: every branch, online only, a list of places, or not set yet */
      p.locKind = p.scope === 'online' ? 'online' : p.scope === 'all' ? 'all' : p.locs.length ? 'places' : '';
      p.geo = p.locKind === 'places' && p.locs.some(function (l) { return l.lat != null; });
      p.group = GROUP_OF[p.cat] || (p.cat === CIS_CAT ? 'cis' : 'other');
      var s = slugify(p.name) || 'partner', base = s, i = 2;
      while (seen[s]) s = base + '-' + (i++);
      seen[s] = 1;
      p.slug = s;
      p.pct = topPct(p.discount);
      /* Until the promo code field is filled in the records, read a code written in the details */
      if (!p.code) {
        var cm = /\b(?:promo|coupon)\s+code\s+([A-Z0-9]{3,16})\b/.exec(p.details);
        if (cm) p.code = cm[1];
      }
      var g = p.group, wk = p.locKind === 'all' ? 'wh_all' : p.locKind === 'online' ? 'wh_online' : '';
      var places = p.locKind === 'places' ? p.locs.map(function (l) { return l.n; }).join(' ') : '';
      p.hay = ' ' + norm([p.name, p.details, p.discount, p.cat, CAT_AR[p.cat] || '', T.en['g_' + g] || '', T.ar['g_' + g] || '', places, wk ? T.en[wk] + ' ' + T.ar[wk] : ''].join(' ')) + ' ' + norm(p.name).replace(/ /g, '') + ' ';
      out.push(p);
    });
    return out;
  }

  /* The strongest offers: biggest percentage first, at most two per category, neighbours from different groups */
  function pickTop(list, n) {
    var c = list.filter(function (p) { return p.group !== 'cis' && p.pct > 0; });
    c.sort(function (a, b) {
      return (b.pct - a.pct) || ((b.details ? 1 : 0) - (a.details ? 1 : 0)) || ((b.tile ? 1 : 0) - (a.tile ? 1 : 0)) || a.name.localeCompare(b.name);
    });
    var per = {}, picked = [];
    c.forEach(function (p) {
      if (picked.length >= n) return;
      per[p.cat] = per[p.cat] || 0;
      if (per[p.cat] >= 2) return;
      per[p.cat]++;
      picked.push(p);
    });
    var out = [], pool = picked.slice(), last, i;
    while (pool.length) {
      last = out[out.length - 1];
      i = 0;
      if (last) {
        for (i = 0; i < pool.length; i++) if (pool[i].group !== last.group) break;
        if (i === pool.length) i = 0;
      }
      out.push(pool.splice(i, 1)[0]);
    }
    return out;
  }

  /* A spread of logos for the moving strip: round robin over the groups */
  function pickStrip(list, n) {
    var buckets = {}, order = [], out = [], i = 0, added = true;
    list.forEach(function (p) {
      if (!p.tile || p.where === 'nowall') return;
      if (!buckets[p.group]) { buckets[p.group] = []; order.push(p.group); }
      buckets[p.group].push(p);
    });
    order.forEach(function (g) {
      var b = buckets[g], step = Math.max(1, Math.floor(b.length / Math.ceil(n / order.length)));
      buckets[g] = b.filter(function (p, k) { return k % step === 0; }).concat(b.filter(function (p, k) { return k % step !== 0; }));
    });
    while (out.length < n && added) {
      added = false;
      order.forEach(function (g) {
        var p = buckets[g][i];
        if (p && out.length < n) { out.push(p); added = true; }
      });
      i++;
    }
    return out;
  }

  /* ------------------------------------------------------------------ icons */
  var ICON = {
    search: '<circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/>',
    heart: '<path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z"/>',
    x: '<path d="M6 6l12 12M18 6 6 18"/>',
    arrow: '<path d="M5 12h14M13 6l6 6-6 6"/>',
    chevl: '<path d="m15 6-6 6 6 6"/>',
    chevr: '<path d="m9 6 6 6-6 6"/>',
    pin: '<path d="M12 21s-6.5-5.6-6.5-11a6.5 6.5 0 0 1 13 0c0 5.4-6.5 11-6.5 11Z"/><circle cx="12" cy="10" r="2.4"/>',
    near: '<path d="M20.5 3.5 3.5 10.6l7 2.9 2.9 7 7.1-17Z"/>',
    phone: '<path d="M6.6 3.5h2.6l1.4 4-1.9 1.3a12 12 0 0 0 6.5 6.5l1.3-1.9 4 1.4v2.6a2 2 0 0 1-2.2 2A16.5 16.5 0 0 1 4.6 5.7a2 2 0 0 1 2-2.2Z"/>',
    card: '<rect x="3" y="5.5" width="18" height="13" rx="2.5"/><path d="M3 10h18M7 15h4"/>',
    tag: '<path d="M3.5 12.6V5A1.5 1.5 0 0 1 5 3.5h7.6a1.5 1.5 0 0 1 1 .4l6.5 6.5a1.5 1.5 0 0 1 0 2.2l-7.5 7.5a1.5 1.5 0 0 1-2.2 0L3.9 13.6a1.5 1.5 0 0 1-.4-1Z"/><circle cx="8" cy="8" r="1.2"/>',
    cal: '<rect x="3.5" y="5" width="17" height="15.5" rx="2.5"/><path d="M3.5 10h17M8 3v4M16 3v4"/>',
    copy: '<rect x="9" y="9" width="11" height="11" rx="2.5"/><path d="M5.5 15H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h8a2 2 0 0 1 2 2v.5"/>',
    check: '<path d="m5 12.5 4.5 4.5L19 7.5"/>',
    instagram: '<rect x="3.5" y="3.5" width="17" height="17" rx="5"/><circle cx="12" cy="12" r="4"/><path d="M17.2 6.8h.01"/>',
    website: '<circle cx="12" cy="12" r="8.5"/><path d="M3.5 12h17M12 3.5c2.6 2.6 2.6 14.4 0 17M12 3.5c-2.6 2.6-2.6 14.4 0 17"/>',
    facebook: '<path d="M14 8.5V7a1.5 1.5 0 0 1 1.5-1.5H17V2.5h-2.5a4 4 0 0 0-4 4v2H8v3h2.5v10H14v-10h2.6l.4-3Z"/>',
    flip: '<path d="M20 4v4.5h-4.5"/><path d="M4 12a8 8 0 0 1 13.7-5.6L20 8.5"/><path d="M4 20v-4.5h4.5"/><path d="M20 12a8 8 0 0 1-13.7 5.6L4 15.5"/>',
    lock: '<rect x="5" y="10.5" width="14" height="10" rx="2.5"/><path d="M8 10.5V8a4 4 0 0 1 8 0v2.5"/>',
    student: '<path d="m2.5 9.5 9.5-5 9.5 5-9.5 5-9.5-5Z"/><path d="M6.5 11.8V16c1.5 1.6 3.4 2.4 5.5 2.4s4-.8 5.5-2.4v-4.2M21.5 9.5v5"/>',
    alumni: '<circle cx="12" cy="9" r="5.5"/><path d="m8.5 13.5-1.5 7 5-2.8 5 2.8-1.5-7"/>',
    staff: '<rect x="3" y="7.5" width="18" height="12" rx="2.5"/><path d="M9 7.5V6a2 2 0 0 1 2-2h2a2 2 0 0 1 2 2v1.5M3 12.5h18"/>',
    trainer: '<path d="M3 4.5h18M5 4.5V14a1.5 1.5 0 0 0 1.5 1.5h11A1.5 1.5 0 0 0 19 14V4.5M12 15.5v3M8.5 20.5l3.5-2 3.5 2"/>'
  };
  function ic(name, cls) {
    return '<svg class="cc2-ic' + (name === 'heart' ? ' cc2-ic-heart' : '') + (cls ? ' ' + cls : '') + '" viewBox="0 0 24 24" aria-hidden="true" focusable="false">' + ICON[name] + '</svg>';
  }

  /* The arcs of the card artwork (1063 x 591), reused as a motif */
  function arcs(clipId, deepOpacity) {
    return '<defs><clipPath id="' + clipId + '"><circle cx="437" cy="492" r="503"/></clipPath></defs>' +
      '<rect width="1063" height="591" fill="#1A265E"/><rect x="437" width="626" height="591" fill="#0859CF"/>' +
      '<circle cx="1013.5" cy="650" r="347" fill="#1A265E"/><circle cx="1013.5" cy="650" r="244" fill="#ABD6F5"/>' +
      '<g clip-path="url(#' + clipId + ')"><rect width="1063" height="591" fill="#1A265E"/>' +
      '<circle cx="1013.5" cy="650" r="347" fill="#0F33A6"' + (deepOpacity ? ' fill-opacity="' + deepOpacity + '"' : '') + '/><circle cx="1013.5" cy="650" r="244" fill="#0859CF"/></g>';
  }
  function arcsArt() {
    return '<svg class="cc2-cis-art" viewBox="470 170 593 421" preserveAspectRatio="xMaxYMax slice" aria-hidden="true" focusable="false">' + arcs('cc2-clip-' + (++uid)) + '</svg>';
  }

  /* ------------------------------------------------------------------ saved offers (this phone only) */
  var Saved = (function () {
    var KEY = 'cc2_saved', set = {};
    function load() {
      set = {};
      try {
        var a = JSON.parse(W.localStorage.getItem(KEY) || '[]');
        if (Array.isArray(a)) a.forEach(function (s) { set[String(s)] = 1; });
      } catch (e) { /* storage blocked: saving works until the page is closed */ }
    }
    function persist() {
      try { W.localStorage.setItem(KEY, JSON.stringify(Object.keys(set))); } catch (e) { /* ignore */ }
    }
    load();
    return {
      has: function (s) { return !!set[s]; },
      toggle: function (s) { if (set[s]) delete set[s]; else set[s] = 1; persist(); return !!set[s]; },
      reload: load
    };
  })();

  /* ------------------------------------------------------------------ shared pieces */
  function makeCtx(root) {
    var lang = (root.getAttribute('data-cc2-lang') || D.documentElement.lang || 'en').toLowerCase().indexOf('ar') === 0 ? 'ar' : 'en';
    var t = T[lang];
    root.setAttribute('lang', lang);
    root.setAttribute('dir', lang === 'ar' ? 'rtl' : 'ltr');
    var all = prepare(W.CC_PARTNERS);
    var offers = all.filter(function (p) { return p.where !== 'wall'; });
    var bySlug = {};
    offers.forEach(function (p) { bySlug[p.slug] = p; });
    return {
      root: root, lang: lang, rtl: lang === 'ar', t: t, urls: URLS[lang],
      offersUrl: root.getAttribute('data-cc2-offers-url') || 'offers.html',
      cardUrl: root.getAttribute('data-cc2-card-url') || 'index.html',
      assets: root.getAttribute('data-cc2-assets') || 'assets/',
      all: all, offers: offers, bySlug: bySlug,
      pos: null, /* the visitor's position once Near me has it: {lat, lng, at}. It stays in the page, it is never stored or sent. */
      cis: offers.filter(function (p) { return p.group === 'cis'; })[0] || null
    };
  }

  function parseDisc(ctx, s) {
    s = String(s || '').trim();
    if (!s) return { kind: 'soon', lead: '', main: ctx.t.soon, tail: '' };
    var m = /^(up to\s+)?(\d+(?:\.\d+)?(?:\s*-\s*\d+(?:\.\d+)?)?\s*%)\s*(.*)$/i.exec(s), main, tail;
    if (m) {
      main = m[2].replace(/\s+/g, '');
      tail = m[3].trim();
      if (ctx.rtl && /^off$/i.test(tail)) return { kind: 'pct', lead: m[1] ? 'خصم حتى' : 'خصم', main: main, tail: '' };
      if (ctx.rtl && /^cashback$/i.test(tail)) return { kind: 'pct', lead: 'استرداد نقدي', main: main, tail: '' };
      return { kind: 'pct', lead: m[1] ? 'Up to' : '', main: main, tail: tail };
    }
    m = /^(USD\s*\d+(?:\.\d+)?)\s*(.*)$/i.exec(s);
    if (m) return { kind: 'pct', lead: '', main: m[1], tail: m[2].trim() };
    if (ctx.rtl && DISC_AR[s.toLowerCase()]) return { kind: 'text', lead: '', main: DISC_AR[s.toLowerCase()], tail: '' };
    return { kind: 'text', lead: '', main: s, tail: '' };
  }
  function discHTML(ctx, p) {
    var d = parseDisc(ctx, p.discount);
    return '<span class="cc2-disc' + (d.kind === 'text' ? ' is-text' : d.kind === 'soon' ? ' is-soon' : '') + '">' +
      (d.lead ? '<span class="cc2-disc-lead">' + esc(d.lead) + '</span>' : '') +
      '<span class="cc2-disc-main">' + esc(d.main) + '</span>' +
      (d.tail ? '<span class="cc2-disc-tail">' + esc(d.tail) + '</span>' : '') + '</span>';
  }
  function discText(ctx, p) {
    var d = parseDisc(ctx, p.discount);
    return [d.lead, d.main, d.tail].filter(Boolean).join(' ');
  }
  function catLabel(ctx, p) {
    if (p.group === 'cis') return ctx.t.g_cis;
    return ctx.rtl ? (CAT_AR[p.cat] || p.cat) : p.cat;
  }
  function groupLabel(ctx, p) { return ctx.t['g_' + p.group] || catLabel(ctx, p); }

  /* Where the offer works, as shown on a card: "All branches", "Online", the one place, or "3 places". Empty when not set. */
  function whereText(ctx, p) {
    if (p.locKind === 'all') return ctx.t.wh_all;
    if (p.locKind === 'online') return ctx.t.wh_online;
    if (p.locKind === 'places') return p.locs.length === 1 ? p.locs[0].n : ctx.t.n_places(p.locs.length);
    return '';
  }
  function whereHTML(ctx, p) {
    var txt = whereText(ctx, p);
    if (!txt) return '';
    return '<span class="cc2-where">' + ic(p.locKind === 'online' ? 'website' : 'pin') +
      '<b class="cc2-dist" hidden></b><i class="cc2-dot" hidden></i>' +
      '<span class="cc2-where-txt" dir="auto">' + esc(txt) + '</span></span>';
  }
  function fmtDist(ctx, km) {
    if (km < 0.95) return fill(ctx.t.u_m, { n: Math.max(50, Math.round(km * 20) * 50) });
    if (km < 9.95) return fill(ctx.t.u_km, { n: km.toFixed(1) });
    return fill(ctx.t.u_km, { n: Math.round(km) });
  }

  function logoHTML(p, cls, eager, alt) {
    var mono = monogram(p.name);
    return '<span class="cc2-logo' + (cls ? ' ' + cls : '') + '">' +
      (p.tile
        ? '<img src="' + esc(p.tile) + '" alt="' + esc(alt || '') + '" width="440" height="260" decoding="async" referrerpolicy="no-referrer"' + (eager ? '' : ' loading="lazy"') + ' data-cc2-mono="' + esc(mono) + '">'
        : '<span class="cc2-mono" aria-hidden="true">' + esc(mono) + '</span>') +
      '</span>';
  }
  function imgFail(img) {
    var span = D.createElement('span');
    span.className = 'cc2-mono';
    span.setAttribute('aria-hidden', 'true');
    span.textContent = img.getAttribute('data-cc2-mono') || '';
    if (img.parentNode) img.parentNode.replaceChild(span, img);
  }
  function isLogoImg(el) { return el && el.tagName === 'IMG' && el.hasAttribute('data-cc2-mono'); }
  D.addEventListener('load', function (e) { if (isLogoImg(e.target)) e.target.classList.add('is-in'); }, true);
  D.addEventListener('error', function (e) { if (isLogoImg(e.target)) imgFail(e.target); }, true);
  function settleImgs(scope) {
    qsa(scope, 'img[data-cc2-mono]').forEach(function (img) {
      if (!img.complete) return;
      if (img.naturalWidth) img.classList.add('is-in'); else if (img.getAttribute('loading') !== 'lazy') imgFail(img);
    });
  }

  /* One layer on <body> for the sheet, the toast and the heart burst */
  var portalEl = null;
  function portal(ctx) {
    if (!portalEl) {
      portalEl = D.createElement('div');
      portalEl.className = 'cc2 cc2-portal';
      portalEl.setAttribute('lang', ctx.lang);
      portalEl.setAttribute('dir', ctx.rtl ? 'rtl' : 'ltr');
      D.body.appendChild(portalEl);
    }
    return portalEl;
  }

  var toastEl = null, toastTimer = 0;
  function toast(ctx, text, icon, long) {
    if (!toastEl) {
      toastEl = D.createElement('div');
      toastEl.className = 'cc2-toast';
      toastEl.setAttribute('role', 'status');
      toastEl.setAttribute('aria-live', 'polite');
      portal(ctx).appendChild(toastEl);
    }
    toastEl.innerHTML = ic(icon || 'check') + '<span>' + esc(text) + '</span>';
    toastEl.classList.toggle('is-long', !!long);
    void toastEl.offsetWidth;
    toastEl.classList.add('is-on');
    W.clearTimeout(toastTimer);
    toastTimer = W.setTimeout(function () { toastEl.classList.remove('is-on'); }, long ? 5200 : 1900);
  }

  function burst(ctx, el) {
    if (REDUCE || !el) return;
    var r = el.getBoundingClientRect(), b = D.createElement('span'), i, dot, colors = ['#F55240', '#0859CF', '#0FABBA', '#F55240', '#ABD6F5', '#F55240', '#0859CF', '#0FABBA'];
    b.className = 'cc2-burst';
    b.style.left = (r.left + r.width / 2) + 'px';
    b.style.top = (r.top + r.height / 2) + 'px';
    for (i = 0; i < 8; i++) {
      dot = D.createElement('i');
      dot.style.setProperty('--cc2-a', (i * 45 + 12) + 'deg');
      dot.style.setProperty('--cc2-c', colors[i]);
      b.appendChild(dot);
    }
    portal(ctx).appendChild(b);
    W.setTimeout(function () { if (b.parentNode) b.parentNode.removeChild(b); }, 750);
  }

  /* Segmented control: the highlight slides to the chosen item */
  function moveInk(seg, instant) {
    var on = qs(seg, '.is-on'), ink = qs(seg, '.cc2-ink');
    if (!on || !ink) return;
    if (instant) seg.classList.add('is-instant');
    ink.style.width = on.offsetWidth + 'px';
    ink.style.transform = 'translate3d(' + on.offsetLeft + 'px,0,0)';
    if (instant) { void ink.offsetWidth; seg.classList.remove('is-instant'); }
  }
  function segSelect(seg, btn, attr) {
    qsa(seg, '.cc2-chip').forEach(function (b) {
      var on = b === btn;
      b.classList.toggle('is-on', on);
      b.setAttribute(attr, on ? 'true' : 'false');
    });
    moveInk(seg);
  }

  function cisBanner(ctx, href) {
    var p = ctx.cis;
    if (!p) return '';
    var d = parseDisc(ctx, p.discount), pct = d.kind === 'pct' ? d.main : p.discount;
    return '<a class="cc2-cis" href="' + esc(href) + '" data-cc2-open="' + esc(p.slug) + '">' + arcsArt() +
      '<span class="cc2-cis-tag">' + esc(ctx.t.cis_tag) + '</span>' +
      '<span class="cc2-cis-title">' + fill(ctx.t.cis_title, { pct: '<span class="cc2-ltr">' + esc(pct) + '</span>' }) + '</span>' +
      '<span class="cc2-cis-sub">' + esc(ctx.t.cis_sub) + '</span>' +
      '<span class="cc2-cis-go">' + esc(ctx.t.cis_go) + ic('arrow', 'cc2-flip-rtl') + '</span></a>';
  }

  function cardLabel(ctx, p) {
    var w = whereText(ctx, p);
    return p.name + ', ' + discText(ctx, p) + (w ? ', ' + w : '');
  }
  function dealCard(ctx, p, href) {
    return '<a class="cc2-deal" href="' + esc(href) + '" data-cc2-open="' + esc(p.slug) + '" aria-label="' + esc(cardLabel(ctx, p)) + '">' +
      logoHTML(p) +
      '<span class="cc2-deal-body">' + discHTML(ctx, p) +
      '<span class="cc2-deal-name cc2-ltr">' + esc(p.name) + '</span>' +
      '<span class="cc2-deal-cat">' + esc(groupLabel(ctx, p)) + '</span>' + whereHTML(ctx, p) + '</span></a>';
  }

  /* ================================================================== OFFERS PAGE */
  function initOffers(ctx) {
    var root = ctx.root, t = ctx.t, offers = ctx.offers;
    var state = { cat: 'all', q: '', saved: false, near: false };
    /* "Near me" only exists once at least one partner has a place with coordinates */
    var hasGeo = offers.some(function (p) { return p.geo; });
    var counts = { all: offers.length };
    offers.forEach(function (p) { counts[p.group] = (counts[p.group] || 0) + 1; });
    var top = pickTop(offers, 10);

    var chips = '<button type="button" class="cc2-chip is-on" data-cat="all" aria-pressed="true"><span>' + esc(t.g_all) + '</span><b>' + counts.all + '</b></button>';
    GROUPS.forEach(function (g) {
      if (!counts[g.id]) return;
      chips += '<button type="button" class="cc2-chip" data-cat="' + g.id + '" aria-pressed="false"><span>' + esc(t['g_' + g.id]) + '</span><b>' + counts[g.id] + '</b></button>';
    });

    var cardsHTML = offers.map(function (p) {
      var saved = Saved.has(p.slug);
      return '<article class="cc2-offer" data-slug="' + esc(p.slug) + '">' +
        '<a class="cc2-offer-link" href="#' + esc(p.slug) + '" data-cc2-open="' + esc(p.slug) + '" aria-label="' + esc(cardLabel(ctx, p)) + '">' +
        logoHTML(p) +
        '<span class="cc2-offer-body">' + discHTML(ctx, p) +
        '<span class="cc2-offer-name cc2-ltr">' + esc(p.name) + '</span>' +
        whereHTML(ctx, p) +
        /* details that only repeat the place ("Baakline.") are not printed twice */
        (p.details && !(p.locKind === 'places' && p.locs.length === 1 && norm(p.details) === norm(p.locs[0].n)) ? '<span class="cc2-offer-note cc2-ltr">' + esc(p.details) + '</span>' : '') +
        '</span></a>' +
        '<button type="button" class="cc2-heart" data-cc2-save="' + esc(p.slug) + '" aria-pressed="' + (saved ? 'true' : 'false') + '" aria-label="' + esc(fill(saved ? t.unsave_x : t.save_x, { name: p.name })) + '">' + ic('heart') + '</button>' +
        '</article>';
    }).join('');

    root.innerHTML =
      '<div class="cc2-wrap cc2-intro"><p class="cc2-eyebrow">' + esc(t.eyebrow) + '</p><h1 class="cc2-h1">' + esc(t.o_h1) + '</h1><p class="cc2-lead">' + esc(t.o_lead) + '</p></div>' +
      '<div class="cc2-sentinel" aria-hidden="true"></div>' +
      '<div class="cc2-bar"><div class="cc2-wrap cc2-bar-in">' +
        '<label class="cc2-search">' + '<span class="cc2-search-ic">' + ic('search') + '</span>' +
          '<input class="cc2-search-input" type="search" inputmode="search" enterkeyhint="search" autocomplete="off" autocapitalize="off" spellcheck="false" placeholder="' + esc(t.search_ph) + '" aria-label="' + esc(t.search_ph) + '">' +
          '<button type="button" class="cc2-search-clear" aria-label="' + esc(t.search_clear) + '" hidden>' + ic('x') + '</button></label>' +
        '<button type="button" class="cc2-savedbtn" aria-pressed="false" aria-label="' + esc(t.saved_btn) + '" title="' + esc(t.saved_btn) + '">' + ic('heart') + '<span class="cc2-savedbtn-n" hidden></span></button>' +
        '<div class="cc2-chips">' +
          (hasGeo ? '<span class="cc2-near-wrap"><button type="button" class="cc2-near" aria-pressed="false">' + ic('near') + '<span>' + esc(t.near) + '</span></button></span>' : '') +
          '<div class="cc2-seg" role="group" aria-label="' + esc(t.cats_label) + '"><span class="cc2-ink" aria-hidden="true"></span>' + chips + '</div></div>' +
      '</div></div>' +
      '<div class="cc2-wrap cc2-body">' +
        '<div class="cc2-discover">' +
          (top.length ? '<section class="cc2-block cc2-top"><div class="cc2-sec-head"><h2 class="cc2-h2">' + esc(t.top_title) + '</h2>' +
            '<div class="cc2-arrows"><button type="button" class="cc2-arrow" data-cc2-dir="-1" aria-label="' + esc(t.prev) + '">' + ic('chevl', 'cc2-flip-rtl') + '</button><button type="button" class="cc2-arrow" data-cc2-dir="1" aria-label="' + esc(t.next) + '">' + ic('chevr', 'cc2-flip-rtl') + '</button></div></div>' +
            '<div class="cc2-deals">' + top.map(function (p) { return dealCard(ctx, p, '#' + p.slug); }).join('') + '</div>' +
            '<div class="cc2-progress" aria-hidden="true"><i></i></div></section>' : '') +
          (ctx.cis ? '<section class="cc2-block">' + cisBanner(ctx, '#' + ctx.cis.slug) + '</section>' : '') +
        '</div>' +
        '<section class="cc2-block cc2-results"><div class="cc2-sec-head"><h2 class="cc2-h2 cc2-results-title"></h2><span class="cc2-count" aria-live="polite"></span></div>' +
          '<div class="cc2-grid">' + cardsHTML + '</div><div class="cc2-empty" hidden></div></section>' +
        '<footer class="cc2-end"><p>' + esc(t.end_note) + '</p><p class="cc2-end-links"><a class="cc2-link" href="' + esc(ctx.urls.terms) + '">' + esc(t.terms) + '</a><a class="cc2-link" href="' + esc(ctx.cardUrl) + '">' + esc(t.end_card) + '</a></p></footer>' +
      '</div>';

    var bar = qs(root, '.cc2-bar'), sentinel = qs(root, '.cc2-sentinel'), input = qs(root, '.cc2-search-input'), clearBtn = qs(root, '.cc2-search-clear');
    var savedBtn = qs(root, '.cc2-savedbtn'), savedN = qs(root, '.cc2-savedbtn-n'), seg = qs(root, '.cc2-seg'), chipsBox = qs(root, '.cc2-chips');
    var discover = qs(root, '.cc2-discover'), results = qs(root, '.cc2-results'), titleEl = qs(root, '.cc2-results-title'), countEl = qs(root, '.cc2-count');
    var grid = qs(root, '.cc2-grid'), empty = qs(root, '.cc2-empty'), deals = qs(root, '.cc2-deals'), progress = qs(root, '.cc2-progress i');
    var cards = qsa(grid, '.cc2-offer').map(function (el, i) {
      return { el: el, p: ctx.bySlug[el.getAttribute('data-slug')], idx: i, grp: 0, near: null, distEl: qs(el, '.cc2-dist'), dotEl: qs(el, '.cc2-dot'), txtEl: qs(el, '.cc2-where-txt') };
    });
    var order = cards.slice(), nearBtn = qs(root, '.cc2-near'), nearBusy = false;
    var headWide = D.createElement('h3'), headRest = D.createElement('h3');
    headWide.className = headRest.className = 'cc2-grid-head';
    headWide.textContent = t.grp_wide;
    headRest.textContent = t.grp_rest;
    var enterTimer = 0;

    /* Near me: offers with a known distance first (nearest first), then all branches and online, then the rest.
       Leaving Near me puts every card back where it was. */
    function layoutOrder() {
      var on = state.near && !!ctx.pos, frag = D.createDocumentFragment(), last = 0;
      cards.forEach(function (c) {
        c.near = on ? nearest(c.p, ctx.pos) : null;
        c.grp = !on ? 0 : c.near ? 0 : (c.p.locKind === 'all' || c.p.locKind === 'online') ? 1 : 2;
      });
      order = cards.slice();
      if (on) order.sort(function (a, b) {
        if (a.grp !== b.grp) return a.grp - b.grp;
        if (a.grp === 0) return (a.near.km - b.near.km) || (a.idx - b.idx);
        if (a.grp === 1 && a.p.locKind !== b.p.locKind) return a.p.locKind === 'all' ? -1 : 1;
        return a.idx - b.idx;
      });
      [headWide, headRest].forEach(function (h) { if (h.parentNode) h.parentNode.removeChild(h); });
      order.forEach(function (c) {
        if (on && c.grp !== last) { frag.appendChild(c.grp === 1 ? headWide : headRest); last = c.grp; }
        frag.appendChild(c.el);
        if (!c.txtEl) return;
        c.distEl.hidden = c.dotEl.hidden = !c.near;
        c.distEl.textContent = c.near ? fmtDist(ctx, c.near.km) : '';
        c.txtEl.textContent = c.near ? c.near.loc.n : whereText(ctx, c.p);
      });
      grid.appendChild(frag);
    }

    function savedCount() { return offers.filter(function (p) { return Saved.has(p.slug); }).length; }
    function updateSavedBadge() {
      var n = savedCount();
      savedN.hidden = !n;
      savedN.textContent = n;
    }
    function syncHearts(slug) {
      var on = Saved.has(slug), p = ctx.bySlug[slug];
      qsa(D, '[data-cc2-save="' + slug + '"]').forEach(function (b) {
        b.setAttribute('aria-pressed', on ? 'true' : 'false');
        if (b.classList.contains('cc2-heart') && p) b.setAttribute('aria-label', fill(on ? t.unsave_x : t.save_x, { name: p.name }));
        if (b.classList.contains('cc2-act')) {
          b.classList.toggle('is-saved', on);
          var lab = qs(b, 'span');
          if (lab) lab.textContent = on ? t.saved : t.save;
        }
      });
    }

    function apply(animate) {
      var toks = norm(state.q), shown = 0, list;
      toks = toks ? toks.split(' ') : [];
      var browsing = state.cat === 'all' && !toks.length && !state.saved && !state.near, vis = [0, 0, 0];
      cards.forEach(function (c) {
        var p = c.p, ok = true, i;
        if (state.cat !== 'all' && p.group !== state.cat) ok = false;
        if (ok && state.saved && !Saved.has(p.slug)) ok = false;
        for (i = 0; ok && i < toks.length; i++) if (p.hay.indexOf(toks[i]) < 0) ok = false;
        c.match = ok;
        if (ok) shown++;
        /* CIS's own offer has its banner while browsing, so it leaves the grid there */
        c.el.hidden = !ok || (browsing && p.group === 'cis');
        c.el.classList.remove('is-enter');
        if (!c.el.hidden) vis[c.grp]++;
      });
      /* the small headings of the Near me view only show above cards, and "Other offers" only when something comes before it */
      headWide.hidden = !vis[1];
      headRest.hidden = !vis[2] || !(vis[0] + vis[1]);
      discover.hidden = !browsing;
      titleEl.textContent = state.saved ? t.saved_title : toks.length ? t.results_title : state.cat !== 'all' ? t['g_' + state.cat] : state.near ? t.near_title : t.all_title;
      countEl.textContent = shown ? t.n_offers(shown) : '';
      grid.hidden = !shown;
      empty.hidden = !!shown;
      if (!shown) {
        if (toks.length) {
          empty.innerHTML = '<span class="cc2-empty-art">' + ic('search') + '</span><p class="cc2-empty-title">' + esc(fill(t.empty_q_title, { q: state.q.trim() })) + '</p><p class="cc2-empty-text">' + esc(t.empty_q_text) + '</p><button type="button" class="cc2-btn cc2-btn-ghost cc2-btn-sm" data-cc2-reset="q">' + esc(t.empty_q_btn) + '</button>';
        } else if (state.saved) {
          empty.innerHTML = '<span class="cc2-empty-art">' + ic('heart') + '</span><p class="cc2-empty-title">' + esc(t.empty_s_title) + '</p><p class="cc2-empty-text">' + esc(t.empty_s_text) + '</p><button type="button" class="cc2-btn cc2-btn-ghost cc2-btn-sm" data-cc2-reset="all">' + esc(t.empty_s_btn) + '</button>';
        } else {
          empty.innerHTML = '<span class="cc2-empty-art">' + ic('tag') + '</span><p class="cc2-empty-title">' + esc(t.empty_c_title) + '</p><p class="cc2-empty-text">' + esc(t.empty_c_text) + '</p>';
        }
      }
      if (animate && !REDUCE) {
        list = order.filter(function (c) { return !c.el.hidden; }).slice(0, 12);
        list.forEach(function (c, i) { c.el.style.setProperty('--cc2-i', i); c.el.classList.add('is-enter'); });
        W.clearTimeout(enterTimer);
        enterTimer = W.setTimeout(function () { list.forEach(function (c) { c.el.classList.remove('is-enter'); }); }, 900);
      }
      clearBtn.hidden = !state.q;
      savedBtn.setAttribute('aria-pressed', state.saved ? 'true' : 'false');
    }

    function toResults() {
      var target = discover.hidden ? results : discover;
      var barBox = bar.getBoundingClientRect(), topY = target.getBoundingClientRect().top;
      if (topY < barBox.bottom - 2) {
        var y = W.pageYOffset + topY - barBox.height - (parseFloat(W.getComputedStyle(bar).top) || 0) - 8;
        try { W.scrollTo({ top: Math.max(0, y), behavior: REDUCE ? 'auto' : 'smooth' }); } catch (e) { W.scrollTo(0, Math.max(0, y)); }
      }
    }
    function setCat(cat, btn) {
      state.cat = cat;
      btn = btn || qs(seg, '[data-cat="' + cat + '"]');
      if (btn) {
        segSelect(seg, btn, 'aria-pressed');
        try { btn.scrollIntoView({ inline: 'center', block: 'nearest', behavior: REDUCE ? 'auto' : 'smooth' }); } catch (e) { /* older browsers */ }
      }
    }

    seg.addEventListener('click', function (e) {
      var b = closest(e.target, '.cc2-chip', seg);
      if (!b) return;
      setCat(b.getAttribute('data-cat'), b);
      apply(true);
      toResults();
    });

    var typing = 0;
    input.addEventListener('input', function () {
      state.q = input.value;
      W.clearTimeout(typing);
      typing = W.setTimeout(function () { apply(false); toResults(); }, 90);
    });
    input.addEventListener('keydown', function (e) {
      if (e.key === 'Enter') { e.preventDefault(); input.blur(); }
      if (e.key === 'Escape' && input.value) { e.preventDefault(); input.value = ''; state.q = ''; apply(true); }
    });
    clearBtn.addEventListener('click', function () { input.value = ''; state.q = ''; apply(true); input.focus(); });

    savedBtn.addEventListener('click', function () {
      state.saved = !state.saved;
      if (state.saved) { input.value = ''; state.q = ''; setCat('all'); }
      apply(true);
      toResults();
    });

    /* Near me: one tap asks the browser for the position, a second tap goes back to the normal view */
    function setNear(on) {
      state.near = on;
      nearBtn.setAttribute('aria-pressed', on ? 'true' : 'false');
      layoutOrder();
      apply(true);
      toResults();
    }
    function nearFail(code) {
      toast(ctx, code === 1 ? t.near_denied : code === -1 ? t.near_none : t.near_fail, 'pin', true);
    }
    if (nearBtn) nearBtn.addEventListener('click', function () {
      var geo = W.navigator.geolocation, over = false, guard = 0;
      if (nearBusy) return;
      if (state.near) { setNear(false); return; }
      if (ctx.pos && now() - ctx.pos.at < 120000) { setNear(true); return; }
      if (!geo || W.isSecureContext === false) { nearFail(-1); return; }
      function end() {
        over = true;
        nearBusy = false;
        W.clearTimeout(guard);
        nearBtn.classList.remove('is-busy');
        nearBtn.removeAttribute('aria-busy');
      }
      nearBusy = true;
      nearBtn.classList.add('is-busy');
      nearBtn.setAttribute('aria-busy', 'true');
      /* the browser's own timeout only starts after the visitor answers the prompt */
      guard = W.setTimeout(function () { if (!over) { end(); nearFail(3); } }, 25000);
      try {
        geo.getCurrentPosition(function (g) {
          if (over) return;
          end();
          ctx.pos = { lat: g.coords.latitude, lng: g.coords.longitude, at: now() };
          setNear(true);
        }, function (err) {
          if (over) return;
          end();
          nearFail(err ? err.code : 2);
        }, { enableHighAccuracy: true, timeout: 12000, maximumAge: 120000 });
      } catch (e) {
        end();
        nearFail(-1);
      }
    });

    root.addEventListener('click', function (e) {
      var r = closest(e.target, '[data-cc2-reset]', root);
      if (r) {
        input.value = ''; state.q = '';
        if (r.getAttribute('data-cc2-reset') === 'all') { state.saved = false; setCat('all'); }
        apply(true);
        return;
      }
      var a = closest(e.target, '.cc2-arrow', root);
      if (a && deals) {
        var dir = parseInt(a.getAttribute('data-cc2-dir'), 10) * (ctx.rtl ? -1 : 1);
        deals.scrollBy({ left: dir * Math.max(244, deals.clientWidth * 0.8), behavior: REDUCE ? 'auto' : 'smooth' });
      }
    });

    /* hearts, on this page and in the sheet */
    D.addEventListener('click', function (e) {
      var b = closest(e.target, '[data-cc2-save]', D.body);
      if (!b) return;
      e.preventDefault();
      var slug = b.getAttribute('data-cc2-save'), on = Saved.toggle(slug);
      syncHearts(slug);
      updateSavedBadge();
      if (on) {
        b.classList.remove('is-pop'); void b.offsetWidth; b.classList.add('is-pop');
        burst(ctx, qs(b, '.cc2-ic') || b);
        toast(ctx, t.toast_saved, 'heart');
      }
      if (state.saved) apply(false);
    });
    W.addEventListener('storage', function (e) {
      if (e.key !== 'cc2_saved') return;
      Saved.reload();
      offers.forEach(function (p) { syncHearts(p.slug); });
      updateSavedBadge();
      if (state.saved) apply(false);
    });

    /* Top deals: progress thumb and arrows */
    function dealsProgress() {
      if (!deals || !progress) return;
      var max = deals.scrollWidth - deals.clientWidth, pos = max > 0 ? Math.abs(deals.scrollLeft) / max : 0;
      var w = clamp(deals.clientWidth / deals.scrollWidth, 0.2, 1), track = 56;
      pos = clamp(pos, 0, 1);
      progress.style.width = (w * 100) + '%';
      progress.style.transform = 'translate3d(' + ((ctx.rtl ? 1 - pos : pos) * (track - track * w)) + 'px,0,0)';
      qsa(root, '.cc2-arrow').forEach(function (a) {
        var d = parseInt(a.getAttribute('data-cc2-dir'), 10);
        a.disabled = d < 0 ? pos < 0.01 : pos > 0.99;
      });
    }
    var dealsRaf = 0;
    if (deals) deals.addEventListener('scroll', function () {
      if (dealsRaf) return;
      dealsRaf = W.requestAnimationFrame(function () { dealsRaf = 0; dealsProgress(); });
    }, { passive: true });

    /* shadow under the bar once it sticks */
    if ('IntersectionObserver' in W) {
      new W.IntersectionObserver(function (en) { bar.classList.toggle('is-stuck', !en[0].isIntersecting && en[0].boundingClientRect.top < 60); }, { threshold: 0 }).observe(sentinel);
    }

    function relayout() { moveInk(seg, true); dealsProgress(); }
    W.addEventListener('resize', relayout);
    if (D.fonts && D.fonts.ready && D.fonts.ready.then) D.fonts.ready.then(relayout);
    W.addEventListener('load', relayout);

    apply(false);
    updateSavedBadge();
    relayout();
    settleImgs(root);
    initSheet(ctx);
  }

  /* ================================================================== DETAIL SHEET */
  function initSheet(ctx) {
    var t = ctx.t, host = portal(ctx);
    var wrap = D.createElement('div');
    wrap.className = 'cc2-sheet-wrap';
    wrap.hidden = true;
    wrap.innerHTML = '<div class="cc2-backdrop"></div>' +
      '<div class="cc2-sheet" role="dialog" aria-modal="true" aria-labelledby="cc2-sheet-title" tabindex="-1">' +
      '<div class="cc2-sheet-grab" aria-hidden="true"><i></i></div>' +
      '<button type="button" class="cc2-x" aria-label="' + esc(t.close) + '">' + ic('x') + '</button>' +
      '<div class="cc2-sheet-scroll"></div></div>';
    host.appendChild(wrap);
    var backdrop = qs(wrap, '.cc2-backdrop'), sheet = qs(wrap, '.cc2-sheet'), scroller = qs(wrap, '.cc2-sheet-scroll'), grab = qs(wrap, '.cc2-sheet-grab');
    var current = null, opener = null, hideTimer = 0, isOpen = false;

    function fmtDate(s) {
      var m = /^(\d{4})-(\d{1,2})-(\d{1,2})/.exec(s);
      if (!m) return s;
      var d = new Date(+m[1], +m[2] - 1, +m[3]);
      try { return d.toLocaleDateString(ctx.rtl ? 'ar-LB-u-nu-latn' : 'en-GB', { day: 'numeric', month: 'long', year: 'numeric' }); } catch (e) { return s; }
    }

    function row(icon, body) {
      return '<div class="cc2-how-row"><span class="cc2-how-ic">' + ic(icon) + '</span><div class="cc2-how-txt">' + body + '</div></div>';
    }
    function build(p) {
      var has = !!p.discount, saved = Saved.has(p.slug), h = '', rows = '', acts = '', wh = '', spots, kind, mapLocs;
      h += '<div class="cc2-sh-head">' + logoHTML(p, 'cc2-sh-logo', true) +
        '<h2 class="cc2-sh-name cc2-ltr" id="cc2-sheet-title">' + esc(p.name) + '</h2>' +
        '<span class="cc2-sh-cat">' + esc(catLabel(ctx, p)) + '</span></div>';
      h += '<div class="cc2-sh-hero">' + discHTML(ctx, p) + '<div class="cc2-sh-with">' + (has ? ic('card') : '') + '<span>' + esc(has ? t.sh_with : t.sh_soon) + '</span></div></div>';
      if (p.detailsHtml) h += '<div class="cc2-sh-sec"><h3 class="cc2-sh-title">' + esc(t.sh_what) + '</h3><p class="cc2-sh-details cc2-ltr">' + p.detailsHtml + '</p></div>';

      if (has) {
        if (p.locKind !== 'online') rows += row('card', esc(t.sh_show));
        else if (!p.code) rows += row('website', esc(t.sh_online_how));
        if (p.code) rows += row('tag', esc(t.sh_code) + '<div class="cc2-code"><span class="cc2-code-val">' + esc(p.code) + '</span><button type="button" class="cc2-code-btn" data-cc2-copy="' + esc(p.code) + '">' + ic('copy') + '<span>' + esc(t.copy) + '</span></button></div>');
        if (p.until) rows += row('cal', esc(fill(t.sh_until, { date: fmtDate(p.until) })));
        h += '<div class="cc2-sh-sec"><h3 class="cc2-sh-title">' + esc(t.sh_how) + '</h3><div class="cc2-how">' + rows + '</div></div>';
      }

      /* where the offer works: every place with its Map button, and the distance once the visitor's position is known */
      if (p.locKind === 'all') wh = '<div class="cc2-how">' + row('pin', '<b>' + esc(t.wh_all) + '</b><small>' + esc(t.wh_all_sub) + '</small>') + '</div>';
      else if (p.locKind === 'online') wh = '<div class="cc2-how">' + row('website', '<b>' + esc(t.wh_online) + '</b><small>' + esc(t.wh_online_sub) + '</small>') + '</div>';
      else if (p.locKind === 'places') {
        spots = p.locs.map(function (l) {
          return { l: l, km: ctx.pos && l.lat != null ? kmBetween(ctx.pos.lat, ctx.pos.lng, l.lat, l.lng) : null };
        });
        if (ctx.pos) spots.sort(function (a, b) { return ((a.km == null) - (b.km == null)) || ((a.km || 0) - (b.km || 0)); });
        wh = '<div class="cc2-places">' + spots.map(function (s) {
          var inner = ic('pin') + '<span class="cc2-place-name" dir="auto">' + esc(s.l.n) + '</span>' +
            (s.km != null ? '<span class="cc2-place-dist">' + esc(fmtDist(ctx, s.km)) + '</span>' : '');
          return s.l.m
            ? '<a class="cc2-place" href="' + esc(s.l.m) + '" target="_blank" rel="noopener noreferrer">' + inner + '<span class="cc2-place-go">' + esc(t.map) + ic('arrow', 'cc2-flip-rtl') + '</span></a>'
            : '<div class="cc2-place">' + inner + '</div>';
        }).join('') + '</div>';
      }
      if (wh) h += '<div class="cc2-sh-sec"><h3 class="cc2-sh-title">' + esc(t.wh_title) + '</h3>' + wh + '</div>';

      if (p.link) {
        kind = linkKind(p.link);
        acts += '<a class="cc2-act cc2-act-main" href="' + esc(p.link) + '" target="_blank" rel="noopener noreferrer">' + ic(kind === 'map' ? 'pin' : kind) + '<span>' + esc(t[kind]) + '</span></a>';
      }
      mapLocs = p.locs.filter(function (l) { return l.m; });
      if (mapLocs.length === 1 && kind !== 'map') acts += '<a class="cc2-act" href="' + esc(mapLocs[0].m) + '" target="_blank" rel="noopener noreferrer">' + ic('pin') + '<span>' + esc(t.map) + '</span></a>';
      else if (mapLocs.length > 1 && kind !== 'map') acts += '<button type="button" class="cc2-act" data-cc2-places>' + ic('pin') + '<span>' + esc(t.map) + '</span></button>';
      if (p.phone && /\d{6,}/.test(p.phone.replace(/\D/g, ''))) acts += '<a class="cc2-act" href="tel:' + esc(p.phone.replace(/[^\d+]/g, '')) + '">' + ic('phone') + '<span>' + esc(t.call) + '</span></a>';
      acts += '<button type="button" class="cc2-act' + (saved ? ' is-saved' : '') + '" data-cc2-save="' + esc(p.slug) + '" aria-pressed="' + (saved ? 'true' : 'false') + '">' + ic('heart') + '<span>' + esc(saved ? t.saved : t.save) + '</span></button>';
      h += '<div class="cc2-sh-actions">' + acts + '</div>';
      h += '<p class="cc2-sh-foot">' + esc(t.sh_foot) + ' <a href="' + esc(ctx.urls.terms) + '">' + esc(t.terms) + '</a></p>';
      return h;
    }

    function lock(on) {
      var de = D.documentElement;
      if (on) {
        var sbw = W.innerWidth - de.clientWidth;
        de.classList.add('cc2-lock');
        if (sbw > 0) de.style.paddingRight = sbw + 'px';
      } else {
        de.classList.remove('cc2-lock');
        de.style.paddingRight = '';
      }
    }

    function show(p) {
      W.clearTimeout(hideTimer);
      if (current !== p) {
        current = p;
        scroller.innerHTML = build(p);
        scroller.scrollTop = 0;
        settleImgs(scroller);
      }
      if (isOpen) return;
      isOpen = true;
      wrap.hidden = false;
      lock(true);
      void sheet.offsetWidth;
      wrap.classList.add('is-open');
      try { sheet.focus({ preventScroll: true }); } catch (e) { sheet.focus(); }
    }
    function hide() {
      if (!isOpen) return;
      isOpen = false;
      wrap.classList.remove('is-open');
      sheet.style.transform = '';
      backdrop.style.opacity = '';
      lock(false);
      hideTimer = W.setTimeout(function () { wrap.hidden = true; current = null; scroller.innerHTML = ''; }, REDUCE ? 0 : 480);
      if (opener && opener.focus) { try { opener.focus({ preventScroll: true }); } catch (e) { /* ignore */ } }
      opener = null;
    }

    /* The address carries the open offer: offers.html#slug */
    function hashSlug() {
      var h = W.location.hash.replace(/^#/, '');
      try { h = decodeURIComponent(h); } catch (e) { /* keep as is */ }
      return h;
    }
    function sync() {
      var p = ctx.bySlug[hashSlug()];
      if (p) show(p); else hide();
    }
    function open(slug, from) {
      if (!ctx.bySlug[slug]) return;
      opener = from || null;
      if (hashSlug() === slug) { sync(); return; }
      try { W.history.pushState({ cc2: 1 }, '', '#' + slug); sync(); } catch (e) { W.location.hash = slug; }
    }
    function close() {
      var st = null;
      try { st = W.history.state; } catch (e) { /* ignore */ }
      if (st && st.cc2) { W.history.back(); return; }
      try { W.history.replaceState(null, '', W.location.pathname + W.location.search); } catch (e) { W.location.hash = ''; }
      sync();
    }
    W.addEventListener('popstate', sync);
    W.addEventListener('hashchange', sync);

    D.addEventListener('click', function (e) {
      if (e.defaultPrevented || e.button || e.metaKey || e.ctrlKey || e.shiftKey) return;
      var a = closest(e.target, '[data-cc2-open]', D.body);
      if (!a) return;
      var href = a.getAttribute('href') || '';
      if (href.charAt(0) !== '#') return;
      e.preventDefault();
      open(a.getAttribute('data-cc2-open'), a);
    });

    wrap.addEventListener('click', function (e) {
      if (e.target === backdrop || closest(e.target, '.cc2-x', wrap)) { close(); return; }
      var c = closest(e.target, '[data-cc2-copy]', wrap);
      if (c) { copyCode(c); return; }
      if (closest(e.target, '[data-cc2-places]', wrap)) {
        var pl = qs(scroller, '.cc2-places');
        if (pl) {
          pl.scrollIntoView({ block: 'center', behavior: REDUCE ? 'auto' : 'smooth' });
          pl.classList.remove('is-flash'); void pl.offsetWidth; pl.classList.add('is-flash');
        }
      }
    });

    function copyCode(btn) {
      var txt = btn.getAttribute('data-cc2-copy');
      function done(ok) {
        if (!ok) {
          var val = qs(btn.parentNode, '.cc2-code-val'), rg;
          if (val && W.getSelection) { rg = D.createRange(); rg.selectNodeContents(val); W.getSelection().removeAllRanges(); W.getSelection().addRange(rg); }
          return;
        }
        btn.classList.add('is-done');
        btn.innerHTML = ic('check') + '<span>' + esc(t.copied) + '</span>';
        toast(ctx, t.toast_copied, 'check');
        W.setTimeout(function () { btn.classList.remove('is-done'); btn.innerHTML = ic('copy') + '<span>' + esc(t.copy) + '</span>'; }, 2200);
      }
      function legacy() {
        var ok = false, ta = D.createElement('textarea');
        try {
          ta.value = txt; ta.setAttribute('readonly', ''); ta.style.cssText = 'position:fixed;top:0;left:0;width:1px;height:1px;opacity:0';
          sheet.appendChild(ta); ta.select(); ta.setSelectionRange(0, txt.length);
          ok = D.execCommand('copy');
        } catch (e) { ok = false; }
        if (ta.parentNode) ta.parentNode.removeChild(ta);
        done(ok);
      }
      if (W.navigator.clipboard && W.isSecureContext) W.navigator.clipboard.writeText(txt).then(function () { done(true); }, legacy);
      else legacy();
    }

    /* keyboard: Escape closes, Tab stays inside */
    wrap.addEventListener('keydown', function (e) {
      if (e.key === 'Escape') { e.preventDefault(); close(); return; }
      if (e.key !== 'Tab') return;
      var f = qsa(sheet, 'a[href],button:not([disabled])').filter(function (el) { return el.offsetParent !== null; });
      if (!f.length) return;
      var first = f[0], last = f[f.length - 1];
      if (e.shiftKey && (D.activeElement === first || D.activeElement === sheet)) { e.preventDefault(); last.focus(); }
      else if (!e.shiftKey && D.activeElement === last) { e.preventDefault(); first.focus(); }
    });

    /* drag or swipe down to close (phones) */
    var drag = { armed: false, on: false, y0: 0, y: 0, t: 0, v: 0, d: 0 };
    function isSheetMode() { return !(W.matchMedia && W.matchMedia('(min-width: 700px)').matches); }
    function dStart(y, direct) {
      if (!isSheetMode() || !isOpen) return;
      drag.armed = true; drag.on = !!direct; drag.y0 = drag.y = y; drag.t = now(); drag.v = 0; drag.d = 0;
      if (direct) sheet.classList.add('is-dragging');
    }
    function dMove(y, ev) {
      if (!drag.armed) return;
      var d = y - drag.y0, tn = now();
      if (!drag.on) {
        if (d > 8 && scroller.scrollTop <= 0) { drag.on = true; drag.y0 = y; d = 0; sheet.classList.add('is-dragging'); }
        else { if (d < -8) drag.armed = false; return; }
      }
      if (ev && ev.cancelable) ev.preventDefault();
      drag.v = (y - drag.y) / Math.max(1, tn - drag.t);
      drag.y = y; drag.t = tn;
      drag.d = d > 0 ? d : d * 0.15;
      sheet.style.transform = 'translate3d(0,' + drag.d.toFixed(1) + 'px,0)';
      backdrop.style.opacity = String(clamp(1 - drag.d / (sheet.offsetHeight || 1) * 0.9, 0, 1));
    }
    function dEnd() {
      if (!drag.armed) return;
      drag.armed = false;
      if (!drag.on) return;
      drag.on = false;
      sheet.classList.remove('is-dragging');
      var shut = drag.d > Math.min(150, sheet.offsetHeight * 0.3) || (drag.v > 0.55 && drag.d > 24);
      sheet.style.transform = '';
      backdrop.style.opacity = '';
      if (shut) close();
    }
    sheet.addEventListener('touchstart', function (e) {
      if (e.touches.length !== 1) return;
      dStart(e.touches[0].clientY, !!closest(e.target, '.cc2-sheet-grab', sheet));
    }, { passive: true });
    sheet.addEventListener('touchmove', function (e) {
      /* a sheet too short to scroll must not drag the page behind it */
      if (e.cancelable && scroller.scrollHeight <= scroller.clientHeight + 1) e.preventDefault();
      dMove(e.touches[0].clientY, e);
    }, { passive: false });
    sheet.addEventListener('touchend', dEnd);
    sheet.addEventListener('touchcancel', dEnd);
    backdrop.addEventListener('touchmove', function (e) { if (e.cancelable) e.preventDefault(); }, { passive: false });
    grab.addEventListener('mousedown', function (e) {
      if (e.button) return;
      e.preventDefault();
      dStart(e.clientY, true);
      function mm(ev) { dMove(ev.clientY, ev); }
      function mu() { D.removeEventListener('mousemove', mm); D.removeEventListener('mouseup', mu); dEnd(); }
      D.addEventListener('mousemove', mm);
      D.addEventListener('mouseup', mu);
    });

    /* open the deep link once the page has painted */
    if (ctx.bySlug[hashSlug()]) W.setTimeout(sync, REDUCE ? 0 : 160);
  }

  /* ================================================================== CARD PAGE */
  /* window.CC2_ASSETS {file: url} wins over data-cc2-assets + file (the website uses its media library) */
  function asset(ctx, name) {
    var map = W.CC2_ASSETS;
    return esc(map && map[name] ? map[name] : ctx.assets + name);
  }
  function cardFront(ctx) {
    var a = asset(ctx, 'card-front-logo.png');
    return '<svg viewBox="0 0 1063 591" preserveAspectRatio="none" aria-hidden="true" focusable="false">' + arcs('cc2-clip-' + (++uid)) +
      '<image href="' + a + '" xlink:href="' + a + '" x="40" y="42" width="212" height="176"/>' +
      '<text x="50" y="333" font-size="70" font-weight="800" fill="#fff" textLength="110" lengthAdjust="spacingAndGlyphs">CIS</text>' +
      '<text x="50" y="408" font-size="66" font-weight="500" fill="#fff" textLength="590" lengthAdjust="spacingAndGlyphs">COMMUNITY CARD</text>' +
      '<text x="52" y="507" font-size="34" font-weight="300" fill="#fff" textLength="556" lengthAdjust="spacingAndGlyphs">One Community. More Opportunities</text></svg>';
  }
  function cardBack(ctx) {
    var logo = asset(ctx, 'card-back-logo.png'), qr = asset(ctx, 'qr-card-offers-white.svg');
    var blue = '#4C97F5';
    return '<svg viewBox="0 0 1063 591" preserveAspectRatio="none" aria-hidden="true" focusable="false">' +
      '<rect width="1063" height="591" fill="#1A265E"/><rect width="1063" height="138" fill="#0859CF"/>' +
      '<image href="' + logo + '" xlink:href="' + logo + '" x="36" y="30" width="374" height="98"/>' +
      '<text x="1013" y="112" text-anchor="end" font-size="23" font-weight="400" fill="#fff">career.community@ciscollege.edu.lb</text>' +
      '<text class="cc2-card-name" x="52" y="226" font-size="42" font-weight="800" fill="#fff" letter-spacing="1.2">YOUR NAME</text>' +
      '<text class="cc2-card-role" x="52" y="272" font-size="30" font-weight="400" fill="#fff" fill-opacity=".92">Student</text>' +
      '<line x1="52" y1="310" x2="600" y2="310" stroke="#fff" stroke-opacity=".38" stroke-width="1.5"/>' +
      '<g fill="none" stroke="' + blue + '" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round">' +
        '<path transform="translate(50 340) scale(1.25)" fill="' + blue + '" stroke="none" d="M14 8.5V7a1.5 1.5 0 0 1 1.5-1.5H17V2.5h-2.5a4 4 0 0 0-4 4v2H8v3h2.5v10H14v-10h2.6l.4-3Z"/>' +
        '<g transform="translate(51 389) scale(1.2)"><rect x="3.5" y="3.5" width="17" height="17" rx="5"/><circle cx="12" cy="12" r="4"/><path d="M17.2 6.8h.01"/></g>' +
        '<g transform="translate(51 437) scale(1.2)"><rect x="6.5" y="2.5" width="11" height="19" rx="2.5"/><path d="M11 18h2"/></g>' +
      '</g>' +
      '<g font-size="26" font-weight="400" fill="#fff"><text x="98" y="364">CIS Career Community</text><text x="98" y="412">ciscareercommunity</text><text x="98" y="460">81 666 804</text></g>' +
      '<image href="' + qr + '" xlink:href="' + qr + '" x="806" y="196" width="172" height="172"/>' +
      '<text x="892" y="408" text-anchor="middle" font-size="26" font-weight="400" fill="#fff">Scan for offers</text>' +
      '<text x="1013" y="548" text-anchor="end" font-size="26" font-weight="400" fill="#fff">Valid for one year only</text></svg>';
  }

  function initCard(ctx) {
    var root = ctx.root, t = ctx.t, offers = ctx.offers;
    var partnerCount = offers.filter(function (p) { return p.group !== 'cis'; }).length;
    var best = pickTop(offers, 8), strip = pickStrip(ctx.all, 30), half = Math.ceil(strip.length / 2);
    var roles = [['student', 'Student'], ['alumni', 'Alumni'], ['staff', 'Staff Member'], ['trainer', 'Trainer']];
    var whoIcons = ['student', 'alumni', 'staff', 'trainer'];
    var offersHref = function (p) { return ctx.offersUrl + '#' + p.slug; };

    function marquee(list, rev) {
      if (!list.length) return '';
      var items = list.map(function (p) { return '<span class="cc2-marq-item">' + logoHTML(p, '', false, p.name) + '</span>'; }).join('');
      var again = list.map(function (p) { return '<span class="cc2-marq-item" aria-hidden="true">' + logoHTML(p) + '</span>'; }).join('');
      return '<div class="cc2-marq' + (rev ? ' cc2-marq-rev' : '') + '"><div class="cc2-marq-track" style="--cc2-dur:' + (list.length * 3.6) + 's">' + items + again + '</div></div>';
    }
    var partnersTxt = '<span class="cc2-partners-n">' + esc(t.n_partners(partnerCount)) + '</span>';

    root.innerHTML =
      '<section class="cc2-hero">' +
        '<svg class="cc2-hero-art" viewBox="0 0 600 600" aria-hidden="true" focusable="false"><circle cx="300" cy="300" r="298" fill="none" stroke="#0859CF" stroke-opacity=".12" stroke-width="1.5"/><circle cx="300" cy="300" r="226" fill="none" stroke="#0859CF" stroke-opacity=".16" stroke-width="1.5"/><circle cx="300" cy="300" r="154" fill="#ABD6F5" fill-opacity=".28"/></svg>' +
        '<div class="cc2-wrap cc2-hero-in">' +
          '<div class="cc2-hero-head"><p class="cc2-eyebrow">' + esc(t.eyebrow) + '</p><h1 class="cc2-h1">' + esc(t.c_h1) + '</h1><p class="cc2-lead">' + esc(fill(t.c_lead, { partners: t.n_partners(partnerCount) })) + '</p></div>' +
          '<div class="cc2-hero-card"><div class="cc2-stage">' +
            '<div class="cc2-card" role="button" tabindex="0" aria-label="' + esc(t.c_card_aria) + '">' +
              '<div class="cc2-card-shadow"></div><div class="cc2-card-body">' +
                '<div class="cc2-face cc2-face-front">' + cardFront(ctx) + '<i class="cc2-sheen"></i><i class="cc2-glare"></i></div>' +
                '<div class="cc2-face cc2-face-back">' + cardBack(ctx) + '<i class="cc2-sheen"></i><i class="cc2-glare"></i></div>' +
              '</div></div></div>' +
            '<button type="button" class="cc2-card-hint">' + ic('flip') + '<span>' + esc(t.c_hint) + '</span></button></div>' +
          '<div class="cc2-hero-form">' +
            '<div class="cc2-me"><label class="cc2-me-label" for="cc2-name">' + esc(t.c_name_label) + '</label>' +
              '<input class="cc2-input" id="cc2-name" type="text" maxlength="28" autocomplete="off" autocapitalize="words" spellcheck="false" placeholder="' + esc(t.c_name_ph) + '">' +
              '<div class="cc2-seg cc2-roles" role="radiogroup" aria-label="' + esc(t.c_role_aria) + '"><span class="cc2-ink" aria-hidden="true"></span>' +
                roles.map(function (r, i) { return '<button type="button" class="cc2-chip' + (i ? '' : ' is-on') + '" role="radio" aria-checked="' + (i ? 'false' : 'true') + '" data-role="' + r[0] + '">' + esc(t['r_' + r[0]]) + '</button>'; }).join('') +
              '</div>' +
              '<p class="cc2-me-note">' + ic('lock') + '<span>' + esc(t.c_note) + '</span></p></div>' +
            '<div class="cc2-cta"><a class="cc2-btn cc2-btn-primary" href="' + esc(ctx.urls.apply) + '">' + esc(t.apply) + ic('arrow', 'cc2-flip-rtl') + '</a><a class="cc2-btn cc2-btn-ghost" href="' + esc(ctx.offersUrl) + '">' + esc(t.see_offers) + '</a></div>' +
          '</div>' +
        '</div></section>' +

      '<section class="cc2-sec cc2-sec-white cc2-sec-center"><div class="cc2-wrap"><div class="cc2-sec-title"><h2 class="cc2-h2">' + fill(esc(t.p_title), { partners: partnersTxt }) + '</h2><p>' + esc(t.p_sub) + '</p></div></div>' +
        marquee(strip.slice(0, half), false) + marquee(strip.slice(half), true) + '</section>' +

      '<section class="cc2-sec"><div class="cc2-wrap"><div class="cc2-sec-title"><h2 class="cc2-h2">' + esc(t.b_title) + '</h2><p>' + esc(t.b_sub) + '</p></div>' +
        '<div class="cc2-best">' + best.map(function (p) { return dealCard(ctx, p, offersHref(p)); }).join('') + '</div>' +
        (ctx.cis ? '<div class="cc2-block">' + cisBanner(ctx, offersHref(ctx.cis)) + '</div>' : '') +
        '<div class="cc2-sec-foot"><a class="cc2-btn cc2-btn-ghost" href="' + esc(ctx.offersUrl) + '">' + esc(t.b_all(offers.length)) + ic('arrow', 'cc2-flip-rtl') + '</a></div></div></section>' +

      '<section class="cc2-sec cc2-sec-white"><div class="cc2-wrap"><div class="cc2-sec-title"><h2 class="cc2-h2">' + esc(t.w_title) + '</h2><p>' + esc(t.w_sub) + '</p></div>' +
        '<ul class="cc2-who">' + t.w.map(function (w, i) { return '<li class="cc2-who-item"><span class="cc2-who-ic">' + ic(whoIcons[i]) + '</span><h3>' + esc(w[0]) + '</h3><p>' + esc(w[1]) + '</p></li>'; }).join('') + '</ul></div></section>' +

      '<section class="cc2-sec"><div class="cc2-wrap"><div class="cc2-sec-title"><h2 class="cc2-h2">' + esc(t.h_title) + '</h2><p>' + esc(t.h_sub) + '</p></div>' +
        '<ol class="cc2-steps">' + t.h.map(function (s, i) { return '<li class="cc2-step"><span class="cc2-step-n" aria-hidden="true">0' + (i + 1) + '</span><div><h3>' + esc(s[0]) + '</h3><p>' + esc(s[1]) + '</p></div></li>'; }).join('') + '</ol></div></section>' +

      '<section class="cc2-sec cc2-sec-white"><div class="cc2-wrap"><div class="cc2-none"><h2 class="cc2-h2">' + esc(t.n_title) + '</h2><p>' + esc(t.n_body) + '</p><a class="cc2-btn cc2-btn-primary cc2-btn-sm" href="' + esc(ctx.urls.register) + '">' + esc(t.n_btn) + '</a></div></div></section>' +

      '<section class="cc2-final"><div class="cc2-wrap cc2-final-in"><p class="cc2-eyebrow">' + esc(t.f_eyebrow) + '</p><h2 class="cc2-h2">' + esc(t.f_title) + '</h2>' +
        '<a class="cc2-btn cc2-btn-white" href="' + esc(ctx.urls.apply) + '">' + esc(t.apply) + ic('arrow', 'cc2-flip-rtl') + '</a>' +
        '<a class="cc2-final-terms" href="' + esc(ctx.urls.terms) + '">' + esc(t.terms) + '</a></div></section>';

    settleImgs(root);

    /* name and role, printed live on the back of the card */
    var input = qs(root, '.cc2-input'), seg = qs(root, '.cc2-roles'), nameEl = qs(root, '.cc2-card-name'), roleEl = qs(root, '.cc2-card-role');
    var tilt = card3d(qs(root, '.cc2-stage'), qs(root, '.cc2-card-hint'));
    function printName() {
      var v = input.value.replace(/\s+/g, ' ').trim(), len;
      nameEl.textContent = v ? v.toLocaleUpperCase() : 'YOUR NAME';
      nameEl.setAttribute('fill-opacity', v ? '1' : '.5');
      nameEl.setAttribute('font-size', '42');
      try { len = nameEl.getComputedTextLength(); } catch (e) { len = 0; }
      if (len > 690) nameEl.setAttribute('font-size', Math.max(20, 42 * 670 / len).toFixed(1));
    }
    input.addEventListener('input', function () { printName(); tilt.show(true); });
    input.addEventListener('focus', function () { tilt.show(true); });
    seg.addEventListener('click', function (e) {
      var b = closest(e.target, '.cc2-chip', seg);
      if (!b) return;
      segSelect(seg, b, 'aria-checked');
      roles.forEach(function (r) { if (r[0] === b.getAttribute('data-role')) roleEl.textContent = r[1]; });
      tilt.show(true);
    });
    function relayout() { moveInk(seg, true); }
    W.addEventListener('resize', relayout);
    W.addEventListener('load', relayout);
    if (D.fonts && D.fonts.ready && D.fonts.ready.then) D.fonts.ready.then(relayout);
    relayout();
    printName();
  }

  /* The 3D card: tilts with the pointer, can be dragged and spun, springs back, flips on tap */
  function card3d(stage, hintBtn) {
    var card = qs(stage, '.cc2-card'), body = qs(stage, '.cc2-card-body'), shadow = qs(stage, '.cc2-card-shadow');
    var fGlare = qs(stage, '.cc2-face-front .cc2-glare'), fSheen = qs(stage, '.cc2-face-front .cc2-sheen');
    var bGlare = qs(stage, '.cc2-face-back .cc2-glare'), bSheen = qs(stage, '.cc2-face-back .cc2-sheen');
    var s = { rx: 0, ry: 0, vx: 0, vy: 0, base: 0, hx: 0, hy: 0, ox: 0, oy: 0, hover: false, down: false, moved: false, orient: false, sx: 0, sy: 0, srx: 0, sry: 0, st: 0, mt: 0, idle: 0, vis: true, raf: 0, last: 0 };

    function render() {
      var k = Math.round(s.ry / 180), rel = s.ry - k * 180, c = Math.abs(Math.cos(s.ry * Math.PI / 180));
      var lift = Math.min(1, (Math.abs(rel) + Math.abs(s.rx)) / 26);
      var gx = clamp(rel / 32, -1, 1) * 24, gy = clamp(s.rx / 22, -1, 1) * -9, op = (0.1 + lift * 0.42).toFixed(3), sh = rel * 1.1;
      body.style.transform = 'rotateX(' + s.rx.toFixed(2) + 'deg) rotateY(' + s.ry.toFixed(2) + 'deg)';
      fGlare.style.transform = 'translate3d(' + gx.toFixed(2) + '%,' + gy.toFixed(2) + '%,0)';
      bGlare.style.transform = 'translate3d(' + (-gx).toFixed(2) + '%,' + gy.toFixed(2) + '%,0)';
      fGlare.style.opacity = bGlare.style.opacity = op;
      fSheen.style.transform = 'translate3d(' + sh.toFixed(2) + '%,0,0)';
      bSheen.style.transform = 'translate3d(' + (-sh).toFixed(2) + '%,0,0)';
      shadow.style.transform = 'translate3d(' + (-rel * 0.6).toFixed(1) + 'px,' + (s.rx * 0.5).toFixed(1) + 'px,0) scaleX(' + (0.3 + 0.7 * c).toFixed(3) + ')';
      shadow.style.opacity = (0.5 + 0.5 * c).toFixed(3);
    }

    function frame(tm) {
      s.raf = 0;
      var dt = Math.min(0.034, (tm - s.last) / 1000);
      if (!(dt > 0)) dt = 0.016;
      s.last = tm;
      var tx = 0, ty = s.base, a, settled;
      if (!s.down) {
        if (s.hover) { tx = s.hy; ty += s.hx; }
        else if (!REDUCE) {
          a = clamp((tm - s.idle - 700) / 1500, 0, 1);
          tx = Math.sin(tm * 0.0011 + 1) * 3.5 * a;
          ty += Math.sin(tm * 0.00075) * 9 * a;
          if (s.orient) { tx = tx * 0.4 + s.oy; ty += s.ox - Math.sin(tm * 0.00075) * 5.4 * a; }
        }
        if (REDUCE) { s.rx = tx; s.ry = ty; s.vx = s.vy = 0; }
        else {
          s.vx += (110 * (tx - s.rx) - 13 * s.vx) * dt; s.rx += s.vx * dt;
          s.vy += (110 * (ty - s.ry) - 13 * s.vy) * dt; s.ry += s.vy * dt;
        }
      }
      render();
      settled = Math.abs(s.vx) < 0.03 && Math.abs(s.vy) < 0.03 && Math.abs(tx - s.rx) < 0.03 && Math.abs(ty - s.ry) < 0.03;
      if (s.vis && !D.hidden && (s.down || !settled || (!REDUCE && !s.hover))) tick();
    }
    function tick() { if (!s.raf) s.raf = W.requestAnimationFrame(frame); }

    function isBack() { return Math.abs(Math.round(s.base / 180)) % 2 === 1; }
    function flip(dir) { s.base += dir < 0 ? -180 : 180; s.idle = now(); tick(); }
    function relPos(e) {
      var r = card.getBoundingClientRect();
      return { x: (e.clientX - r.left) / (r.width || 1) - 0.5, y: (e.clientY - r.top) / (r.height || 1) - 0.5 };
    }

    card.addEventListener('pointermove', function (e) {
      var tn, nry, p;
      if (s.down) {
        if (Math.abs(e.clientX - s.sx) + Math.abs(e.clientY - s.sy) > 7) s.moved = true;
        tn = now();
        nry = s.sry + (e.clientX - s.sx) * 0.45;
        s.vy = clamp((nry - s.ry) / Math.max(0.008, (tn - s.mt) / 1000), -900, 900);
        s.mt = tn;
        s.ry = nry;
        s.rx = clamp(s.srx - (e.clientY - s.sy) * 0.22, -26, 26);
        s.vx = 0;
        tick();
        return;
      }
      if (e.pointerType === 'mouse') {
        p = relPos(e);
        s.hover = true;
        s.hx = clamp(p.x * 2, -1, 1) * 15;
        s.hy = clamp(p.y * 2, -1, 1) * -11;
        tick();
      }
    });
    card.addEventListener('pointerleave', function () { if (!s.down) { s.hover = false; s.idle = now(); tick(); } });
    card.addEventListener('pointerdown', function (e) {
      if (e.button) return;
      s.down = true; s.moved = false;
      s.sx = e.clientX; s.sy = e.clientY; s.srx = s.rx; s.sry = s.ry; s.st = s.mt = now(); s.vx = s.vy = 0;
      card.classList.add('is-down');
      try { card.setPointerCapture(e.pointerId); } catch (err) { /* ignore */ }
      tick();
    });
    function release(e, cancelled) {
      if (!s.down) return;
      s.down = false;
      card.classList.remove('is-down');
      s.idle = now();
      if (!cancelled && !s.moved && now() - s.st < 600) s.base += relPos(e).x < 0 ? -180 : 180;
      else s.base = Math.round((s.ry + s.vy * 0.14) / 180) * 180;
      if (e.pointerType !== 'mouse') s.hover = false;
      tick();
    }
    card.addEventListener('pointerup', function (e) { release(e, false); });
    card.addEventListener('pointercancel', function (e) { release(e, true); });
    card.addEventListener('keydown', function (e) {
      if (e.key === 'Enter' || e.key === ' ' || e.key === 'Spacebar') { e.preventDefault(); flip(1); }
    });
    card.addEventListener('dragstart', function (e) { e.preventDefault(); });
    if (hintBtn) hintBtn.addEventListener('click', function () { flip(1); });

    if ('IntersectionObserver' in W) {
      new W.IntersectionObserver(function (en) { s.vis = en[0].isIntersecting; if (s.vis) tick(); }, { threshold: 0 }).observe(stage);
    }
    D.addEventListener('visibilitychange', function () { if (!D.hidden) tick(); });

    /* Phone tilt, only where the browser gives it without asking */
    if (!REDUCE && 'DeviceOrientationEvent' in W && typeof W.DeviceOrientationEvent.requestPermission !== 'function' && W.matchMedia && W.matchMedia('(pointer: coarse)').matches) {
      var b0 = null, g0 = null;
      W.addEventListener('deviceorientation', function (e) {
        if (e.beta == null || e.gamma == null) return;
        if (b0 == null) { b0 = e.beta; g0 = e.gamma; }
        b0 += (e.beta - b0) * 0.02;
        g0 += (e.gamma - g0) * 0.02;
        s.orient = true;
        s.ox = clamp((e.gamma - g0) * 0.9, -14, 14);
        s.oy = clamp((e.beta - b0) * -0.7, -11, 11);
      }, { passive: true });
    }

    render();
    s.idle = now();
    tick();
    return { show: function (back) { if (isBack() !== !!back) flip(1); }, isBack: isBack };
  }

  /* ------------------------------------------------------------------ start */
  roots.forEach(function (root) {
    var page = root.getAttribute('data-cc2-page'), ctx = makeCtx(root);
    if (page === 'offers') initOffers(ctx);
    else if (page === 'card') initCard(ctx);
  });
})();
