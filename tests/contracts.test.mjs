import {test} from "node:test";
import assert from "node:assert/strict";
import {readFile} from "node:fs/promises";

const root = new URL("../",import.meta.url);
const read = path => readFile(new URL(path,root),"utf8");
test("gallery and isolated demos connect to the standalone modules",async()=>{
  const [gallery,umbrella] = await Promise.all(["index.html","cinnabar-inlay-ui.js"].map(read));
  assert.match(gallery,/<script type="module" src="\.\/cinnabar-inlay-ui\.js">/);
  for(const slug of ["pearl-fold","seal-selector","tea-timer"]){
    const demo=await read(slug+"/index.html");
    assert.ok(demo.includes('src="./'+slug+'.js"'));
    assert.ok(umbrella.includes('./'+slug+'/'+slug+'.js'));
    for(const page of [gallery,demo]){
      assert.ok(page.includes("<inlay-"+slug));
      assert.doesNotMatch(page,/<(?:script|link)[^>]+(?:src|href)="https?:/i);
    }
  }
});
test("package exports remain resolvable without dependencies",async()=>{
  const pkg=JSON.parse(await read("package.json"));
  for(const [name,path] of Object.entries(pkg.exports)){
    assert.ok(pkg.files.includes(path.slice(2)),name);
    assert.match(await read(path),/export /);
  }
  assert.equal(pkg.dependencies,undefined);
  assert.match(await read("LICENSE"),/Permission is hereby granted/);
});

import './docs.test.mjs';
