import {test} from "node:test";
import assert from "node:assert/strict";
import {readFile} from "node:fs/promises";

const root = new URL("../",import.meta.url);
const read = path => readFile(new URL(path,root),"utf8");
test("gallery and isolated demo use the same standalone module and element",async()=>{
  const [gallery,demo] = await Promise.all(["index.html","pearl-fold/index.html"].map(read));
  assert.match(gallery,/<script type="module" src="\.\/pearl-fold\/pearl-fold\.js">/);
  assert.match(demo,/<script type="module" src="\.\/pearl-fold\.js">/);
  for(const page of [gallery,demo]){
    assert.match(page,/<inlay-pearl-fold(?:\s|>)/);
    assert.doesNotMatch(page,/<(?:script|link)[^>]+(?:src|href)="https?:/i);
  }
});
test("package exports remain resolvable without dependencies",async()=>{
  const pkg=JSON.parse(await read("package.json"));
  assert.equal(pkg.exports["./pearl-fold"],pkg.exports["."]);
  assert.ok((await read(pkg.exports["."])).includes('class PearlFold'));
  assert.equal(pkg.dependencies,undefined);
  assert.match(await read("LICENSE"),/Permission is hereby granted/);
});
