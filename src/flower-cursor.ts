import silkUrl from "./assets/silk-cocoon.svg";

/** Keep the custom pointer and click feedback above the page without capturing input. */
export function startSilkCursor(reduceMotion: MediaQueryList): void {
  const finePointer = window.matchMedia("(any-pointer: fine)");
  const cursor = document.createElement("div");
  cursor.className = "silk-cursor";
  cursor.setAttribute("aria-hidden", "true");
  const silk = document.createElement("img");
  silk.src = silkUrl;
  silk.alt = "";
  silk.draggable = false;
  silk.width = 48;
  silk.height = 56;
  cursor.append(silk);

  const effects = document.createElement("div");
  effects.className = "silk-effects";
  effects.setAttribute("aria-hidden", "true");
  document.body.append(effects, cursor);

  let ready = false;
  const bursts = new Map<HTMLElement, Animation[]>();

  function hide(): void {
    cursor.classList.remove("is-visible");
    document.documentElement.classList.remove("silk-cursor-active");
  }

  function move(event: PointerEvent): void {
    if (!ready || !finePointer.matches || event.pointerType !== "mouse") {
      hide();
      return;
    }
    cursor.style.transform = `translate3d(${event.clientX - 24}px, ${event.clientY - 28}px, 0)`;
    cursor.classList.toggle("is-interactive", event.target instanceof Element
      && Boolean(event.target.closest("a, button, select, label, input, textarea, [role='button']")));
    cursor.classList.toggle("is-pointer", event.target instanceof Element
      && Boolean(event.target.closest("a, button, [role='button'], .language-picker")));
    cursor.classList.add("is-visible");
    document.documentElement.classList.add("silk-cursor-active");
  }

  silk.addEventListener("load", () => { ready = true; });
  silk.addEventListener("error", () => { ready = false; hide(); });
  ready = silk.complete && silk.naturalWidth > 0;

  function removeBurst(burst: HTMLElement): void {
    bursts.get(burst)?.forEach((animation) => animation.cancel());
    bursts.delete(burst);
    burst.remove();
  }

  function clearEffects(): void {
    for (const burst of bursts.keys()) removeBurst(burst);
  }

  function slash(x: number, y: number): void {
    // Bound the DOM and number of animations even during rapid tapping.
    if (bursts.size >= 8) removeBurst(bursts.keys().next().value!);
    const burst = document.createElement("div");
    burst.className = "slash-burst";
    burst.style.left = `${x}px`;
    burst.style.top = `${y}px`;
    effects.append(burst);
    const animations: Animation[] = [];
    bursts.set(burst, animations);

    for (let index = 0; index < 3; index++) {
      const blade = document.createElement("span");
      blade.className = `slash slash--${index + 1}`;
      const light = document.createElement("span");
      light.className = "slash__light";
      blade.append(light);
      burst.append(blade);
      animations.push(light.animate([
        { opacity: 0, transform: "scaleX(.04)" },
        { opacity: 1, transform: "scaleX(1)", offset: .28 },
        { opacity: .85, transform: "scaleX(1)", offset: .48 },
        { opacity: 0, transform: "scaleX(1.03)" },
      ], { duration: 360, delay: index * 48, easing: "cubic-bezier(.18,.7,.25,1)", fill: "both" }));
    }

    void Promise.all(animations.map((animation) => animation.finished))
      .then(() => removeBurst(burst))
      .catch(() => { /* A preference change or new click already removed it. */ });
  }

  window.addEventListener("pointermove", move, { passive: true });
  window.addEventListener("pointerdown", (event) => {
    if (!event.isPrimary || event.button !== 0 || document.hidden) return;
    move(event);
    if (!reduceMotion.matches) slash(event.clientX, event.clientY);
  }, { passive: true, capture: true });
  document.addEventListener("pointerout", (event) => { if (!event.relatedTarget) hide(); });
  window.addEventListener("blur", hide);
  document.addEventListener("visibilitychange", () => {
    if (document.hidden) { hide(); clearEffects(); }
  });
  finePointer.addEventListener("change", hide);
  reduceMotion.addEventListener("change", clearEffects);
}
