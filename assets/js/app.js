/* Main app: language switch (IT/ES/EN), theme, rendering of page sections, CV report. */
(function () {
  'use strict';

  var root = document.documentElement;
  var LANGS = ['it', 'es', 'en'];
  var state = { radarSeries: 'both', impactOrg: 'all' };
  var D = window.SITE_DATA;

  function lang() { var l = root.getAttribute('lang'); return LANGS.indexOf(l) > -1 ? l : 'en'; }
  function t() { return window.I18N[lang()]; }
  function get(obj, path) { return path.split('.').reduce(function (o, k) { return o == null ? o : o[k]; }, obj); }
  function esc(s) { return String(s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }
  function $(sel, ctx) { return (ctx || document).querySelector(sel); }
  function $$(sel, ctx) { return Array.prototype.slice.call((ctx || document).querySelectorAll(sel)); }
  function locale() { return lang() === 'en' ? 'en-GB' : lang(); }
  function fmtMonth(ym) {
    if (!ym) return t().ui.present;
    var p = ym.split('-');
    var s = new Date(+p[0], +p[1] - 1, 1).toLocaleDateString(locale(), { month: 'short', year: 'numeric' });
    return s.charAt(0).toUpperCase() + s.slice(1);
  }

  /* ----------------------------- static texts ---------------------------- */
  function applyTexts() {
    var tr = t();
    $$('[data-i18n]').forEach(function (el) { var v = get(tr, el.getAttribute('data-i18n')); if (typeof v === 'string') el.textContent = v; });
    $$('[data-i18n-aria]').forEach(function (el) { var v = get(tr, el.getAttribute('data-i18n-aria')); if (typeof v === 'string') el.setAttribute('aria-label', v); });
    $$('[data-list]').forEach(function (el) {
      var key = el.getAttribute('data-list');
      var list = key === 'certs' ? D.certs : get(tr, key);
      if (!Array.isArray(list)) return;
      el.innerHTML = list.map(function (x) { return '<li>' + esc(x) + '</li>'; }).join('');
    });
    $$('.lang-switch [data-lang]').forEach(function (b) { b.setAttribute('aria-pressed', String(b.getAttribute('data-lang') === lang())); });
    viewLabel();
    $$('time[data-date]').forEach(function (el) {
      var p = el.getAttribute('data-date').split('-');
      el.textContent = new Date(+p[0], +p[1] - 1, +p[2]).toLocaleDateString(locale(), { day: 'numeric', month: 'long', year: 'numeric' });
    });
  }

  /* ------------------------------ home page ------------------------------ */
  function renderHome() {
    var tr = t();
    var grid = $('#kpi-grid');
    if (grid) {
      grid.innerHTML = kpis().map(function (k) {
        return '<div class="card kpi reveal"><p class="kpi-label">' + esc(tr.kpi[k.id].label) + '</p>' +
          '<p class="kpi-value" data-count="' + k.value + '" data-decimals="' + k.decimals + '" data-prefix="' + esc(k.prefix) + '" data-suffix="' + esc(k.suffix) + '">' +
          esc(k.prefix + formatNum(k.value, k.decimals) + k.suffix) + '</p>' +
          '<p class="kpi-note muted">' + esc(tr.kpi[k.id].note) + '</p></div>';
      }).join('');
      startCounters(grid);
    }
    var ev = $('#competency-evidence');
    if (ev) {
      ev.innerHTML = D.competencies.map(function (c) {
        var pct = c.today;
        return '<article class="card evidence reveal"><header><h3>' + esc(tr.competencies[c.id].name) + '</h3>' +
          '<span class="score">' + c.today + '<small>/100</small></span></header>' +
          '<div class="meter" role="img" aria-label="' + esc(tr.competencies[c.id].name + ': ' + c.start + ' → ' + c.today) + '">' +
          '<span class="meter-start" style="width:' + c.start + '%"></span><span class="meter-today" style="width:' + pct + '%"></span></div>' +
          '<p class="muted small">' + esc(tr.chart.start) + ' ' + c.start + ' → ' + esc(tr.chart.today) + ' ' + c.today + '</p>' +
          '<p>' + esc(tr.competencies[c.id].evidence) + '</p></article>';
      }).join('');
    }
  }

  function formatNum(v, dec) {
    return new Intl.NumberFormat(locale(), { minimumFractionDigits: dec, maximumFractionDigits: dec, useGrouping: 'always' }).format(v);
  }
  /* KPI list with per-language number format overrides (e.g. "mld" in Italian). */
  function kpis() {
    var o = t().kpiFmt || {};
    return D.kpis.map(function (k) { var r = {}; for (var x in k) r[x] = k[x]; var ov = o[k.id] || {}; for (var y in ov) r[y] = ov[y]; return r; });
  }
  /* Localized literal values such as "EUR 1.1B+". */
  function lv(s) { var v = t().vals || {}; return v[s] || s; }
  /* A bullet is a string or a [label, text] pair. */
  function bulletHtml(b) {
    return Array.isArray(b) ? '<li><strong class="bullet-label">' + esc(b[0]) + '</strong> ' + esc(b[1]) + '</li>' : '<li>' + esc(b) + '</li>';
  }
  function tagsHtml(tags) {
    return tags && tags.length ? '<ul class="job-tags">' + tags.map(function (x) { return '<li>' + esc(x) + '</li>'; }).join('') + '</ul>' : '';
  }
  function fmtDuration(sec) {
    var h = Math.floor(sec / 3600), m = Math.floor(sec % 3600 / 60), s2 = sec % 60;
    var mm = (h ? String(m).padStart(2, '0') : String(m)) + ':' + String(s2).padStart(2, '0');
    return h ? h + ':' + mm : mm;
  }
  function monthLabel(i) {
    var s2 = new Date(2000, i, 1).toLocaleDateString(locale(), { month: 'short' }).replace('.', '');
    return s2.charAt(0).toUpperCase() + s2.slice(1);
  }
  /* Months of the Strava year to show (current year: up to this month). */
  function stravaMonths(sd) {
    var now = new Date();
    var n = sd.year === now.getFullYear() ? now.getMonth() + 1 : 12;
    return sd.monthly_km.slice(0, n).map(function (v, i) { return { label: monthLabel(i), km: v }; });
  }
  var counterObserver = null;
  function startCounters(scope) {
    var els = $$('[data-count]', scope);
    var reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    function run(el) {
      var target = parseFloat(el.getAttribute('data-count')), dec = +el.getAttribute('data-decimals');
      var pre = el.getAttribute('data-prefix'), suf = el.getAttribute('data-suffix');
      if (reduce) return;
      var t0 = null, dur = 1400;
      function step(ts) {
        if (!t0) t0 = ts;
        var k = Math.min(1, (ts - t0) / dur), e = 1 - Math.pow(1 - k, 3);
        el.textContent = pre + formatNum(target * e, dec) + suf;
        if (k < 1) requestAnimationFrame(step);
      }
      requestAnimationFrame(step);
    }
    if (!('IntersectionObserver' in window)) return;
    if (counterObserver) counterObserver.disconnect();
    counterObserver = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) { if (e.isIntersecting) { counterObserver.unobserve(e.target); run(e.target); } });
    }, { threshold: 0.4 });
    els.forEach(function (el) { counterObserver.observe(el); });
  }

  /* --------------------------- experience page --------------------------- */
  function renderExperience() {
    var tr = t();
    var facts = $('#facts');
    if (facts) {
      var f = tr.exp.facts;
      facts.innerHTML = [[f.born, f.bornValue], [f.base, f.baseValue], [f.focus, f.focusValue]].map(function (x) {
        return '<div><dt>' + esc(x[0]) + '</dt><dd>' + esc(x[1]) + '</dd></div>';
      }).join('');
    }
    var tl = $('#timeline');
    if (tl) {
      tl.innerHTML = D.jobs.map(function (j) {
        var job = tr.jobs[j.id];
        return '<li class="timeline-item reveal"><div class="timeline-dot" aria-hidden="true"></div><div class="card">' +
          '<p class="eyebrow">' + esc(fmtMonth(j.start)) + ' – ' + esc(fmtMonth(j.end)) + ' · ' + esc(j.org) + ' · ' + esc(j.city) + '</p>' +
          '<h3>' + esc(job.role) + '</h3>' + tagsHtml(job.tags) + '<ul class="bullets">' +
          job.bullets.map(bulletHtml).join('') + '</ul></div></li>';
      }).join('');
    }
    var mt = $('#months-total');
    if (mt && window.MPCharts) {
      var total = window.MPCharts.monthsRows(tr).reduce(function (s, r) { return s + r.months; }, 0);
      mt.textContent = tr.exp.monthsTotal.replace('{n}', total);
    }
    var edu = $('#education');
    if (edu) {
      edu.innerHTML = D.education.map(function (e) {
        return '<li><div><strong>' + esc(tr.education[e.id]) + '</strong><span class="muted">' + esc(e.school) + '</span></div><span class="pill">' + esc(e.years) + '</span></li>';
      }).join('');
    }
    var langs = $('#languages');
    if (langs) {
      langs.innerHTML = D.languages.map(function (l) {
        var lvl = l.level === 'Native' ? tr.languages.native : l.level;
        return '<li><div class="lang-row"><strong>' + esc(tr.languages[l.id]) + '</strong><span>' + esc(lvl) + '</span></div>' +
          '<div class="meter" role="img" aria-label="' + esc(tr.languages[l.id] + ': ' + lvl) + '"><span class="meter-today" style="width:' + (l.score / 6 * 100) + '%"></span></div></li>';
      }).join('');
    }
    var cl = $('#clients');
    if (cl) {
      function block(title, list) {
        return '<div><h3 class="block-title">' + esc(title) + '</h3><ul class="client-list">' + list.map(function (c) {
          return '<li><span>' + esc(c.name) + '</span><span class="accent-text">' + esc(tr.clients[c.id]) + '</span></li>';
        }).join('') + '</ul></div>';
      }
      cl.innerHTML = block(tr.exp.asEmployee, D.clients.employee) + block(tr.exp.asAdvisory, D.clients.advisory);
    }
  }

  /* ---------------------------- projects page ---------------------------- */
  function renderProjects() {
    var tr = t();
    var cases = $('#cases');
    if (cases) {
      cases.innerHTML = D.cases.map(function (c) {
        var cs = tr.cases[c.id];
        return '<article class="card case reveal"><p class="eyebrow">' + esc(tr.orgShort[c.org]) + ' · ' + esc(cs.tag) + '</p>' +
          '<h3>' + esc(cs.title) + '</h3><div class="case-metrics">' +
          c.metrics.map(function (m) { return '<div class="mini-kpi"><span class="kpi-label">' + esc(cs.metrics[m[0]]) + '</span><strong>' + esc(lv(m[1])) + '</strong></div>'; }).join('') +
          '</div><dl class="car">' +
          '<div><dt>' + esc(tr.proj.context) + '</dt><dd>' + esc(cs.context) + '</dd></div>' +
          '<div><dt>' + esc(tr.proj.action) + '</dt><dd>' + esc(cs.action) + '</dd></div>' +
          '<div><dt>' + esc(tr.proj.result) + '</dt><dd>' + esc(cs.result) + '</dd></div></dl></article>';
      }).join('');
    }
    var more = $('#more-projects');
    if (more) {
      more.innerHTML = tr.more.map(function (m) {
        return '<article class="card more reveal"><p class="eyebrow">' + esc(m.kicker) + '</p><h3>' + esc(m.title) + '</h3><p class="muted">' + esc(m.text) + '</p></article>';
      }).join('');
    }
    var filter = $('#impact-filter');
    if (filter) {
      var opts = [['all', tr.ui.all], ['zurich', tr.orgShort.zurich], ['kpmg', tr.orgShort.kpmg], ['ca', tr.orgShort.ca]];
      filter.innerHTML = opts.map(function (o) {
        return '<button type="button" class="seg" data-org="' + o[0] + '" aria-pressed="' + (state.impactOrg === o[0]) + '">' + esc(o[1]) + '</button>';
      }).join('');
    }
  }

  /* ------------------------ side projects & sport ------------------------ */
  function renderSide() {
    var el = $('#side-list');
    if (!el) return;
    el.innerHTML = t().side.items.map(function (it) {
      return '<article class="card side reveal"><p class="eyebrow">' + esc(it.when) + '</p><h3>' + esc(it.title) + '</h3>' +
        '<p class="muted">' + esc(it.text) + '</p>' + tagsHtml(it.tags) +
        (it.link ? '<a class="read-more" href="' + esc(it.link) + '" target="_blank" rel="noopener">GitHub →</a>' : '') + '</article>';
    }).join('');
  }
  function renderHomeSport() {
    var el = $('#home-sport-stat'), sd = state.strava;
    if (!el || !sd) return;
    el.textContent = t().home.exploreSportStat.replace('{km}', formatNum(sd.ytd.km, 0)).replace('{year}', sd.year);
    el.hidden = false;
  }
  var SPORT_ORDER = ['run', 'trail', 'swim', 'bike', 'other'];
  function renderSport() {
    var sd = state.strava, tr = t();
    if (!sd || !$('#sport-kpis')) return;
    var sp = tr.sport, y = sd.year;
    var k = [
      ['km', formatNum(sd.ytd.km, 0)], ['runs', formatNum(sd.ytd.runs, 0)],
      ['hours', formatNum(sd.ytd.hours, 0)], ['elev', formatNum(sd.ytd.elev, 0)]
    ];
    $('#sport-kpis').innerHTML = k.map(function (x) {
      return '<div class="card kpi"><p class="kpi-label">' + esc(sp.kpis[x[0]].replace('{year}', y)) + '</p><p class="kpi-value">' + esc(x[1]) + '</p></div>';
    }).join('');
    $('#sport-prs').innerHTML = ['5k', '10k', 'half', 'marathon'].filter(function (id) { return sd.prs && sd.prs[id]; }).map(function (id) {
      return '<div class="pr"><span class="kpi-label">' + esc(sp.prs[id]) + '</span><strong>' + esc(fmtDuration(sd.prs[id])) + '</strong></div>';
    }).join('');
    $('#monthly-title').textContent = sp.monthlyTitle.replace('{year}', y);
    $('#mix-title').textContent = sp.mixTitle.replace('{year}', y);
    var p = sd.updated.split('-');
    $('#sport-updated').textContent = sp.updated.replace('{date}', new Date(+p[0], +p[1] - 1, +p[2]).toLocaleDateString(locale(), { day: 'numeric', month: 'long', year: 'numeric' }));
    if (sd.profile) $('#strava-link').href = sd.profile;
  }
  function loadStrava() {
    if ((!$('#sport-kpis') && !$('#home-sport-stat')) || state.strava) return;
    fetch((window.SITE.baseurl || '') + '/assets/data/strava.json', { cache: 'no-cache' })
      .then(function (r) { return r.json(); })
      .then(function (d) { state.strava = d; renderSport(); renderHomeSport(); renderTables(); if (window.MPCharts) window.MPCharts.renderAll(t(), lang(), state); })
      .catch(function () { var s2 = $('#sport'); if (s2) s2.hidden = true; });
  }

  /* ----------------------------- data tables ----------------------------- */
  function renderTables() {
    var tr = t();
    var defs = {
      competencies: function () {
        return [['', tr.chart.start, tr.chart.today]].concat(D.competencies.map(function (c) { return [tr.competencies[c.id].name, c.start, c.today]; }));
      },
      months: function () {
        return [['', tr.chart.months]].concat(window.MPCharts.monthsRows(tr).map(function (r) { return [r.label, r.months]; }));
      },
      stack: function () {
        return [['', tr.chart.level, '']].concat(D.stack.map(function (s) { return [tr.stack[s.id], s.level + '/5', s.tools]; }));
      },
      deals: function () {
        return [['', 'EUR M']].concat(D.deals.map(function (d) { return [d.label, d.value]; }));
      },
      monthly: function () {
        return [['', 'km']].concat(state.strava ? stravaMonths(state.strava).map(function (m) { return [m.label, m.km]; }) : []);
      },
      mix: function () {
        var sd = state.strava;
        return [['', tr.sport.hours]].concat(sd ? SPORT_ORDER.map(function (id) { return [tr.sport.sports[id], sd.hours_by_sport[id] || 0]; }) : []);
      },
      impact: function () {
        return [['', '', tr.chart.change]].concat(D.impact.map(function (r) { return [tr.impact[r.id], tr.orgShort[r.org], (r.change > 0 ? '+' : '') + r.change + '%']; }));
      }
    };
    $$('details[data-table]').forEach(function (d) {
      var def = defs[d.getAttribute('data-table')];
      if (!def) return;
      var rows = def();
      var old = $('.table-wrap', d); if (old) old.remove();
      var html = '<div class="table-wrap"><table><thead><tr>' + rows[0].map(function (h) { return '<th scope="col">' + esc(h) + '</th>'; }).join('') + '</tr></thead><tbody>' +
        rows.slice(1).map(function (r) { return '<tr>' + r.map(function (c, i) { return i === 0 ? '<th scope="row">' + esc(c) + '</th>' : '<td>' + esc(c) + '</td>'; }).join('') + '</tr>'; }).join('') +
        '</tbody></table></div>';
      d.insertAdjacentHTML('beforeend', html);
    });
  }

  /* ------------------------------- blog ---------------------------------- */
  function filterPosts() {
    var list = $('#post-list');
    if (!list) return;
    var all = $('#show-all-langs').checked;
    var items = $$('.post-item', list);
    var matching = items.filter(function (li) { return li.getAttribute('data-lang') === lang(); });
    var showAll = all || matching.length === 0;
    items.forEach(function (li) { li.hidden = !showAll && li.getAttribute('data-lang') !== lang(); });
    $('#no-posts').hidden = !(matching.length === 0 && items.length > 0 && !all);
  }

  /* ----------------------------- CV report ------------------------------- */
  function buildReport() {
    var tr = t(), c = window.SITE.contacts, rep = tr.report;
    var h = '';
    h += '<header class="r-head"><h1>Mattia Piraccini</h1><p class="r-sub">' + esc(rep.title) + '</p>' +
      '<p class="r-contacts">' + esc(c.email) + ' · ' + esc(c.phone) + ' · linkedin.com/in/mattiapiraccini · ' + esc(tr.exp.facts.baseValue) + '</p></header>';
    h += '<section><h2>' + esc(rep.summary) + '</h2><p>' + esc(tr.hero.lead) + '</p></section>';
    h += '<section><h2>' + esc(rep.kpis) + '</h2><div class="r-kpis">' + kpis().map(function (k) {
      return '<div><span>' + esc(tr.kpi[k.id].label) + '</span><strong>' + esc(k.prefix + formatNum(k.value, k.decimals) + k.suffix) + '</strong></div>';
    }).join('') + '</div></section>';
    h += '<section><h2>' + esc(rep.experience) + '</h2>' + D.jobs.map(function (j) {
      var job = tr.jobs[j.id];
      return '<div class="r-job"><p class="r-meta">' + esc(fmtMonth(j.start) + ' – ' + fmtMonth(j.end) + ' · ' + j.org + ' · ' + j.city) + '</p><h3>' + esc(job.role) + '</h3>' + (job.tags ? '<p class="r-meta">' + esc(job.tags.join(' · ')) + '</p>' : '') + '<ul>' +
        job.bullets.map(bulletHtml).join('') + '</ul></div>';
    }).join('') + '</section>';
    h += '<section class="r-break"><h2>' + esc(rep.cases) + '</h2>' + D.cases.map(function (cc) {
      var cs = tr.cases[cc.id];
      return '<div class="r-case"><p class="r-meta">' + esc(tr.orgShort[cc.org] + ' · ' + cs.tag) + '</p><h3>' + esc(cs.title) + '</h3>' +
        '<p class="r-metrics">' + cc.metrics.map(function (m) { return esc(cs.metrics[m[0]]) + ': <strong>' + esc(lv(m[1])) + '</strong>'; }).join(' · ') + '</p>' +
        '<p><b>' + esc(tr.proj.context) + ':</b> ' + esc(cs.context) + '</p><p><b>' + esc(tr.proj.action) + ':</b> ' + esc(cs.action) + '</p><p><b>' + esc(tr.proj.result) + ':</b> ' + esc(cs.result) + '</p></div>';
    }).join('') + '</section>';
    h += '<section><h2>' + esc(tr.side.title) + '</h2><ul class="r-list">' + tr.side.items.map(function (it) {
      return '<li><b>' + esc(it.title) + '</b> (' + esc(it.when) + ') — ' + esc(it.text) + '</li>';
    }).join('') + '</ul></section>';
    h += '<section><h2>' + esc(rep.competencies) + '</h2><div class="r-bars">' + D.competencies.map(function (cp) {
      return '<div class="r-bar"><span>' + esc(tr.competencies[cp.id].name) + '</span><span class="r-track"><span style="width:' + cp.today + '%"></span></span><b>' + cp.today + '</b></div>';
    }).join('') + '</div></section>';
    h += '<section><h2>' + esc(rep.stack) + '</h2><ul class="r-list">' + D.stack.map(function (s) {
      return '<li><b>' + esc(tr.stack[s.id]) + ' (' + s.level + '/5):</b> ' + esc(s.tools) + '</li>';
    }).join('') + '</ul></section>';
    h += '<section><h2>' + esc(rep.certs) + '</h2><p>' + esc(D.certs.join(' · ')) + '</p></section>';
    h += '<section><h2>' + esc(rep.education) + '</h2><ul class="r-list">' + D.education.map(function (e) {
      return '<li><b>' + esc(tr.education[e.id]) + '</b> — ' + esc(e.school) + ' · ' + esc(e.years) + '</li>';
    }).join('') + '</ul></section>';
    h += '<section><h2>' + esc(rep.languages) + '</h2><p>' + D.languages.map(function (l) {
      return esc(tr.languages[l.id]) + ' (' + esc(l.level === 'Native' ? tr.languages.native : l.level) + ')';
    }).join(' · ') + '</p></section>';
    h += '<section><h2>' + esc(rep.clients) + '</h2><p>' + D.clients.employee.concat(D.clients.advisory).map(function (x) { return esc(x.name); }).join(' · ') + '</p></section>';
    $('#print-report').innerHTML = h;
  }
  function downloadCv() {
    buildReport();
    var prev = document.title;
    document.title = 'Mattia_Piraccini_CV_' + lang().toUpperCase();
    window.print();
    setTimeout(function () { document.title = prev; }, 500);
  }

  /* ------------------------------- reveal -------------------------------- */
  var revealObserver = null;
  function reveal() {
    var els = $$('.reveal:not(.is-visible)');
    if (!('IntersectionObserver' in window)) { els.forEach(function (e) { e.classList.add('is-visible'); }); return; }
    if (!revealObserver) {
      revealObserver = new IntersectionObserver(function (entries) {
        entries.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add('is-visible'); revealObserver.unobserve(e.target); } });
      }, { threshold: 0.08 });
    }
    els.forEach(function (e) { revealObserver.observe(e); });
  }

  /* ------------------------------- render -------------------------------- */
  function renderAll() {
    applyTexts();
    renderHome();
    renderExperience();
    renderProjects();
    renderSide();
    renderSport();
    renderHomeSport();
    renderTables();
    filterPosts();
    reveal();
    if (window.MPCharts) window.MPCharts.renderAll(t(), lang(), state);
    loadStrava();
  }

  function setLang(l) {
    if (LANGS.indexOf(l) === -1) return;
    root.setAttribute('lang', l);
    try { localStorage.setItem('mp-lang', l); } catch (e) { /* private mode */ }
    renderAll();
  }
  function setTheme(th) {
    root.setAttribute('data-theme', th);
    try { localStorage.setItem('mp-theme', th); } catch (e) { /* private mode */ }
    var meta = $('meta[name="theme-color"]'); if (meta) meta.setAttribute('content', th === 'light' ? '#f6f8f7' : '#0b0f0d');
    if (window.MPCharts) window.MPCharts.renderAll(t(), lang(), state);
  }

  /* ----------------------------- view toggle ------------------------------ */
  // Phones: switch to the desktop layout (wider viewport) and back.
  // Larger screens: open a 390 px "app" preview of the current page in a frame,
  // so the real mobile breakpoints and charts are used.
  function isPhone() { return Math.min(screen.width, screen.height) < 768; }
  function viewLabel() {
    var b = $('.view-toggle'); if (!b) return;
    var ui = t().ui, forced = root.getAttribute('data-view') === 'desktop';
    var mode = isPhone() ? (forced ? 'back' : 'desktop') : 'app';
    b.setAttribute('data-mode', mode);
    b.setAttribute('aria-pressed', String(forced || !!$('.view-preview')));
    var label = mode === 'back' ? ui.viewBack : mode === 'desktop' ? ui.viewDesktop : ui.viewApp;
    b.setAttribute('aria-label', label); b.setAttribute('title', label);
    var sl = $('.view-label', b); if (sl) sl.textContent = mode === 'desktop' ? ui.viewShortDesktop : ui.viewShortApp;
  }
  function closePreview() {
    var o = $('.view-preview'); if (!o) return;
    o.remove(); document.body.classList.remove('preview-open'); viewLabel();
    var b = $('.view-toggle'); if (b) b.focus();
  }
  function openPreview() {
    var ui = t().ui, o = document.createElement('div');
    o.className = 'view-preview'; o.setAttribute('role', 'dialog'); o.setAttribute('aria-modal', 'true'); o.setAttribute('aria-label', ui.viewTitle);
    o.innerHTML = '<div class="view-device"><div class="view-bar"><span>' + esc(ui.viewTitle) + '</span>' +
      '<button type="button" class="view-close" aria-label="' + esc(ui.close) + '">×</button></div>' +
      '<iframe title="' + esc(ui.viewTitle) + '" src="' + esc(location.pathname + location.hash) + '"></iframe></div>';
    document.body.appendChild(o); document.body.classList.add('preview-open');
    $('.view-close', o).focus(); viewLabel();
  }
  function toggleView() {
    if (isPhone()) {
      var forced = root.getAttribute('data-view') === 'desktop';
      try { if (forced) localStorage.removeItem('mp-view'); else localStorage.setItem('mp-view', 'desktop'); } catch (e) { /* private mode */ }
      location.replace(location.pathname + location.search + location.hash);
    } else if ($('.view-preview')) closePreview(); else openPreview();
  }
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape') closePreview(); });

  /* ------------------------------- events -------------------------------- */
  document.addEventListener('click', function (e) {
    var b = e.target.closest('[data-lang]');
    if (b && b.tagName === 'BUTTON') { setLang(b.getAttribute('data-lang')); return; }
    if (e.target.closest('.view-toggle')) { toggleView(); return; }
    if (e.target.closest('.view-close') || e.target.classList.contains('view-preview')) { closePreview(); return; }
    if (e.target.closest('.theme-toggle')) { setTheme(root.getAttribute('data-theme') === 'light' ? 'dark' : 'light'); return; }
    if (e.target.closest('.js-download-cv')) { downloadCv(); return; }
    var nt = e.target.closest('.nav-toggle');
    if (nt) { var open = nt.getAttribute('aria-expanded') !== 'true'; nt.setAttribute('aria-expanded', String(open)); document.body.classList.toggle('nav-open', open); return; }
    var s = e.target.closest('[data-series]');
    if (s) {
      state.radarSeries = s.getAttribute('data-series');
      $$('[data-series]').forEach(function (x) { x.setAttribute('aria-pressed', String(x === s)); });
      window.MPCharts.update('chart-radar', t(), lang(), state);
      return;
    }
    var o = e.target.closest('[data-org]');
    if (o) {
      state.impactOrg = o.getAttribute('data-org');
      $$('[data-org]').forEach(function (x) { x.setAttribute('aria-pressed', String(x === o)); });
      window.MPCharts.update('chart-impact', t(), lang(), state);
    }
  });
  document.addEventListener('change', function (e) { if (e.target.id === 'show-all-langs') filterPosts(); });
  window.addEventListener('beforeprint', buildReport);

  window.MPApp = { t: t, lang: lang, state: state, stravaMonths: function (sd) { return stravaMonths(sd); }, SPORT_ORDER: SPORT_ORDER };
  renderAll();
})();
