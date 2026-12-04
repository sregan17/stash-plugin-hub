(function () {
  'use strict';

  var api = window.PluginApi;
  if (!api || !api.React || !api.register || !api.patch) {
    console.error('[Stash Plugin Hub] PluginApi is unavailable.');
    return;
  }

  var React = api.React;
  var h = React.createElement;
  var Router = api.libraries.ReactRouterDOM;
  var Bootstrap = api.libraries.Bootstrap;
  var ROUTE = '/plugins/stash-plugin-hub';
  var MAX_LOGS = 500;
  var logs = [];
  var listeners = new Set();
  var sequence = 0;

  function safeText(value) {
    if (value instanceof Error) return value.stack || value.message || String(value);
    if (typeof value === 'string') return value;
    try { return JSON.stringify(value); } catch (_) { return String(value); }
  }

  function emit(level, source, message, details) {
    var item = {
      id: ++sequence,
      timestamp: new Date().toISOString(),
      level: level,
      source: source,
      message: safeText(message),
      details: details == null ? '' : safeText(details),
      path: window.location.pathname + window.location.search
    };
    logs.unshift(item);
    if (logs.length > MAX_LOGS) logs.length = MAX_LOGS;
    listeners.forEach(function (listener) { listener(logs.slice()); });
  }

  window.addEventListener('error', function (event) {
    emit('error', 'window.error', event.message || 'Unknown browser error', event.error || (event.filename ? event.filename + ':' + event.lineno + ':' + event.colno : ''));
  }, true);

  window.addEventListener('unhandledrejection', function (event) {
    emit('error', 'unhandledrejection', 'Unhandled promise rejection', event.reason);
  });

  if (api.Event && typeof api.Event.addEventListener === 'function') {
    api.Event.addEventListener('stash:location', function (event) {
      var location = event && event.detail && event.detail.data && event.detail.data.location;
      emit('info', 'stash:location', 'Navigation', location ? location.pathname + (location.search || '') : window.location.pathname);
    });
  }

  emit('info', 'StashPluginHub', 'Plugin loaded', 'Version 1.0.0');

  function useLogs() {
    var state = React.useState(logs.slice());
    React.useEffect(function () {
      var listener = function (next) { state[1](next); };
      listeners.add(listener);
      return function () { listeners.delete(listener); };
    }, []);
    return state[0];
  }

  function capability(name, value) {
    return h('div', { className: 'sph-card', key: name },
      h('strong', null, name),
      h('span', { className: value ? 'sph-ok' : 'sph-bad' }, value ? 'Ready' : 'Unavailable')
    );
  }

  function downloadReport(items) {
    var report = {
      generatedAt: new Date().toISOString(),
      pluginVersion: '1.0.0',
      location: window.location.href,
      userAgent: navigator.userAgent,
      capabilities: {
        pluginApi: !!window.PluginApi,
        react: !!api.React,
        routeRegistration: !!(api.register && api.register.route),
        patching: !!api.patch,
        eventBus: !!api.Event
      },
      logs: items
    };
    var blob = new Blob([JSON.stringify(report, null, 2)], { type: 'application/json' });
    var url = URL.createObjectURL(blob);
    var link = document.createElement('a');
    link.href = url;
    link.download = 'stash-plugin-hub-diagnostics.json';
    document.body.appendChild(link);
    link.click();
    link.remove();
    setTimeout(function () { URL.revokeObjectURL(url); }, 1000);
  }

  function HubPage() {
    var items = useLogs();
    var filterState = React.useState('');
    var levelState = React.useState('all');
    var filter = filterState[0].toLowerCase();
    var level = levelState[0];
    var visible = items.filter(function (item) {
      var matchesLevel = level === 'all' || item.level === level;
      var haystack = (item.source + ' ' + item.message + ' ' + item.details + ' ' + item.path).toLowerCase();
      return matchesLevel && (!filter || haystack.indexOf(filter) !== -1);
    });

    function clearLogs() {
      logs = [];
      listeners.forEach(function (listener) { listener([]); });
      emit('info', 'StashPluginHub', 'Logs cleared');
    }

    function copyVisible() {
      var text = JSON.stringify(visible, null, 2);
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(text).then(function () { emit('info', 'StashPluginHub', 'Visible logs copied'); }).catch(function (error) { emit('error', 'clipboard', 'Copy failed', error); });
      } else {
        emit('warning', 'clipboard', 'Clipboard API unavailable');
      }
    }

    return h('main', { className: 'sph-page' },
      h('div', { className: 'sph-header' },
        h('div', null, h('h2', { className: 'sph-title' }, 'Stash Plugin Hub'), h('div', { className: 'sph-count' }, visible.length + ' of ' + items.length + ' events shown')),
        h('div', { className: 'sph-toolbar' },
          h(Bootstrap.Button, { variant: 'secondary', onClick: copyVisible }, 'Copy visible'),
          h(Bootstrap.Button, { variant: 'secondary', onClick: function () { downloadReport(items); } }, 'Download JSON'),
          h(Bootstrap.Button, { variant: 'danger', onClick: clearLogs }, 'Clear')
        )
      ),
      h('div', { className: 'sph-status-grid' },
        capability('Plugin API', !!window.PluginApi),
        capability('Route registration', !!(api.register && api.register.route)),
        capability('UI patching', !!api.patch),
        capability('Stash event bus', !!api.Event)
      ),
      h('div', { className: 'sph-toolbar' },
        h('label', null, 'Search ', h('input', { className: 'form-control sph-filter', type: 'search', value: filterState[0], onChange: function (event) { filterState[1](event.target.value); }, placeholder: 'Message, source or page' })),
        h('label', null, 'Level ', h('select', { className: 'form-control', value: level, onChange: function (event) { levelState[1](event.target.value); } },
          h('option', { value: 'all' }, 'All'), h('option', { value: 'error' }, 'Errors'), h('option', { value: 'warning' }, 'Warnings'), h('option', { value: 'info' }, 'Information')
        ))
      ),
      h('section', { className: 'sph-log-list', 'aria-live': 'polite' },
        visible.length ? visible.map(function (item) {
          return h('article', { className: 'sph-log sph-level-' + item.level, key: item.id },
            h('div', { className: 'sph-log-meta' }, h('span', null, item.level.toUpperCase() + ' · ' + item.source), h('time', null, item.timestamp)),
            h('div', null, item.message),
            item.details ? h('div', null, item.details) : null,
            h('div', { className: 'sph-count' }, item.path)
          );
        }) : h('div', { className: 'sph-empty' }, 'No matching events.')
      )
    );
  }

  api.register.route(ROUTE, HubPage);

  api.patch.before('MainNavBar.UtilityItems', function (props) {
    return [{ children: h(React.Fragment, null,
      props.children,
      h(Router.NavLink, { className: 'nav-utility', exact: true, to: ROUTE, title: 'Stash Plugin Hub' },
        h(Bootstrap.Button, { className: 'minimal d-flex align-items-center h-100 sph-nav-button', title: 'Stash Plugin Hub', 'aria-label': 'Open Stash Plugin Hub' }, '🔌')
      )
    ) }];
  });
})();
