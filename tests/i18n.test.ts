import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { PAGINA } from "../src/pagina.ts";

test("page has selector, localStorage and three dictionaries", () => {
  for (const needle of ['data-lang="en"', 'data-lang="pt"', 'data-lang="es"',
                        "localStorage", "ara1805-lang"]) {
    assert.ok(PAGINA.includes(needle), needle);
  }
  const dicts: Record<string, Set<string>> = {};
  const re = /"(en|pt|es)":\{([^}]*)\}/g;
  let m: RegExpExecArray | null;
  while ((m = re.exec(PAGINA)) !== null) {
    dicts[m[1]] = new Set([...m[2].matchAll(/"([A-Za-z_0-9]+)":/g)].map((k) => k[1]));
  }
  assert.deepEqual(Object.keys(dicts).sort(), ["en", "es", "pt"]);
  assert.equal(dicts.en.size, dicts.pt.size);
  assert.equal(dicts.en.size, dicts.es.size);
  for (const k of dicts.en) {
    assert.ok(dicts.pt.has(k) && dicts.es.has(k), k);
  }
});

test("three READMEs exist and link each other", () => {
  const files = ["README.md", "README.pt-BR.md", "README.es.md"];
  for (const f of files) {
    const text = readFileSync(new URL("../" + f, import.meta.url), "utf-8");
    for (const other of files) {
      if (other !== f) assert.ok(text.includes(other), `${f} -> ${other}`);
    }
  }
});
