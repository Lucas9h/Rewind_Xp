import { spawn } from 'node:child_process';
import { once } from 'node:events';
import { fileURLToPath } from 'node:url';
import { mkdir, readFile, writeFile, mkdtemp, rm } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { chromium } from 'playwright';
import { crop,readImage,report } from './compare.mjs';
import { capture } from './capture.mjs';

process.chdir(fileURLToPath(new URL('.',import.meta.url)));
const [action,left,right]=process.argv.slice(2);
const box={x:0,y:0,width:1024,height:738};
const zones={
  titre:{x:0,y:0,width:1024,height:26},
  menus:{x:0,y:26,width:1024,height:21},
  options:{x:0,y:47,width:1024,height:34},
  outils:{x:2,y:82,width:63,height:420},
  palettes:{x:810,y:82,width:212,height:636},
  statut:{x:0,y:720,width:1024,height:18}
};
const historical='../../docs/references/photoshop-cs2/adobe-photoshop-6-0-07.png';
const baseline='baselines/photoshop6';
async function screenshot(output) {
  const server=spawn(process.execPath,['../../v1/serve.mjs'],{env:{...process.env,PORT:'0'},stdio:['ignore','pipe','inherit']});
  let browser;
  try {
    const [line]=await Promise.race([
      once(server.stdout,'data'),
      once(server,'exit').then(()=>{throw Error('Serveur V1 indisponible');})
    ]);
    const baseURL=line.toString().match(/http:\/\/127\.0\.0\.1:\d+\//)[0];
    const channel=process.env.REWIND_BROWSER || 'chrome';
    browser=await chromium.launch(channel==='chromium'?{}:{channel});
    const layout=await capture({browser,baseURL,output,width:box.width,height:box.height});
    return {environment:{channel,version:browser.version(),platform:process.platform,arch:process.arch},layout};
  } finally {
    server.kill();
    await browser?.close();
  }
}

async function run(directory) {
  if(action==='pair') {
    if(!left || !right) throw Error('npm run pair -- reference.png capture.png');
    return report('reports/pair',await readImage(left),await readImage(right));
  }
  if(!['check','baseline','compare'].includes(action)) throw Error('Commande inconnue');
  const output=join(directory,'capture.png');
  const metadata=await screenshot(output);
  if(action==='baseline') {
    await mkdir('baselines',{recursive:true});
    await mkdir(baseline);
    await writeFile(baseline+'/current.png',await readFile(output));
    await writeFile(baseline+'/environment.json',JSON.stringify(metadata.environment));
    console.log('Témoin local créé dans '+baseline+' (aucune validation de design).');
    return;
  }
  const check=action==='check';
  if(check) {
    const env=JSON.parse(await readFile(baseline+'/environment.json','utf8'));
    if(JSON.stringify(env)!==JSON.stringify(metadata.environment))
      throw Error('Environnement différent du témoin : '+JSON.stringify(env));
  }
  const reference=check ? await readImage(baseline+'/current.png') : crop(await readImage(historical),box);
  const metrics=await report(check?'reports/check':'reports/photoshop',reference,await readImage(output),
    {...metadata,source:check?baseline:historical,crop:check?undefined:box},zones,check?0:0.1);
  if(check && metrics.pixels) process.exitCode=1;
}
const dir=await mkdtemp(join(tmpdir(),'rewind-visual-'));
try {await run(dir);} finally {await rm(dir,{recursive:true,force:true});}
