// Run on the verification server with Node 22.13+; no npm dependencies required.
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { stripTypeScriptTypes } from "node:module";
import { test } from "node:test";
import { createContext, Script } from "node:vm";

const root = new URL("../", import.meta.url);
const html = readFileSync(new URL("index.html", root), "utf8");
const dictionarySource = stripTypeScriptTypes(readFileSync(new URL("src/i18n.ts", root), "utf8"))
  .replace(/^export /gm, "");
const { texts, isLocale } = new Script(dictionarySource + "\n({ texts, isLocale });").runInNewContext();
const mainSource = stripTypeScriptTypes(readFileSync(new URL("src/main.ts", root), "utf8"))
  .replace(/^import .*;$/gm, "")
  .replace(/^export /gm, "")
  .replace(/(const simulationSettings\s*=\s*\{[\s\S]*?\n\};)/, "$1\nObject.assign(simulationSettings, testSettings);");
assert.ok(mainSource.includes("Object.assign(simulationSettings, testSettings)"), "Simulation settings must be injectable for boundary checks.");

function element(dataset = {}) {
  return {
    dataset, hidden: false, textContent: "", attributes: {}, listeners: {},
    classList: { remove() {}, add() {} },
    setAttribute(name, value) { this.attributes[name] = value; },
    addEventListener(name, callback) { this.listeners[name] = callback; },
    getContext() { return null; },
  };
}

function setup(settings = {}, initialLocale = "zh-TW") {
  let now = Date.parse("2026-10-23T00:00:00Z");
  const nodes = new Map();
  const get = (selector) => {
    if (!nodes.has(selector)) nodes.set(selector, element());
    return nodes.get(selector);
  };
  for (const id of ["dlc", "cherry"]) {
    const card = get('[data-card="' + id + '"]');
    const timer = get('[data-timer="' + id + '"]');
    timer.closest = () => card;
    timer.querySelector = (selector) => get(id + " " + selector);
  }
  const bindings = Array.from(html.matchAll(/<[^>]*\bdata-i18n="([^"]+)"[^>]*>/g), ([tag, key]) => {
    const overdueKey = /data-i18n-overdue="([^"]+)"/.exec(tag)?.[1];
    return element({ i18n: key, i18nOverdue: overdueKey });
  });
  const releaseOnly = Array.from(html.matchAll(/<[^>]*\bdata-release-only\b[^>]*>/g), ([tag]) => {
    if (tag.includes('class="card-date"')) return get(".card-date");
    if (tag.includes('class="card-description"')) return get(".card-description");
    if (tag.includes("data-announcement-link")) return get('[data-card="dlc"] [data-announcement-link]');
    return element();
  });
  const alt = element({ i18nAlt: "overdueArtAlt" });
  const events = [];
  const storage = new Map();
  const context = createContext({
    Intl, URL, Event, console: { warn() {} },
    Date: class extends Date { static now() { return now; } },
    texts, isLocale, getInitialLocale: () => initialLocale,
    testSettings: { mode: "custom", date: "2027-12-01", dlcReleased: false, dlcAutoReleaseAt: "", ...settings },
    startSilkCursor() {}, startInstallPrompt() {}, startReleaseCelebration() {}, trackEvent() {},
    localStorage: { setItem: (key, value) => storage.set(key, value) },
    document: {
      documentElement: { dataset: {}, style: { setProperty() {} } },
      querySelector: get,
      addEventListener() {},
      querySelectorAll(selector) {
        if (selector === "[data-i18n]") return bindings;
        if (selector === "[data-i18n-alt]") return [alt];
        if (selector === "[data-release-only]") return releaseOnly;
        return [];
      },
    },
    window: {
      matchMedia: () => ({ matches: true, addEventListener() {} }),
      setTimeout() {}, dispatchEvent: (event) => events.push(event.type),
    },
  });
  new Script(mainSource, { filename: "src/main.ts" }).runInContext(context);
  return {
    context, get, bindings, alt, events, storage,
    root: context.document.documentElement,
    text: (key) => bindings.find((node) => node.dataset.i18n === key)?.textContent,
    digit: (unit) => get('dlc [data-unit="' + unit + '"]').textContent,
    advance(milliseconds) { now += milliseconds; new Script("update()").runInContext(context); },
    setLocale(locale) { get("#locale").value = locale; get("#locale").listeners.change(); },
  };
}

test("the active countdown hides repeated card copy without hiding release information", () => {
  assert.doesNotMatch(html, /class="countdown-date"/);
  assert.match(html, /data-i18n="dlcKicker"[^>]*>STEELSLAYER ARRIVES IN 2027<\/span>/);
  assert.doesNotMatch(html, /OFFICIAL LAUNCH TIME ANNOUNCED/);
  const countdown = setup({ date: "2027-12-31" });
  assert.equal(countdown.get(".card-date").hidden, true);
  assert.equal(countdown.get(".card-description").hidden, true);
  assert.equal(countdown.get('[data-status="dlc"]').hidden, true);
  countdown.advance(86400000);
  assert.equal(countdown.get('[data-status="dlc"]').hidden, false);

  const released = setup({ dlcReleased: true });
  assert.equal(released.get(".card-date").hidden, false);
  assert.equal(released.get(".card-description").hidden, false);
  assert.equal(released.get('[data-status="dlc"]').hidden, false);
});

test("a configured release can coincide with the unofficial year-end target", () => {
  const page = setup({ date: "2027-12-31", dlcAutoReleaseAt: "2027-12-31T15:00:00Z", dlcReleasedAt: "2027-12-31T15:00:00Z" });
  assert.equal(new Script("dlcTarget").runInContext(page.context), Date.parse("2027-12-31T15:00:00Z"));
  assert.equal(page.root.dataset.dlcReleased, "false");
  assert.equal(page.digit("days"), "01");
  assert.equal(page.digit("hours"), "00");
  page.advance(86399000);
  assert.equal(page.digit("seconds"), "01");
  assert.equal(page.root.dataset.dlcOverdue, "false");
  page.advance(1000);
  assert.equal(page.root.dataset.dlcReleased, "true");
  assert.equal(page.root.dataset.dlcOverdue, "false");
  assert.equal(page.digit("seconds"), "00");
  assert.equal(page.get("#dlc-release-time").dateTime, "2027-12-31T15:00:00.000Z");
  assert.ok(page.events.includes("silksong-theme-changed"));
  page.advance(1000);
  assert.equal(page.digit("seconds"), "01");
});

test("overdue preview remains available with automatic release disabled", () => {
  const page = setup({ date: "2027-12-31" });
  page.advance(86400000);
  assert.equal(page.root.dataset.dlcOverdue, "true");
  assert.equal(page.root.dataset.dlcReleased, "false");
  assert.equal(page.digit("seconds"), "00");
  page.advance(1000);
  assert.equal(page.digit("seconds"), "01");
});

test("all four languages update overtime copy, image alt, timer label, title, and storage", () => {
  const page = setup({ date: "2028-01-02" });
  const expectedKeys = Object.keys(texts.en).sort();
  for (const locale of ["en", "zh-TW", "zh-CN", "ja"]) {
    assert.deepEqual(Object.keys(texts[locale]).sort(), expectedKeys);
    page.setLocale(locale);
    assert.equal(page.root.lang, locale);
    for (const binding of page.bindings) {
      const key = binding.dataset.i18nOverdue ?? binding.dataset.i18n;
      assert.equal(binding.textContent, texts[locale][key], key);
      assert.equal(typeof texts[locale][key], "string", key);
    }
    assert.equal(page.alt.alt, texts[locale].overdueArtAlt);
    assert.equal(page.get('[data-timer="dlc"]').attributes["aria-label"], texts[locale].overdueAria);
    assert.equal(page.context.document.title, texts[locale].overduePageTitle);
    assert.equal(page.get('[data-status="dlc"]').textContent, texts[locale].overdueStatus);
    assert.equal(page.storage.get("silksong-countdown-locale"), locale);
    assert.equal(page.digit("days"), "01");
  }
});

test("the released screen takes priority and hides the post-target artwork", () => {
  const page = setup({ dlcReleased: true, dlcReleasedAt: "2027-11-30T00:00:00+10:30" });
  assert.equal(page.root.dataset.dlcOverdue, "false");
  assert.equal(page.get(".overdue-art").hidden, true);
  assert.equal(page.get(".overdue-since").hidden, true);
  assert.equal(page.text("heroEnd"), texts["zh-TW"].releasedHeroEnd);
  assert.equal(page.context.document.title, texts["zh-TW"].releasedPageTitle);
  assert.equal(page.digit("days"), "01");
});

test("four-digit day counts are preserved rather than truncated", () => {
  const page = setup({ date: "2031-02-01" });
  assert.equal(page.root.dataset.dlcOverdue, "true");
  assert.equal(page.digit("days"), "1127");
});

test("an unset release timestamp stays unset until an actual release time is configured", () => {
  const page = setup({ dlcReleased: true, dlcReleasedAt: "" });
  for (const unit of ["days", "hours", "minutes", "seconds"]) assert.equal(page.digit(unit), "--");
  assert.equal(page.text("dlcDateNote"), texts["zh-TW"].releasedDateUnknown);
  assert.equal(page.get("#dlc-release-time").hidden, true);
});

test("release time uses the configured instant and continues counting in preview mode", () => {
  const page = setup({ dlcReleased: true, dlcReleasedAt: "2027-11-30T18:30:00+10:30" });
  assert.equal(page.digit("days"), "00");
  assert.equal(page.digit("hours"), "07");
  assert.equal(page.digit("minutes"), "00");
  assert.equal(page.digit("seconds"), "00");
  assert.equal(page.get("#dlc-release-time").dateTime, "2027-11-30T08:00:00.000Z");
  assert.equal(page.get("#dlc-release-time").hidden, false);
  page.advance(90061000);
  assert.equal(page.digit("days"), "01");
  assert.equal(page.digit("hours"), "08");
  assert.equal(page.digit("minutes"), "01");
  assert.equal(page.digit("seconds"), "01");
});

test("UTC timestamps with milliseconds represent the same instant", () => {
  const page = setup({ dlcReleased: true, dlcReleasedAt: "2027-11-30T08:00:00.000Z" });
  assert.equal(page.digit("hours"), "07");
  assert.equal(page.digit("minutes"), "00");
});

test("auto mode uses real time after DLC release", () => {
  const page = setup({ mode: "auto", dlcReleased: true, dlcReleasedAt: "2026-10-22T00:00:00Z" });
  assert.equal(page.digit("days"), "01");
  
  assert.equal(page.root.dataset.dlcOverdue, "false");
});

test("a future release time never becomes a backwards elapsed timer", () => {
  const page = setup({ dlcReleased: true, dlcReleasedAt: "2027-12-02T00:00:00+10:30" });
  for (const unit of ["days", "hours", "minutes", "seconds"]) assert.equal(page.digit(unit), "00");
});

test("missing or invalid release times show an honest unset state instead of invented elapsed time", () => {
  for (const dlcReleasedAt of ["", "not-a-date", "2027-02-30T00:00:00Z", "2027-11-30T00:00:00", "2027-11-30T24:00:00Z"]) {
    const page = setup({ dlcReleased: true, dlcReleasedAt });
    for (const unit of ["days", "hours", "minutes", "seconds"]) assert.equal(page.digit(unit), "--", dlcReleasedAt);
    assert.equal(page.text("dlcDateNote"), texts["zh-TW"].releasedDateUnknown);
    assert.equal(page.get("#dlc-release-time").hidden, true);
  }
});

test("only configured HTTP(S) announcement URLs are shown in release mode", () => {
  for (const dlcAnnouncementUrl of ["https://example.com/news/released?from=timer", "http://example.com/news"]) {
    const page = setup({ dlcReleased: true, dlcAnnouncementUrl });
    const link = page.get('[data-card="dlc"] [data-announcement-link]');
    assert.equal(link.hidden, false);
    assert.equal(link.href, dlcAnnouncementUrl);
    assert.equal(page.text("releasedAnnouncement"), texts["zh-TW"].releasedAnnouncement);
  }
  for (const dlcAnnouncementUrl of ["", "/relative-news", "javascript:alert(1)", "data:text/html,news", "not a url"]) {
    const page = setup({ dlcReleased: true, dlcAnnouncementUrl });
    assert.equal(page.get('[data-card="dlc"] [data-announcement-link]').hidden, true, dlcAnnouncementUrl);
  }
});

test("all four languages keep release copy, metadata, and accessible labels in sync", () => {
  const page = setup({ dlcReleased: true, dlcReleasedAt: "2027-11-30T00:00:00+10:30" });
  for (const locale of ["en", "zh-TW", "zh-CN", "ja"]) {
    page.setLocale(locale);
    assert.equal(page.text("heroStart"), texts[locale].heroStart);
    assert.equal(page.text("heroEnd"), texts[locale].releasedHeroEnd);
    assert.equal(page.text("intro"), texts[locale].releasedIntro);
    assert.equal(page.text("dlcTitle"), texts[locale].releasedTitle);
    assert.equal(page.text("dlcDescription"), texts[locale].releasedDescription);
    assert.equal(page.text("dlcDateNote"), texts[locale].releasedDateNote);
    assert.equal(page.text("disclaimer"), texts[locale].releasedDisclaimer);
    assert.equal(page.get('[data-timer="dlc"]').attributes["aria-label"], texts[locale].releasedAria);
    assert.equal(page.get('[data-status="dlc"]').textContent, texts[locale].releasedStatus);
    assert.equal(page.context.document.title, texts[locale].releasedPageTitle);
    assert.equal(page.get('meta[name="description"]').content, texts[locale].releasedIntro);
    assert.equal(page.get('meta[name="theme-color"]').content, "#103e47");
    assert.equal(page.digit("days"), "01");
  }
});

test("the Japan boundary uses UTC+09:00 in both summer and winter", () => {
  const page = setup();
  const january = new Script("countdownZoneMidnight(2027, 1, 1)").runInContext(page.context);
  const july = new Script("countdownZoneMidnight(2027, 7, 1)").runInContext(page.context);
  assert.equal(new Date(january).toISOString(), "2026-12-31T15:00:00.000Z");
  assert.equal(new Date(july).toISOString(), "2027-06-30T15:00:00.000Z");
});


