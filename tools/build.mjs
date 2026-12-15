import {copyFile,mkdir,readFile,rm,writeFile} from 'node:fs/promises';
const controls=['pearl-fold','seal-selector','tea-timer'];
const sha=process.env.GITHUB_SHA??null;
if(sha!==null&&!/^[0-9a-f]{40}$/.test(sha))throw new Error('Invalid source revision');
const {version}=JSON.parse(await readFile('package.json','utf8'));
await rm('dist',{recursive:true,force:true});
await mkdir('dist/docs',{recursive:true});
await mkdir('dist/assets');
await mkdir('dist/examples/preference-tray',{recursive:true});
await copyFile('assets/lacquer-inlay.svg','dist/assets/lacquer-inlay.svg');
for(const f of ['index.html','gallery.css','cinnabar-inlay-ui.js','LICENSE','NOTICE.md','README.md','CHANGELOG.md','SECURITY.md','CONTRIBUTING.md','RELEASE.md','llms.txt','llm.txt','docs/ARCHITECTURE.md','docs/ACCESSIBILITY.md','QUICKSTART.md','PRIVACY.md','DISCLAIMER.md','COMPATIBILITY.md','AUTHORS.md','MAINTAINERS.md','CODE_OF_CONDUCT.md','SUPPORT.md','docs/README.md','docs/API.md','docs/CHOREOGRAPHY.md','docs/INTEGRATION.md','docs/DESIGN_SYSTEM.md','docs/ASSET_PIPELINE.md','docs/TROUBLESHOOTING.md','docs/DEPENDENCY_POLICY.md','docs/VERIFICATION.md','docs/PROJECT-CHECKLIST.md','examples/preference-tray/index.html'])await copyFile(f,'dist/'+f);
for(const component of controls){
  await mkdir('dist/'+component);
  for(const f of ['index.html',component+'.js','README.md','LICENSE'])await copyFile(component+'/'+f,'dist/'+component+'/'+f);
}
await writeFile('dist/.nojekyll','');
await writeFile('dist/version.json',JSON.stringify({version,sha})+'\n');
