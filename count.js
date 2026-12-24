/* Counts visits and download clicks with PostHog, without cookies.
   Off until KEY is filled in: with no key this file does nothing and contacts nobody.
   The key starts with phc_ and is meant to be public. Before it goes in, /privacy/ has to name PostHog (it does in this change). */
(function () {
  'use strict';
  var KEY = '';
  var API = 'https://us.i.posthog.com', LIB = 'https://us-assets.i.posthog.com/static/array.js';
  if (!KEY || location.hostname !== 'miyagi.study') return;

  // Everything an event may carry. Anything PostHog adds that isn't listed is dropped before it's sent.
  var ALLOWED = ['token', 'distinct_id', '$device_id', '$session_id', '$window_id', '$pageview_id', '$insert_id', '$time', '$lib', '$lib_version',
    '$process_person_profile', '$cookieless_mode', '$current_url', '$host', '$pathname', '$referrer', '$referring_domain',
    'utm_source', 'utm_medium', 'utm_campaign', 'utm_content', 'utm_term', '$browser', '$os', '$device_type', 'page'];
  // Addresses go without what follows ? or #, so nothing in a link can slip through.
  function bare(u) { return typeof u === 'string' ? u.split(/[?#]/)[0] : u; }
  function clean(ev) {
    if (!ev || (ev.event !== '$pageview' && ev.event !== 'download_clicked')) return null;
    var from = ev.properties || {}, to = {};
    ALLOWED.forEach(function (k) { if (from[k] != null) to[k] = from[k]; });
    to.$current_url = bare(to.$current_url);
    to.$referrer = bare(to.$referrer);
    ev.properties = to;
    delete ev.$set; delete ev.$set_once;
    return ev;
  }

  // PostHog's library picks its settings up from this queue when it loads. If an ad blocker stops it, nothing else happens.
  var ph = window.posthog = [];
  ph.__SV = 1;
  ph.capture = function () { ph.push(['capture'].concat([].slice.call(arguments))); };
  ph._i = [[KEY, {
    api_host: API,
    persistence: 'memory',
    person_profiles: 'never',
    autocapture: false,
    disable_session_recording: true,
    capture_pageview: true,
    capture_pageleave: false,
    capture_heatmaps: false,
    capture_dead_clicks: false,
    capture_performance: false,
    capture_exceptions: false,
    rageclick: false,
    disable_surveys: true,
    advanced_disable_flags: true,
    disable_external_dependency_loading: true,
    before_send: clean
  }, undefined]];
  var s = document.createElement('script');
  s.async = true; s.crossOrigin = 'anonymous'; s.src = LIB;
  document.head.appendChild(s);

  document.addEventListener('click', function (e) {
    if (!e.target.closest || !e.target.closest('[data-dl]')) return;
    try { window.posthog.capture('download_clicked', { page: location.pathname }, { transport: 'sendBeacon' }); } catch (err) { /* never get in the way of the download */ }
  }, true);
})();
