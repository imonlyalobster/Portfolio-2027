/*
 * Charts (Chart.js). Rebuilt on language/theme change, created lazily when
 * scrolled into view, responsive via CSS-sized containers.
 * Palette validated for CVD/contrast in light and dark mode.
 */
(function () {
  'use strict';

  var PALETTE = {
    light: { start: '#257de0', today: '#008a17', cat: ['#257de0', '#f47230', '#00b894', '#f2a600', '#ee7fac'],
      text: '#191919', muted: '#5f6661', grid: 'rgba(25,25,25,0.10)', surface: '#ffffff' },
    dark: { start: '#338ced', today: '#0aac23', cat: ['#338ced', '#e76624', '#00a888', '#d28e05', '#e24d8b'],
      text: '#efefef', muted: '#a3aba6', grid: 'rgba(239,239,239,0.12)', surface: '#121614' }
  };
  var ORG_SLOT = { zurich: 0, kpmg: 1, ca: 2 };
  var instances = {};
  var pending = [];
  var observer = null;
  var reduceMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  function pal() { return PALETTE[document.documentElement.getAttribute('data-theme') === 'light' ? 'light' : 'dark']; }
  function small() { return window.innerWidth < 600; }
  function alpha(hex, a) {
    var n = parseInt(hex.slice(1), 16);
    return 'rgba(' + (n >> 16) + ',' + ((n >> 8) & 255) + ',' + (n & 255) + ',' + a + ')';
  }
  function fmt(n, lang) { return new Intl.NumberFormat(lang === 'en' ? 'en-GB' : lang, { useGrouping: 'always' }).format(n); }
  /* Multi-line labels on narrow screens so nothing is clipped. */
  function lbl(text, n) { return small() ? wrap(text, n || 14) : text; }

  function baseOptions(p) {
    return {
      responsive: true,
      maintainAspectRatio: false,
      animation: reduceMotion ? false : { duration: 900, easing: 'easeOutQuart' },
      interaction: { mode: 'nearest', intersect: true },
      plugins: {
        legend: { labels: { color: p.text, usePointStyle: true, pointStyle: 'rectRounded', boxWidth: 10, boxHeight: 10, padding: 14,
          font: { size: small() ? 11 : 12 } } },
        tooltip: { backgroundColor: p.surface, titleColor: p.text, bodyColor: p.text, borderColor: p.grid, borderWidth: 1,
          padding: 10, cornerRadius: 8, displayColors: true, boxPadding: 4 }
      }
    };
  }

  /* Draws a text label at the end of each bar (selective direct labels). */
  var valueLabels = {
    id: 'valueLabels',
    afterDatasetsDraw: function (chart, args, opts) {
      if (!opts || !opts.formatter) return;
      var ctx = chart.ctx;
      ctx.save();
      ctx.font = '600 ' + (small() ? 11 : 12) + 'px system-ui, -apple-system, Segoe UI, Roboto, sans-serif';
      ctx.fillStyle = opts.color;
      ctx.textBaseline = 'middle';
      chart.data.datasets.forEach(function (ds, di) {
        var meta = chart.getDatasetMeta(di);
        if (meta.hidden) return;
        meta.data.forEach(function (bar, i) {
          if (ds.data[i] == null) return;
          var text = opts.formatter(ds, i, di);
          if (!text) return;
          ctx.textAlign = 'left';
          ctx.fillText(text, bar.x + 6, bar.y);
        });
      });
      ctx.restore();
    }
  };

  /* Total in the middle of a doughnut. */
  var centerText = {
    id: 'centerText',
    afterDraw: function (chart, args, opts) {
      if (!opts || !opts.value) return;
      var a = chart.chartArea; var ctx = chart.ctx;
      var meta = chart.getDatasetMeta(0);
      if (!meta.data[0]) return;
      var cx = meta.data[0].x, cy = meta.data[0].y;
      ctx.save();
      ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
      ctx.fillStyle = opts.color;
      ctx.font = '700 ' + (small() ? 20 : 26) + 'px system-ui, -apple-system, Segoe UI, Roboto, sans-serif';
      ctx.fillText(opts.value, cx, cy - 8);
      ctx.fillStyle = opts.muted;
      ctx.font = '500 ' + (small() ? 11 : 12) + 'px system-ui, -apple-system, Segoe UI, Roboto, sans-serif';
      ctx.fillText(opts.label, cx, cy + 14);
      ctx.restore();
      void a;
    }
  };

  /* ------------------------------ builders ------------------------------ */
  var builders = {
    'chart-monthly': function (t, lang, state) {
      var sd = state.strava; if (!sd) return null;
      var p = pal(), rows = window.MPApp.stravaMonths(sd);
      var o = baseOptions(p);
      o.plugins.legend.display = false;
      o.plugins.tooltip.callbacks = { label: function (c) { return ' ' + fmt(Math.round(c.raw), lang) + ' km'; } };
      o.scales = {
        x: { grid: { display: false }, ticks: { color: p.text, autoSkip: false, maxRotation: 0, font: { size: small() ? 9 : 12 } }, border: { color: p.grid } },
        y: { beginAtZero: true, grid: { color: p.grid }, ticks: { color: p.muted, callback: function (v) { return v + ' km'; } }, border: { display: false } }
      };
      return { type: 'bar', options: o, data: { labels: rows.map(function (r) { return r.label; }),
        datasets: [{ label: 'km', data: rows.map(function (r) { return r.km; }), backgroundColor: p.today, borderRadius: 4, borderSkipped: 'start', barPercentage: 0.8 }] } };
    },

    'chart-mix': function (t, lang, state) {
      var sd = state.strava; if (!sd) return null;
      var p = pal(), order = window.MPApp.SPORT_ORDER;
      var vals = order.map(function (id) { return sd.hours_by_sport[id] || 0; });
      var total = vals.reduce(function (a, b) { return a + b; }, 0);
      var o = baseOptions(p);
      o.cutout = '62%';
      o.plugins.legend.position = 'bottom';
      o.plugins.centerText = { value: fmt(Math.round(total), lang) + ' h', label: String(sd.year), color: p.text, muted: p.muted };
      o.plugins.tooltip.callbacks = { label: function (c) { return ' ' + c.label + ': ' + fmt(c.raw, lang) + ' h (' + Math.round(c.raw / total * 100) + '%)'; } };
      return { type: 'doughnut', options: o, plugins: [centerText], data: {
        labels: order.map(function (id) { return t.sport.sports[id]; }),
        datasets: [{ data: vals, backgroundColor: p.cat.slice(0, 5), borderColor: p.surface, borderWidth: 2, hoverOffset: 8 }] } };
    },

    'chart-radar': function (t, lang, state) {
      var p = pal(), D = window.SITE_DATA;
      var labels = D.competencies.map(function (c) { return lbl(t.competencies[c.id].name, 11); });
      var o = baseOptions(p);
      o.plugins.legend.position = 'bottom';
      o.plugins.tooltip.callbacks = { label: function (c) { return ' ' + c.dataset.label + ': ' + c.raw + '/100'; } };
      o.scales = { r: { min: 0, max: 100, beginAtZero: true,
        ticks: { stepSize: 20, color: p.muted, backdropColor: 'transparent', font: { size: 10 } },
        grid: { color: p.grid }, angleLines: { color: p.grid },
        pointLabels: { color: p.text, padding: small() ? 4 : 10, font: { size: small() ? 10 : 13, weight: '600' } } } };
      o.plugins.tooltip.callbacks = { title: function (items) { return t.competencies[D.competencies[items[0].dataIndex].id].name; }, label: function (c) { return ' ' + c.dataset.label + ': ' + c.raw + '/100'; } };
      var show = state.radarSeries || 'both';
      return { type: 'radar', options: o, data: { labels: labels, datasets: [
        { label: t.chart.start, data: D.competencies.map(function (c) { return c.start; }), hidden: show === 'today',
          borderColor: p.start, backgroundColor: alpha(p.start, 0.15), borderWidth: 2, pointRadius: 4, pointHoverRadius: 6,
          pointBackgroundColor: p.start, pointBorderColor: p.surface, pointBorderWidth: 2 },
        { label: t.chart.today, data: D.competencies.map(function (c) { return c.today; }), hidden: show === 'start',
          borderColor: p.today, backgroundColor: alpha(p.today, 0.18), borderWidth: 2, pointRadius: 4, pointHoverRadius: 6,
          pointBackgroundColor: p.today, pointBorderColor: p.surface, pointBorderWidth: 2 }
      ] } };
    },

    'chart-growth': function (t) {
      var p = pal(), D = window.SITE_DATA;
      var o = baseOptions(p);
      o.indexAxis = 'y';
      o.layout = { padding: { right: 44 } };
      o.plugins.legend.position = 'bottom';
      o.plugins.tooltip.callbacks = {
        label: function (c) { return ' ' + c.dataset.label + ': ' + c.raw + '/100'; },
        afterBody: function (items) { var c = D.competencies[items[0].dataIndex]; return '+' + (c.today - c.start) + ' ' + t.chart.points; }
      };
      o.plugins.valueLabels = { color: p.text, formatter: function (ds, i, di) {
        if (di !== 1) return '';
        var c = D.competencies[i]; return '+' + (c.today - c.start);
      } };
      o.scales = {
        x: { min: 0, max: 100, grid: { color: p.grid }, ticks: { color: p.muted, stepSize: 20 }, border: { display: false } },
        y: { grid: { display: false }, ticks: { color: p.text, autoSkip: false, font: { size: small() ? 10 : 12 } }, border: { color: p.grid } }
      };
      return { type: 'bar', options: o, plugins: [valueLabels], data: {
        labels: D.competencies.map(function (c) { return lbl(t.competencies[c.id].name, 16); }),
        datasets: [
          { label: t.chart.start, data: D.competencies.map(function (c) { return c.start; }), backgroundColor: p.start,
            borderRadius: 4, borderSkipped: 'start', barPercentage: 0.9, categoryPercentage: 0.72, borderColor: p.surface, borderWidth: { right: 2 } },
          { label: t.chart.today, data: D.competencies.map(function (c) { return c.today; }), backgroundColor: p.today,
            borderRadius: 4, borderSkipped: 'start', barPercentage: 0.9, categoryPercentage: 0.72, borderColor: p.surface, borderWidth: { right: 2 } }
        ] } };
    },

    'chart-months': function (t, lang) {
      var p = pal(), D = window.SITE_DATA;
      var rows = monthsRows(t);
      var total = rows.reduce(function (s, r) { return s + r.months; }, 0);
      var o = baseOptions(p);
      o.cutout = '62%';
      o.plugins.legend.position = 'bottom';
      o.plugins.centerText = { value: fmt(total, lang), label: t.ui.months, color: p.text, muted: p.muted };
      o.plugins.tooltip.callbacks = { label: function (c) {
        return ' ' + c.label + ': ' + c.raw + ' ' + t.ui.months + ' (' + Math.round(c.raw / total * 100) + '%)'; } };
      void D;
      return { type: 'doughnut', options: o, plugins: [centerText], data: {
        labels: rows.map(function (r) { return r.label; }),
        datasets: [{ data: rows.map(function (r) { return r.months; }),
          backgroundColor: rows.map(function (r) { return p.cat[ORG_SLOT[r.id]]; }),
          borderColor: p.surface, borderWidth: 2, hoverOffset: 8 }] } };
    },

    'chart-stack': function (t) {
      var p = pal(), D = window.SITE_DATA;
      var o = baseOptions(p);
      o.indexAxis = 'y';
      o.layout = { padding: { right: 36 } };
      o.plugins.legend.display = false;
      o.plugins.valueLabels = { color: p.text, formatter: function (ds, i) { return D.stack[i].level + '/5'; } };
      o.plugins.tooltip.callbacks = {
        label: function (c) { return ' ' + t.chart.level + ': ' + c.raw + '/5'; },
        afterLabel: function (c) { return wrap(D.stack[c.dataIndex].tools, 42); }
      };
      o.scales = {
        x: { min: 0, max: 5, grid: { color: p.grid }, ticks: { color: p.muted, stepSize: 1 }, border: { display: false } },
        y: { grid: { display: false }, ticks: { color: p.text, autoSkip: false, font: { size: small() ? 10 : 12 } }, border: { color: p.grid } }
      };
      return { type: 'bar', options: o, plugins: [valueLabels], data: {
        labels: D.stack.map(function (s) { return lbl(t.stack[s.id], 14); }),
        datasets: [{ label: t.chart.level, data: D.stack.map(function (s) { return s.level; }), backgroundColor: p.today,
          borderRadius: 4, borderSkipped: 'start', barPercentage: 0.7 }] } };
    },

    'chart-deals': function (t, lang) {
      var p = pal(), D = window.SITE_DATA;
      var total = D.deals.reduce(function (s, d) { return s + d.value; }, 0);
      var o = baseOptions(p);
      o.cutout = '62%';
      o.plugins.legend.position = 'bottom';
      o.plugins.centerText = { value: 'EUR ' + fmt(total, lang) + ' M', label: t.chart.total, color: p.text, muted: p.muted };
      o.plugins.tooltip.callbacks = { label: function (c) { return ' EUR ' + fmt(c.raw, lang) + 'M (' + Math.round(c.raw / total * 100) + '%)'; } };
      return { type: 'doughnut', options: o, plugins: [centerText], data: {
        labels: D.deals.map(function (d) { return d.label; }),
        datasets: [{ data: D.deals.map(function (d) { return d.value; }), backgroundColor: [p.cat[0], p.cat[1]],
          borderColor: p.surface, borderWidth: 2, hoverOffset: 8 }] } };
    },

    'chart-impact': function (t, lang, state) {
      var p = pal(), D = window.SITE_DATA;
      var filter = state.impactOrg || 'all';
      var rows = D.impact.filter(function (r) { return filter === 'all' || r.org === filter; });
      var orgs = ['zurich', 'kpmg', 'ca'];
      var o = baseOptions(p);
      o.indexAxis = 'y';
      o.layout = { padding: { right: 48 } };
      o.plugins.legend.position = 'bottom';
      o.plugins.legend.display = filter === 'all';
      o.plugins.valueLabels = { color: p.text, formatter: function (ds, i) {
        var r = rows[i]; return (r.change > 0 ? '+' : '−') + Math.abs(r.change) + '%'; } };
      o.plugins.tooltip.callbacks = { label: function (c) {
        var r = rows[c.dataIndex]; return ' ' + t.orgShort[r.org] + ': ' + (r.change > 0 ? '+' : '−') + Math.abs(r.change) + '%'; } };
      o.scales = {
        x: { stacked: true, min: 0, max: 80, grid: { color: p.grid }, ticks: { color: p.muted, stepSize: small() ? 20 : 10, maxRotation: 0, callback: function (v) { return v + '%'; } }, border: { display: false } },
        y: { stacked: true, grid: { display: false }, ticks: { color: p.text, autoSkip: false, font: { size: small() ? 10 : 12 } }, border: { color: p.grid } }
      };
      return { type: 'bar', options: o, plugins: [valueLabels], data: {
        labels: rows.map(function (r) { return lbl(t.impact[r.id], 15); }),
        datasets: orgs.map(function (org) {
          return { label: t.orgShort[org], backgroundColor: p.cat[ORG_SLOT[org]], borderRadius: 4, borderSkipped: 'start', barPercentage: 0.72,
            data: rows.map(function (r) { return r.org === org ? Math.abs(r.change) : null; }) };
        }) } };
    }
  };

  function wrap(text, n) {
    var out = [], line = '';
    text.split(' ').forEach(function (w) {
      if ((line + ' ' + w).trim().length > n) { out.push(line.trim()); line = w; } else { line += ' ' + w; }
    });
    if (line.trim()) out.push(line.trim());
    return out;
  }

  function monthsBetween(start, end) {
    var s = start.split('-').map(Number);
    var e;
    if (end) { e = end.split('-').map(Number); } else { var now = new Date(); e = [now.getFullYear(), now.getMonth() + 1]; }
    return (e[0] - s[0]) * 12 + (e[1] - s[1]) + 1;
  }
  function monthsRows(t) {
    return window.SITE_DATA.jobs.slice().reverse().map(function (j) {
      return { id: j.id, label: t.orgShort[j.id], months: monthsBetween(j.start, j.end) };
    });
  }

  /* ------------------------------ lifecycle ----------------------------- */
  function create(id, t, lang, state) {
    var el = document.getElementById(id);
    if (!el || !window.Chart) return;
    if (instances[id]) { instances[id].destroy(); }
    var cfg = builders[id](t, lang, state);
    if (!cfg) { delete instances[id]; return; }
    instances[id] = new window.Chart(el, cfg);
  }

  function renderAll(t, lang, state) {
    if (!window.Chart) return;
    window.Chart.defaults.font.family = 'system-ui, -apple-system, "Segoe UI", Roboto, "Helvetica Neue", Arial, sans-serif';
    Object.keys(builders).forEach(function (id) {
      var el = document.getElementById(id);
      if (!el) return;
      if (instances[id] || !('IntersectionObserver' in window)) { create(id, t, lang, state); return; }
      if (pending.indexOf(id) === -1) pending.push(id);
    });
    if (!pending.length) return;
    if (observer) observer.disconnect();
    observer = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (!e.isIntersecting) return;
        var id = e.target.id;
        observer.unobserve(e.target);
        pending = pending.filter(function (x) { return x !== id; });
        create(id, window.MPApp.t(), window.MPApp.lang(), window.MPApp.state);
      });
    }, { rootMargin: '0px 0px -10% 0px', threshold: 0.15 });
    pending.forEach(function (id) { observer.observe(document.getElementById(id)); });
  }

  function update(id, t, lang, state) { if (instances[id]) create(id, t, lang, state); }

  /* Re-create on breakpoint change so font sizes and paddings follow the width. */
  var lastSmall = small();
  window.addEventListener('resize', function () {
    if (small() !== lastSmall) {
      lastSmall = small();
      Object.keys(instances).forEach(function (id) { create(id, window.MPApp.t(), window.MPApp.lang(), window.MPApp.state); });
    }
  });

  window.MPCharts = { renderAll: renderAll, update: update, monthsRows: monthsRows };
})();
