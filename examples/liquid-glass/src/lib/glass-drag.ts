import { PULL, rubberBand, stepSpring } from "@/components/liquid-glass/engine";

// Measure pointer travel relative to the moving host. Moving glass has a
// trailing edge; pinned controls yield under the finger with rising resistance.
export function attachGlassDrag(
  host: HTMLElement,
  plate: HTMLElement,
  reduced: MediaQueryList,
) {
  const x = { x: 0, v: 0 },
    y = { x: 0, v: 0 };
  let pointer: number | null = null,
    frame = 0,
    last = 0;
  let startX = 0,
    startY = 0,
    px = 0,
    py = 0,
    originX = 0,
    originY = 0,
    cx = 0,
    cy = 0;
  let driftX = 0,
    driftY = 0;
  // Add one shared translation to the host, including text nodes, icons and
  // the lens. Preserve layout transforms such as dialog centering and drag.
  let motion: Animation | undefined;
  let offsetX = 0,
    offsetY = 0;
  function center() {
    const rect = host.getBoundingClientRect();
    const zoom = host.currentCSSZoom || 1;
    return {
      left: rect.left + rect.width / 2 - offsetX * zoom,
      top: rect.top + rect.height / 2 - offsetY * zoom,
    };
  }
  function follow(dx: number, dy: number) {
    offsetX = dx;
    offsetY = dy;
    const translate = dx + "px " + dy + "px";
    const frames = [{ translate }, { translate }];
    if (!motion) {
      motion = host.animate(frames, {
        duration: 1,
        fill: "both",
        composite: "add",
      });
      motion.pause();
    } else (motion.effect as KeyframeEffect).setKeyframes(frames);
  }
  const measure = () => plate.dispatchEvent(new Event("glass-measure"));
  function reset() {
    cancelAnimationFrame(frame);
    frame = last = x.x = x.v = y.x = y.v = driftX = driftY = 0;
    pointer = null;
    motion?.cancel();
    motion = undefined;
    offsetX = offsetY = 0;
    plate.style.removeProperty("inset");
    measure();
  }
  function tick(now: number) {
    frame = 0;
    const dt = last
      ? Math.max(0.001, Math.min(0.05, (now - last) / 1000))
      : 1 / 60;
    last = now;
    const held = pointer !== null;
    const rect = center();
    const w = host.clientWidth,
      h = host.clientHeight,
      size = Math.max(w, h);
    const nextX = rect.left,
      nextY = rect.top;
    const blend = 1 - Math.exp(-dt * PULL.driftIn);
    driftX += ((nextX - cx) / dt - driftX) * blend;
    driftY += ((nextY - cy) / dt - driftY) * blend;
    cx = nextX;
    cy = nextY;
    const limit =
      size <= PULL.smallUntil
        ? PULL.smallReach + size * PULL.smallReachPerPx
        : Math.min(PULL.reachMax, PULL.reach + PULL.reachPerPx * size);
    const target = (travel: number, velocity: number) =>
      held
        ? rubberBand(travel, limit, PULL.resistance) -
          rubberBand(velocity * 0.042, limit * 1.55)
        : 0;
    const spring = held
      ? {
          omega: (2 * Math.PI) / (PULL.follow + size * PULL.followPerPx),
          zeta: 0.85,
        }
      : { omega: (2 * Math.PI) / PULL.release, zeta: 1 - PULL.releaseBounce };
    const mx = stepSpring(
      x,
      target(px - startX - (cx - originX), driftX),
      spring,
      dt,
    );
    const my = stepSpring(
      y,
      target(py - startY - (cy - originY), driftY),
      spring,
      dt,
    );
    if (!held && !mx && !my) {
      reset();
      return;
    }
    // Move the leading rim further than the trailing rim. Re-measure the
    // lens at its new bounds so the engine refracts the actual background.
    const reach = (axis: typeof x, side: number) =>
      Math.min(
        side * 0.105,
        Math.abs(axis.x) * 0.76 + Math.abs(axis.v) * 0.012,
      );
    const ax = reach(x, w),
      ay = reach(y, h);
    const extraX = ax - ay * 0.27,
      extraY = ay - ax * 0.27;
    follow(x.x * 0.83, y.x * 0.83);
    plate.style.inset = `${-extraY}px ${-extraX}px`;
    measure();
    if (mx || my || Math.hypot(driftX, driftY) > 1) wake();
    else last = 0;
  }
  function wake() {
    if (!frame) frame = requestAnimationFrame(tick);
  }
  function down(e: PointerEvent) {
    if (
      reduced.matches ||
      !e.isPrimary ||
      e.button !== 0 ||
      pointer !== null ||
      host.matches(":disabled,[aria-disabled=true]")
    )
      return;
    if (
      !(e.target instanceof Element) ||
      e.target.closest("[data-glass-level]") !== host
    )
      return;
    const rect = center();
    pointer = e.pointerId;
    startX = px = e.clientX;
    startY = py = e.clientY;
    originX = cx = rect.left;
    originY = cy = rect.top;
  }
  function move(e: PointerEvent) {
    if (e.pointerId !== pointer) return;
    px = e.clientX;
    py = e.clientY;
    wake();
  }
  function release(e: PointerEvent) {
    if (e.pointerId !== pointer) return;
    pointer = null;
    wake();
  }
  const abort = new AbortController();
  const options = { signal: abort.signal };
  host.addEventListener("pointerdown", down, options);
  window.addEventListener("pointermove", move, options);
  window.addEventListener("pointerup", release, options);
  window.addEventListener("pointercancel", release, options);
  window.addEventListener("blur", reset, options);
  reduced.addEventListener("change", reset, options);
  return () => {
    abort.abort();
    reset();
  };
}
