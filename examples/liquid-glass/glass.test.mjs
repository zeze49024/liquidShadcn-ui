import { test, after } from "node:test";
import assert from "node:assert/strict";
import { createServer } from "vite";
import { createElement as h } from "react";
import { renderToStaticMarkup as render } from "react-dom/server";

const server = await createServer({
  cacheDir: "node_modules/.vite-test",
  server: { middlewareMode: true, hmr: false },
  appType: "custom",
  optimizeDeps: { noDiscovery: true },
});
after(() => server.close());
const { glassColors } = await server.ssrLoadModule("/src/lib/glass-colors.ts");
const ui = (name) =>
  server.ssrLoadModule("/src/components/ui/" + name + ".tsx");
const { resolveGlass, Glass } = await ui("glass");
const { Button } = await ui("button");
const { Card } = await ui("card");
const { ButtonGroup } = await ui("button-group");

test("presets, shared default and explicit overrides", () => {
  const presets = [
    [0, 6],
    [0.75, 13],
    [1.75, 22],
    [5, 34],
    [7.75, 42],
    [12, 48],
    [12, 54],
    [12.25, 64],
    [14, 72],
  ];
  presets.forEach(([blur, tint], i) =>
    assert.deepEqual(resolveGlass({ glass: "L" + (i + 1) }), {
      blur,
      tint: tint / 100,
      refraction: 0.25,
      color: "#29384A",
    }),
  );
  assert.deepEqual(
    resolveGlass({ glass: true }),
    resolveGlass({ glass: "L3" }),
  );
  assert.deepEqual(
    resolveGlass({
      glass: "L9",
      glassBlur: 0,
      glassTint: 0,
      glassRefraction: 0,
      glassColor: "#007AFF",
    }),
    { blur: 0, tint: 0, refraction: 0, color: "#007AFF" },
  );

  assert.equal(
    new Set(glassColors.map((c) => resolveGlass({ glassColor: c.key }).color))
      .size,
    24,
  );
});

test("plain surfaces omit material markup and props", () => {
  for (const C of [Card, Button, ButtonGroup]) {
    const markup = render(
      h(C, { glass: false, glassColor: "blue", glassBlur: 12 }, "plain"),
    );
    assert.doesNotMatch(markup, /glass|canvas/i);
    assert.equal(markup, render(h(C, {}, "plain")));
    assert.match(
      render(h(C, { glass: true }, "test")),
      /data-glass-level="L3"/,
    );
  }
});
test("asChild preserves link semantics and a group shares one canvas", () => {
  const link = render(
    h(
      Button,
      { glass: "L5", asChild: true },
      h("a", { href: "/demo" }, "link"),
    ),
  );
  assert.match(link, /<a /);
  assert.doesNotMatch(link, /<button/);
  assert.match(link, /href="\/demo"/);
  assert.match(link, /<canvas/);
  const group = render(
    h(ButtonGroup, { glass: true }, h(Button, null, "a"), h(Button, null, "b")),
  );
  assert.equal(group.match(/<canvas/g)?.length, 1);
  assert.match(render(h(Glass, { level: "L4", color: "rose" })), /#FF79AB/);
});
