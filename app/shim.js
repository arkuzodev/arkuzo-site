// Stands in for the Windows program: the page around this frame answers instead (app.js).
(function () {
  'use strict';
  var keep = {}, port = new EventTarget(), host = parent !== window && parent.arkuzoHost;
  // Nothing is stored in the visitor's browser and no other server is asked.
  Object.defineProperty(window, 'localStorage', { value: {
    getItem: function (k) { return k in keep ? keep[k] : null; },
    setItem: function (k, v) { keep[k] = String(v); },
    removeItem: function (k) { delete keep[k]; }
  } });

  var real = window.fetch.bind(window);
  function hours(from, n) { return Array.from({ length: n }, function (_, i) { return (from + i) % 24; }); }
  function forecast(unix) {
    var midnight = new Date().setHours(0, 0, 0, 0) / 1000, next = hours(new Date().getHours(), 12);
    function warm(h) { return Math.round(15 + 7 * Math.sin((h - 9) / 24 * 2 * Math.PI)); }
    function day(h) { return h > 6 && h < 19 ? 1 : 0; }
    return {
      current: { temperature_2m: warm(next[0]), apparent_temperature: warm(next[0]) - 1, relative_humidity_2m: 52, weather_code: 1, cloud_cover: 30, wind_speed_10m: 12, is_day: day(next[0]) },
      daily: { sunrise: [unix ? midnight + 25200 : ''], sunset: [unix ? midnight + 68400 : ''], temperature_2m_max: [22], temperature_2m_min: [8] },
      hourly: { time: next.map(function (h) { return '2026-01-01T' + String(h).padStart(2, '0') + ':00'; }), temperature_2m: next.map(warm),
        precipitation_probability: [0, 0, 5, 10, 20, 45, 60, 30, 10, 0, 0, 0], weather_code: [1, 1, 2, 2, 3, 61, 80, 3, 2, 1, 1, 0], is_day: next.map(day) }
    };
  }
  window.fetch = function (input, init) {
    var url = new URL(input.url || input, location.href);
    if (url.origin === location.origin || !/^http/.test(url.protocol)) return real(input, init);
    var answer = /open-meteo/.test(url.host) ? forecast(/unixtime/.test(url.search)) : /ipwho|geojs/.test(url.host) ? { latitude: 52.52, longitude: 13.41, city: 'Berlin' } : null;
    return answer ? Promise.resolve(new Response(JSON.stringify(answer))) : Promise.reject(new TypeError('Not available in the preview'));
  };

  if (!host) return;
  port.postMessage = function (m) { host(window, m); };
  port.postMessageWithAdditionalObjects = port.postMessage;
  Object.defineProperty(window, 'chrome', { value: { webview: port } });
  window.arkuzoTell = function (data) { port.dispatchEvent(new MessageEvent('message', { data: structuredClone(data) })); };
})();
