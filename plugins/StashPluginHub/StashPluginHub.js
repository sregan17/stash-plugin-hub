(function () {
  'use strict';
  var api = window.PluginApi;
  if (!api || !api.React || !api.register) { console.error('[Stash Plugin Hub] PluginApi unavailable'); return; }
  var R = api.React, h = R.createElement, Router = api.libraries.ReactRouterDOM, B = api.libraries.Bootstrap, ROUTE = '/plugins/stash-plugin-hub';

  function gql(query, variables) {
    return fetch('/graphql', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ query: query, variables: variables || {} }) })
      .then(function (r) { if (!r.ok) throw new Error('GraphQL HTTP ' + r.status); return r.json(); })
      .then(function (p) { if (p.errors && p.errors.length) throw new Error(p.errors.map(function (e) { return e.message; }).join('; ')); return p.data || {}; });
  }
  function canon(v) { return String(v || '').trim().toLowerCase().replace(/[_-]+/g, ' ').replace(/[^\p{L}\p{N}\s]/gu, ' ').replace(/\s+/g, ' ').trim(); }
  function folderName(v) { return String(v || '').replace(/\\/g, '/').replace(/\/$/, '').split('/').pop().trim(); }
  function uniq(v) { return Array.from(new Set(v.filter(Boolean))); }

  var URL_TYPES = {
    gevi: { label: 'GEVI', example: 'https://<scrubbed-url-domain>/performer/%E2%80%A6', match: /gayeroticvideoindex\.com\/performer\//i },
    iafd: { label: 'IAFD', example: 'https://<scrubbed-url-domain>/person.rme/perfid=%E2%80%A6', match: /iafd\.com\/person\.rme/i },
    manyvids: { label: 'ManyVids', example: 'https://<scrubbed-url-domain>/Profile/%E2%80%A6', match: /manyvids\.com\/Profile\//i }
  };

  function Hub() {
    var libs = R.useState([]), lib = R.useState(''), rows = R.useState([]), status = R.useState('Loading Stash libraries...'), busy = R.useState(false), progress = R.useState(0), logs = R.useState([]), selected = R.useState({});
    var concurrency = R.useState(4), enabledSources = R.useState({ gevi: true, iafd: true, manyvids: true });
    function log(x) { logs[1](function (old) { return [new Date().toLocaleTimeString() + '  ' + x].concat(old).slice(0, 500); }); }

    R.useEffect(function () {
      gql('query{configuration{general{stashes{path excludeVideo excludeImage}}}}').then(function (d) {
        var a = (d.configuration && d.configuration.general && d.configuration.general.stashes) || [];
        libs[1](a); if (a[0]) lib[1](a[0].path);
        status[1](a.length ? 'Choose a library, then scan first-level folders.' : 'No Stash libraries were returned.');
      }).catch(function (e) { status[1]('Library load failed: ' + e.message); });
    }, []);

    function scan() {
      if (!lib[0] || busy[0]) return;
      busy[1](true); progress[1](5); status[1]('Reading first-level folders and existing performers...'); logs[1]([]);
      Promise.all([
        gql('query($path:String!){directory(path:$path){directories}}', { path: lib[0] }),
        gql('query{findPerformers(filter:{per_page:-1,sort:"name",direction:ASC}){performers{id name alias_list urls gender}}}'),
        gql('query{listScrapers(types:[PERFORMER]){id name}}')
      ]).then(function (all) {
        var dirs = (all[0].directory && all[0].directory.directories) || [], performers = (all[1].findPerformers && all[1].findPerformers.performers) || [], scrapers = all[2].listScrapers || [];
        var map = {};
        performers.forEach(function (p) { [p.name].concat(p.alias_list || []).forEach(function (n) { var k = canon(n); if (k) { map[k] = map[k] || []; map[k].push(p); } }); });
        var out = uniq(dirs.map(function (d) { return folderName(typeof d === 'string' ? d : (d.path || d.name)); })).sort(function (a, b) { return a.localeCompare(b); }).map(function (name) {
          var m = map[canon(name)] || [];
          return { folder: name, performer: m.length === 1 ? m[0] : null, state: m.length === 0 ? 'Missing performer' : m.length === 1 ? 'Existing performer' : 'Ambiguous match', detail: m.length > 1 ? m.length + ' matching performers' : '', urls: m.length === 1 ? (m[0].urls || []) : [], scrapers: scrapers };
        });
        rows[1](out); var sel = {}; out.forEach(function (x, i) { if (x.state !== 'Ambiguous match') sel[i] = true; }); selected[1](sel);
        progress[1](100); status[1]('Scan complete: ' + out.length + ' folders; ' + out.filter(function (x) { return x.state === 'Missing performer'; }).length + ' missing performers.');
        log('Installed performer scrapers: ' + (scrapers.map(function (s) { return s.name; }).join(', ') || 'none'));
      }).catch(function (e) { status[1]('Scan failed: ' + e.message); log('ERROR ' + e.message); }).finally(function () { busy[1](false); });
    }

    function scraperSources(list) {
      var found = {};
      (list || []).forEach(function (s) {
        var key = canon(s.id) + ' ' + canon(s.name);
        Object.keys(URL_TYPES).forEach(function (wanted) { if (enabledSources[0][wanted] && key.indexOf(wanted) >= 0) found[wanted] = { scraper_id: s.id }; });
      });
      return found;
    }

    async function scrapeUrls(name, sources) {
      var urls = [], used = [];
      await Promise.all(Object.keys(sources).map(async function (key) {
        try {
          var d = await gql('query($source:ScraperSourceInput!,$input:ScrapeSinglePerformerInput!){scrapeSinglePerformer(source:$source,input:$input){name aliases urls}}', { source: sources[key], input: { query: name } });
          var exact = (d.scrapeSinglePerformer || []).filter(function (x) { return [x.name].concat(x.aliases || []).some(function (n) { return canon(n) === canon(name); }); });
          var got = uniq(exact.flatMap(function (x) { return x.urls || []; })).filter(function (url) { return URL_TYPES[key].match.test(url); });
          if (got.length) { urls = urls.concat(got); used.push(URL_TYPES[key].label); }
        } catch (e) { log(name + ' ' + URL_TYPES[key].label + ' scraper error: ' + e.message); }
      }));
      return { urls: uniq(urls), used: used };
    }

    async function run() {
      if (busy[0]) return;
      var work = rows[0].map(function (x, i) { return { row: x, index: i }; }).filter(function (x) { return selected[0][x.index] && x.row.state !== 'Ambiguous match'; });
      if (!work.length) { status[1]('Select at least one non-ambiguous row.'); return; }
      if (!Object.keys(enabledSources[0]).some(function (k) { return enabledSources[0][k]; })) { status[1]('Select at least one metadata URL type.'); return; }
      busy[1](true); progress[1](0);
      var current = rows[0].slice(), created = 0, updated = 0, failed = 0, completed = 0;
      try { await gql('mutation($input:BackupDatabaseInput!){backupDatabase(input:$input)}', { input: { download: false, includeBlobs: false } }); log('Stash database backup requested successfully.'); }
      catch (e) { busy[1](false); status[1]('Stopped: database backup failed: ' + e.message); log('ERROR backup failed: ' + e.message); return; }
      var sources = scraperSources((rows[0][0] && rows[0][0].scrapers) || []);
      if (!Object.keys(sources).length) log('WARNING: none of the selected performer scrapers were detected.');

      async function processItem(item) {
        var row = current[item.index];
        try {
          var performer = row.performer;
          if (!performer) {
            var c = await gql('mutation($input:PerformerCreateInput!){performerCreate(input:$input){id name alias_list urls gender}}', { input: { name: row.folder, gender: 'MALE' } });
            performer = c.performerCreate; created++; row.state = 'Created'; log('Created performer: ' + row.folder);
          }
          var found = await scrapeUrls(row.folder, sources), combined = uniq((performer.urls || []).concat(found.urls));
          if (combined.length > (performer.urls || []).length) {
            var u = await gql('mutation($input:PerformerUpdateInput!){performerUpdate(input:$input){id name urls}}', { input: { id: performer.id, urls: combined } });
            performer = Object.assign({}, performer, u.performerUpdate); updated++; row.state = row.state === 'Created' ? 'Created + URLs added' : 'URLs added'; log(row.folder + ': added verified URLs from ' + found.used.join(', '));
          } else if (row.state === 'Created') row.detail = 'Created; no exact valid metadata URL match';
          else row.state = 'No new URLs';
          row.performer = performer; row.urls = performer.urls || combined; row.detail = row.detail || ('Sources: ' + (found.used.join(', ') || 'none'));
        } catch (e) { failed++; row.state = 'Failed'; row.detail = e.message; log('ERROR ' + row.folder + ': ' + e.message); }
        current[item.index] = row; completed++; rows[1](current.slice()); progress[1](Math.round(completed / work.length * 100)); status[1]('Processing ' + completed + '/' + work.length + ' using ' + Math.min(concurrency[0], work.length) + ' threads');
      }

      var next = 0;
      async function worker() { while (next < work.length) { var item = work[next++]; await processItem(item); } }
      var count = Math.max(1, Math.min(12, Number(concurrency[0]) || 1, work.length));
      await Promise.all(Array.from({ length: count }, function () { return worker(); }));
      progress[1](100); status[1]('Complete: ' + created + ' performers created; ' + updated + ' performers updated with URLs; ' + failed + ' failed.'); busy[1](false);
    }

    function toggle(i) { selected[1](function (old) { var n = Object.assign({}, old); n[i] = !n[i]; return n; }); }
    function toggleSource(key) { enabledSources[1](function (old) { var n = Object.assign({}, old); n[key] = !n[key]; return n; }); }

    return h('main', { className: 'sph-page' },
      h('div', { className: 'sph-header' }, h('div', null, h('h2', { className: 'sph-title' }, 'Stash Plugin Hub'), h('div', { className: 'sph-muted' }, 'Create performers from folders and add verified metadata URLs'))),
      h('section', { className: 'sph-card' },
        h('strong', null, 'Metadata URL types'),
        h('div', { className: 'sph-muted' }, 'Select the profile URL types to find. Only exact performer matches with URLs in these formats are accepted.'),
        Object.keys(URL_TYPES).map(function (key) { var t = URL_TYPES[key]; return h('label', { key: key, style: { display: 'block', marginTop: '0.5rem' } }, h('input', { type: 'checkbox', checked: !!enabledSources[0][key], disabled: busy[0], onChange: function () { toggleSource(key); } }), ' ', h('strong', null, t.label), ' — ', t.example); })
      ),
      h('section', { className: 'sph-card' },
        h('div', { className: 'sph-toolbar' },
          h('label', { className: 'sph-grow' }, 'Stash library ', h('select', { className: 'form-control', value: lib[0], disabled: busy[0], onChange: function (e) { lib[1](e.target.value); } }, libs[0].map(function (x) { return h('option', { key: x.path, value: x.path }, x.path); }))),
          h('label', null, 'Threads ', h('select', { className: 'form-control', value: concurrency[0], disabled: busy[0], onChange: function (e) { concurrency[1](Number(e.target.value)); } }, [1, 2, 4, 6, 8, 12].map(function (n) { return h('option', { key: n, value: n }, n); }))),
          h(B.Button, { onClick: scan, disabled: busy[0] || !lib[0] }, 'SCAN FOLDERS'),
          h(B.Button, { variant: 'primary', onClick: run, disabled: busy[0] || !rows[0].length }, 'CREATE SELECTED + ADD URLS')
        ),
        h('div', { className: 'sph-status', 'aria-live': 'polite' }, status[0]), h('progress', { className: 'sph-progress', max: 100, value: progress[0] })
      ),
      h('div', { className: 'sph-table-wrap' }, h('table', { className: 'sph-table' }, h('thead', null, h('tr', null, h('th', null, 'Use'), h('th', null, 'Folder / performer'), h('th', null, 'Status'), h('th', null, 'URLs'), h('th', null, 'Detail'))), h('tbody', null, rows[0].map(function (x, i) { return h('tr', { key: x.folder }, h('td', null, h('input', { type: 'checkbox', checked: !!selected[0][i], disabled: busy[0] || x.state === 'Ambiguous match', onChange: function () { toggle(i); }, 'aria-label': 'Select ' + x.folder })), h('td', null, x.folder), h('td', { className: x.state === 'Failed' ? 'sph-bad' : x.state === 'Ambiguous match' ? 'sph-warn' : 'sph-ok' }, x.state), h('td', null, (x.urls || []).map(function (u) { return h('div', { key: u }, h('a', { href: u, target: '_blank', rel: 'noreferrer' }, u)); })), h('td', null, x.detail)); })))),
      h('section', { className: 'sph-card' }, h('strong', null, 'Activity'), h('div', { className: 'sph-log' }, logs[0].join('\n')))
    );
  }

  api.register.route(ROUTE, Hub);
  api.patch.before('MainNavBar.UtilityItems', function (props) { return [{ children: h(R.Fragment, null, props.children, h(Router.NavLink, { className: 'nav-utility', exact: true, to: ROUTE, title: 'Stash Plugin Hub' }, h(B.Button, { className: 'minimal d-flex align-items-center h-100', title: 'Stash Plugin Hub', 'aria-label': 'Open Stash Plugin Hub' }, '🔌'))) }]; });
})();
