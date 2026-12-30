// Run with Node 22.13+; exercise the real TypeScript modules without a browser.
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { stripTypeScriptTypes } from "node:module";
import { test } from "node:test";
import { createContext, Script } from "node:vm";

class Element {
  constructor(tag = "div") {
    this.tag = tag;
    this.children = [];
    this.style = {};
    this.attributes = {};
    this.listeners = {};
    this.classes = new Set();
    this.classList = {
      add: (...names) => names.forEach((name) => this.classes.add(name)),
      remove: (...names) => names.forEach((name) => this.classes.delete(name)),
      contains: (name) => this.classes.has(name),
      toggle: (name, enabled) => enabled ? this.classes.add(name) : this.classes.delete(name),
    };
    this.complete = true;
    this.naturalWidth = 48;
  }
  append(...children) { for (const child of children) { child.parent = this; this.children.push(child); } }
  remove() { if (this.parent) this.parent.children = this.parent.children.filter((child) => child !== this); }
  setAttribute(key, value) { this.attributes[key] = value; }
  addEventListener(type, callback) { (this.listeners[type] ??= []).push(callback); }
  closest() { return null; }
  animate() {
    let resolve;
    let reject;
    const finished = new Promise((yes, no) => { resolve = yes; reject = no; });
    const animation = { finished, finish: resolve, cancel: () => reject(new Error("cancelled")) };
    this.animation = animation;
    return animation;
  }
}

function runtime() {
  const windowListeners = {};
  const documentListeners = {};
  const root = new Element("html");
  const body = new Element("body");
  const document = {
    body, documentElement: root, hidden: false,
    createElement: (tag) => new Element(tag),
    addEventListener: (type, callback) => (documentListeners[type] ??= []).push(callback),
  };
  const window = {
    matchMedia: () => ({ matches: true, addEventListener() {} }),
    addEventListener: (type, callback) => (windowListeners[type] ??= []).push(callback),
  };
  const storage = new Map();
  const context = createContext({
    window, document, Element, silkUrl: "silk.svg", Date, Promise,
    navigator: { userAgent: "Chromium", platform: "Linux", maxTouchPoints: 0 },
    localStorage: { getItem: (key) => storage.get(key) ?? null, setItem: (key, value) => storage.set(key, value) },
    trackEvent() {},
  });
  return { context, body, root, windowListeners, documentListeners };
}

function loadModule(path, context) {
  const source = stripTypeScriptTypes(readFileSync(path, "utf8"))
    .replace(/^import .*;$/gm, "").replace(/^export /gm, "");
  new Script(source, { filename: path }).runInContext(context);
}

test("a primary click creates three blade trails and reduced motion clears them", async () => {
  const app = runtime();
  const preference = { matches: false, listeners: [], addEventListener(_type, callback) { this.listeners.push(callback); } };
  app.context.preference = preference;
  loadModule("src/flower-cursor.ts", app.context);
  new Script("startSilkCursor(preference)").runInContext(app.context);
  const effects = app.body.children.find((node) => node.className === "silk-effects");
  const target = new Element("button");
  const pointer = { isPrimary: true, button: 0, pointerType: "mouse", clientX: 123, clientY: 234, target };
  app.windowListeners.pointerdown[0](pointer);
  assert.equal(effects.children.length, 1);
  const burst = effects.children[0];
  assert.equal(burst.style.left, "123px");
  assert.equal(burst.style.top, "234px");
  assert.equal(burst.children.length, 3);
  assert.deepEqual(burst.children.map((blade) => blade.className), ["slash slash--1", "slash slash--2", "slash slash--3"]);
  for (const blade of burst.children) blade.children[0].animation.finish();
  await Promise.resolve();
  await Promise.resolve();
  assert.equal(effects.children.length, 0);
  app.windowListeners.pointerdown[0](pointer);
  preference.matches = true;
  preference.listeners.forEach((callback) => callback());
  assert.equal(effects.children.length, 0);
  app.windowListeners.pointerdown[0](pointer);
  assert.equal(effects.children.length, 0);
});

test("the install prompt uses the selected locale and retains dismissal behavior", () => {
  const app = runtime();
  app.context.locale = "en";
  app.context.window.matchMedia = () => ({ matches: false });
  loadModule("src/install-prompt.ts", app.context);
  new Script("startInstallPrompt(() => locale)").runInContext(app.context);
  let prevented = false;
  const installEvent = { preventDefault() { prevented = true; }, prompt() {}, userChoice: Promise.resolve({ outcome: "dismissed" }) };
  app.windowListeners.beforeinstallprompt[0](installEvent);
  assert.equal(prevented, true);
  let panel = app.body.children[0];
  assert.equal(panel.attributes["aria-label"], "Install Silksong DLC Countdown");
  assert.equal(panel.children.find((node) => node.className === "install-card__title").textContent, "Install Silksong DLC Countdown");
  for (const [locale, title] of [
    ["zh-TW", "安裝絲綢之歌 DLC 倒數"],
    ["zh-CN", "安装丝之歌 DLC 倒计时"],
    ["ja", "Silksong DLC カウントダウンをインストール"],
  ]) {
    app.context.locale = locale;
    app.windowListeners["silksong-locale-changed"][0]();
    panel = app.body.children[0];
    assert.equal(panel.children.find((node) => node.className === "install-card__title").textContent, title);
  }
  panel.children.find((node) => node.className === "install-card__close").listeners.click[0]();
  assert.equal(app.body.children.length, 0);
  app.windowListeners.beforeinstallprompt[0](installEvent);
  assert.equal(app.body.children.length, 0);
});
