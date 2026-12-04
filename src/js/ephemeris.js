// Astronomy helpers: apparent solar longitude (Meeus, low precision ~0.01°) → exact 24 solar terms (절기)
// and the real sun sign. All instants are plain numbers: milliseconds since the Unix epoch (UTC).
// Korean Standard Time (UTC+9) is used for "clock time" inputs.
(function () {
  var RAD = Math.PI / 180;
  var KST = 9 * 3600000;
  var DAY = 86400000;

  function jdFromMs(ms) { return ms / DAY + 2440587.5; }
  function msFromJd(jd) { return (jd - 2440587.5) * DAY; }
  function mod360(x) { return ((x % 360) + 360) % 360; }

  // Apparent geocentric longitude of the Sun in degrees [0, 360).
  function sunLonJd(jd) {
    var T = (jd - 2451545) / 36525;
    var L0 = 280.46646 + 36000.76983 * T + 0.0003032 * T * T;
    var M = (357.52911 + 35999.05029 * T - 0.0001537 * T * T) * RAD;
    var C = (1.914602 - 0.004817 * T - 0.000014 * T * T) * Math.sin(M) +
      (0.019993 - 0.000101 * T) * Math.sin(2 * M) + 0.000289 * Math.sin(3 * M);
    var om = (125.04 - 1934.136 * T) * RAD;
    var lon = L0 + C - 0.00569 - 0.00478 * Math.sin(om);
    // Periodic corrections (Earth-Moon barycentre wobble, Venus, Jupiter, and a constant for ΔT/model bias),
    // fitted against published Korean solar-term times for 2000-2030. Expressed as a time shift in minutes.
    var D = (297.85036 + 445267.11148 * T) * RAD;
    var Lv = (L0 - (181.979801 + 58517.815676 * T)) * RAD;
    var Lj = (L0 - (34.351519 + 3034.905675 * T)) * RAD;
    var shiftMin = 3.015 - 2.577 * Math.sin(D) + 0.041 * Math.cos(D) -
      2.019 * Math.sin(Lv) + 0.007 * Math.cos(Lv) - 2.769 * Math.sin(Lj) + 0.370 * Math.cos(Lj);
    return mod360(lon - shiftMin * 0.000685);
  }
  function sunLon(ms) { return sunLonJd(jdFromMs(ms)); }

  function angDiff(a) { // wrap to (-180, 180]
    a = mod360(a);
    return a > 180 ? a - 360 : a;
  }

  // Instant (ms) at which the Sun reaches `target` degrees, searching forward (dir = 1) or backward (dir = -1) from `fromMs`.
  function findLon(target, fromMs, dir) {
    var jd0 = jdFromMs(fromMs);
    var lon = sunLonJd(jd0);
    var jd = dir >= 0
      ? jd0 + mod360(target - lon) / 0.9856
      : jd0 - mod360(lon - target) / 0.9856;
    for (var i = 0; i < 8; i++) {
      jd += angDiff(target - sunLonJd(jd)) / 0.9856;
    }
    return msFromJd(jd);
  }

  // Clock time (KST) → instant.
  function kstMs(y, m, d, hh, mm) {
    return Date.UTC(y, m - 1, d, hh || 0, mm || 0) - KST;
  }
  // Instant → KST calendar parts.
  function kstParts(ms) {
    var dt = new Date(ms + KST);
    return { y: dt.getUTCFullYear(), m: dt.getUTCMonth() + 1, d: dt.getUTCDate(), hh: dt.getUTCHours(), mm: dt.getUTCMinutes() };
  }

  // Solar-term (節) month index at an instant: 0 = 인월 (입춘 315°) … 11 = 축월 (소한 285°).
  function monthIndex(ms) {
    return Math.floor(mod360(sunLon(ms) - 315) / 30);
  }
  // Start instant of the 節 that opens solar month `mi` of the cycle containing `ms`.
  function monthStart(ms) {
    var mi = monthIndex(ms);
    return findLon(mod360(315 + 30 * mi), ms, -1);
  }
  function nextMonthStart(ms) {
    var mi = monthIndex(ms);
    return findLon(mod360(315 + 30 * (mi + 1)), ms, 1);
  }

  var TERM_NAMES = ['소한', '대한', '입춘', '우수', '경칩', '춘분', '청명', '곡우', '입하', '소만', '망종', '하지',
    '소서', '대서', '입추', '처서', '백로', '추분', '한로', '상강', '입동', '소설', '대설', '동지'];
  // Instant of the k-th term of a calendar year (0 = 소한 285° … 23 = 동지 270°).
  function termMs(year, k) {
    var target = mod360(285 + 15 * k);
    var approx = Date.UTC(year, 0, 5) + k * 15.2184 * DAY - 8 * DAY;
    return findLon(target, approx, 1);
  }

  // Western zodiac sign index (0 = 양자리 … 11 = 물고기자리) from the Sun's longitude.
  function signIndex(ms) { return Math.floor(sunLon(ms) / 30); }

  window.Ephem = {
    KST: KST, DAY: DAY,
    sunLon: sunLon, findLon: findLon, kstMs: kstMs, kstParts: kstParts,
    monthIndex: monthIndex, monthStart: monthStart, nextMonthStart: nextMonthStart,
    termMs: termMs, TERM_NAMES: TERM_NAMES, signIndex: signIndex, mod360: mod360
  };
})();
