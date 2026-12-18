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

test("all 648 materials keep the same base settings across quality tiers", async () => {
  const { resolveOptics } = await ui("glass");
  for (const q of ["L", "M", "H"]) {
    for (let i = 1; i <= 9; i++) {
      const glass = q + i;
      for (const { key, hex } of glassColors) {
        const actual = resolveGlass({ glass, glassColor: key });
        assert.deepEqual(actual, {
          ...resolveGlass({ glass: "L" + i }),
          color: hex,
        });
      }
      const optical = resolveOptics({ glass });
      assert.equal(optical.bendCurve, 8);
      assert.equal(optical.bendDepth, 0.48);
      assert.equal(optical.frostEdge, 0.3);
      assert.equal(resolveOptics({ glass, glassCaustics: false }).caustic, 0);
      assert.equal(resolveOptics({ glass, glassDispersion: 0 }).dispersion, 0);
    }
  }
  for (const name of ["light", "fresnel", "mirror", "dispersion"]) {
    const values = ["L3", "M3", "H3"].map(
      (glass) => resolveOptics({ glass })[name] ?? 1,
    );
    assert(values[0] < values[1] && values[1] < values[2]);
  }
  const html = render(
    h(
      Button,
      {
        glass: "H9",
        glassElastic: true,
        glassDispersion: 0.17,
        glassCaustics: true,
      },
      "H9",
    ),
  );
  assert.match(html, /data-glass-level="H9"/);
  assert.doesNotMatch(html, /glasselastic|glassdispersion|glasscaustics/i);
});

test("M/H request live reflection by default and blue uses the fixed palette value", async () => {
  const { splitGlass } = await ui("glass");
  for (const glass of ["L3", "M3", "H3"]) {
    const { layer } = splitGlass({ glass, glassColor: "blue" });
    assert.equal(layer.props.optics.tintColor, "#155DFC");
    assert.equal(Boolean(layer.props.live), glass !== "L3");
    assert.equal(
      Boolean(layer.props.optics.realtimeReflection),
      glass !== "L3",
    );
    assert.equal(
      splitGlass({ glass, glassLive: false }).layer.props.live,
      false,
    );
  }
});
