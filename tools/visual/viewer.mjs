import {createServer} from 'node:http';
import {readFile} from 'node:fs/promises';

const host='127.0.0.1';
const port=4175;
createServer(async (req,res)=>{
  const path=req.url.split('?')[0];
  const home=path==='/' || path==='/viewer.html';
  const report=/^\/reports\/(photoshop|check|pair)\/((reference|current|diff)\.png|report\.json)$/.test(path);
  if(!home && !report) return res.writeHead(404).end();
  try {
    const data=await readFile(new URL(home?'viewer.html':path.slice(1),import.meta.url));
    res.writeHead(200,{'Cache-Control':'no-store','Content-Type':home?'text/html; charset=utf-8':
      path.endsWith('.json')?'application/json':'image/png'}).end(data);
  } catch {
    res.writeHead(404).end('Rapport indisponible');
  }
}).listen(port,host,()=>console.log('Comparateur : http://'+host+':'+port+'/?report=photoshop'));
