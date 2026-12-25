import {test} from 'node:test';
import assert from 'node:assert/strict';
import {PNG} from 'pngjs';
import {crop,compare} from './compare.mjs';

const image=new PNG({width:8,height:8});
image.data.fill(255);
test('une image identique ne signale aucun écart',()=>{
  assert.equal(compare(image,image).metrics.pixels,0);
});
test('un carré noir de 4 × 4 change 25 % des pixels',()=>{
  const edited=crop(image,{x:0,y:0,width:8,height:8});
  for(let y=0;y<4;y++) for(let x=0;x<4;x++) {
    const offset=(y*8+x)*4;
    edited.data.fill(0,offset,offset+3);
  }
  assert.equal(compare(image,edited).metrics.percent,25);
  assert.equal(compare(image,image).metrics.percent,0);
});
test('refuse une découpe hors cadre ou des tailles différentes',()=>{
  assert.throws(()=>crop(image,{x:1,y:0,width:8,height:8}),/hors image/);
  assert.throws(()=>compare(image,crop(image,{x:0,y:0,width:7,height:8})),/Dimensions/);
});
