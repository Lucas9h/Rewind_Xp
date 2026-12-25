import { readFile, writeFile, mkdir } from 'node:fs/promises';
import { PNG } from 'pngjs';
import jpeg from 'jpeg-js';
import pixelmatch from 'pixelmatch';

export async function readImage(path) {
  const bytes = await readFile(path);
  return bytes[0] === 255 ? jpeg.decode(bytes) : PNG.sync.read(bytes);
}

export function crop(image, {x,y,width,height}) {
  if (![x,y,width,height].every(Number.isInteger) || x<0 || y<0 || width<1 || height<1 ||
      x+width>image.width || y+height>image.height) throw Error('Découpe hors image');
  const result = new PNG({width,height});
  PNG.bitblt(image,result,x,y,width,height,0,0);
  return result;
}

export function compare(reference,current,threshold=0.1) {
  const {width,height}=reference;
  if (width!==current.width || height!==current.height)
    throw Error('Dimensions différentes. Recadrer les images à la même taille avant comparaison.');
  const diff = new PNG({width,height});
  const pixels = pixelmatch(reference.data,current.data,diff.data,width,height,{threshold});
  return {diff,metrics:{width,height,pixels,percent: +(100*pixels/(width*height)).toFixed(3),threshold}};
}

export async function report(folder,reference,current,metadata={},zones={},threshold=0.1) {
  const {diff,metrics}=compare(reference,current,threshold);
  const regions={};
  for (const [name,box] of Object.entries(zones)) {
    regions[name]={...box,...compare(crop(reference,box),crop(current,box),threshold).metrics};
  }
  await mkdir(folder,{recursive:true});
  for (const [name,image] of Object.entries({reference,current,diff}))
    await writeFile(folder+'/'+name+'.png',PNG.sync.write(image));
  await writeFile(folder+'/report.json',JSON.stringify({...metadata,metrics,regions},null,2)+'\n');
  console.table({ensemble:metrics,...regions},['width','height','pixels','percent']);
  return metrics;
}
